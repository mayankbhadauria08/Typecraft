// The passages of an exam practice test, wherever they live (docs/EXAM-MODES.md §9, §10): the built-in ones in
// src/passages, and the extras in the database (migration 0019): TypeCraft's own, added on the admin console's
// Exam passages page, and an institute's own, written for its scheduled tests. Every server module that needs a
// passage asks here.
import { builtIn, FITS } from './passages/index.js';
import { remember, PUBLIC_DATA_TTL } from './memo.js';

const X = globalThis.TC_EXAMS;
/** Ids of passages kept in the database: 'x' (TypeCraft's own) or 'i' (an institute's), then 10 hex digits. */
export const isStoredId = (id) => typeof id === 'string' && /^[xi][0-9a-f]{10}$/.test(id);
export function newPassageId(owner) {
  const b = new Uint8Array(5);
  crypto.getRandomValues(b);
  return (owner ? 'i' : 'x') + Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
}
const LATEST = 'p.version = (SELECT MAX(q.version) FROM exam_passages q WHERE q.id = p.id)';
const missingTable = (err) => /no such table: exam_passages/i.test(String(err && err.message));
export const storedView = (r) => ({ id: r.id, version: r.version, mode: r.mode, title: r.title, text: r.text, owner: r.owner || null,
  status: r.status, sample: !!r.sample, createdBy: r.created_by || null, createdAt: r.created_at, stored: true });

/** TypeCraft's own live passages for every test, newest version of each, in one query (kept a minute; a console
 *  change clears it): twelve tests would otherwise be twelve round trips to the database. */
function liveExtras(env) {
  return remember(env, 'exam-passages', PUBLIC_DATA_TTL, async () => {
    try {
      const rows = (await env.DB.prepare(`SELECT p.* FROM exam_passages p WHERE p.owner IS NULL AND p.status = 'live' AND ${LATEST}
                                           ORDER BY p.created_at, p.id`).all()).results;
      return rows.map(storedView);
    } catch (err) { if (missingTable(err)) return []; throw err; }
  });
}
/** TypeCraft's own live passages for one test. */
async function extras(env, mode) {
  if (!env || !env.DB || !X.isTest(mode)) return [];
  return (await liveExtras(env)).filter((p) => p.mode === mode);
}

/** The passages of a test (or of the drills), in order: the built-in ones, then TypeCraft's own live extras. */
export async function listPassages(env, mode) {
  return builtIn(mode).concat(await extras(env, mode));
}

/** One passage of a test by its id (any status, any owner: for marking), the given version or the newest; or null. */
export async function findPassage(env, mode, id, version = null) {
  const b = builtIn(mode).find((p) => p.id === id);
  if (b) return b;
  if (!isStoredId(id) || !env || !env.DB) return null;
  const v = Number.isInteger(version) && version > 0 ? version : null;
  try {
    const row = await env.DB.prepare(`SELECT p.* FROM exam_passages p WHERE p.id = ?1 AND p.mode = ?2 AND ${v ? 'p.version = ?3' : LATEST}`)
      .bind(...(v ? [id, mode, v] : [id, mode])).first();
    return row ? storedView(row) : null;
  } catch (err) { if (missingTable(err)) return null; throw err; }
}

/** An institute's own live passages (newest version of each), newest first, for its scheduling dialog; null before migration 0019. */
export async function institutePassages(env, instituteId) {
  if (!env || !env.DB || !instituteId) return [];
  try {
    const rows = (await env.DB.prepare(`SELECT p.* FROM exam_passages p WHERE p.owner = ?1 AND p.status = 'live' AND ${LATEST}
                                         ORDER BY p.created_at DESC, p.id LIMIT 60`).bind(instituteId).all()).results;
    return rows.map(storedView);
  } catch (err) { if (missingTable(err)) return null; throw err; }
}

/** A passage an institute may set for a test: a built-in one, TypeCraft's own live one, or its own; or null. */
export async function passageForInstitute(env, mode, id, instituteId) {
  const p = await findPassage(env, mode, id);
  if (!p || !p.stored) return p;
  return p.status === 'live' && (p.owner === null || p.owner === instituteId) ? p : null;
}

/** The statement that adds version 1 of a new passage: run it in a batch with whatever depends on it. */
export function insertPassage(DB, { id, mode, title, text, owner = null, status = 'live', sample = false, createdBy, createdAt }) {
  return DB.prepare(`INSERT INTO exam_passages (id, version, mode, title, text, owner, status, sample, created_by, created_at)
                     VALUES (?1, 1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)`).bind(id, mode, title, text, owner, status, sample ? 1 : 0, createdBy || null, createdAt);
}
export { missingTable as passagesMissing };

/** Titles for [mode, id] pairs (built-in and stored, newest version): Map of 'mode:id' → title. */
export async function titlesOf(env, pairs) {
  const out = new Map(), ask = [];
  for (const [mode, id] of pairs) {
    const b = builtIn(mode).find((p) => p.id === id);
    if (b) out.set(`${mode}:${id}`, b.title);
    else if (isStoredId(id)) ask.push(id);
  }
  if (ask.length && env && env.DB) {
    const ids = [...new Set(ask)].slice(0, 90);
    try {
      const rows = (await env.DB.prepare(`SELECT p.id, p.mode, p.title FROM exam_passages p WHERE p.id IN (${ids.map((_, i) => '?' + (i + 1)).join(', ')}) AND ${LATEST}`)
        .bind(...ids).all()).results;
      for (const r of rows) out.set(`${r.mode}:${r.id}`, r.title);
    } catch (err) { if (!missingTable(err)) throw err; }
  }
  return out;
}

/* ---------- a new passage, from the console or an institute ---------- */
const SWAPS = [[/[‘’‚′]/g, "'"], [/[“”„″]/g, '"'], [/[–—−]/g, '-'], [/…/g, '...'],
  [/₹\s?/g, 'Rs. '], [/[   ]/g, ' ']];
/**
 * Cleans a passage written in a form: curly quotes, dashes and the rupee sign become what a keyboard types, each
 * line is a paragraph, spaces are single. Checks the title, the characters and the size for the test.
 * → { title, text, fields } (fields: error messages by field, empty when all is well)
 */
export function cleanPassage(mode, input) {
  const fields = {};
  const title = typeof input.title === 'string' ? input.title.replace(/\s+/g, ' ').trim() : '';
  if (title.length < 3 || title.length > 80) fields.title = 'Give the passage a title of 3 to 80 characters.';
  let text = typeof input.text === 'string' ? input.text : '';
  for (const [re, to] of SWAPS) text = text.replace(re, to);
  text = text.replace(/\r\n?/g, '\n').split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trim()).filter(Boolean).join('\n');
  const bad = [...new Set(text.replace(/[\x20-\x7e\n]/g, ''))];
  const fit = FITS[mode];
  if (!X.isTest(mode) || !fit) fields.mode = 'Choose a test.';
  else if (!text) fields.text = 'Paste or type the passage.';
  else if (bad.length) fields.text = `Use only characters on an English (US) keyboard. Change or remove: ${bad.slice(0, 8).join(' ')}`;
  else if (text.length < fit[0] || text.length > fit[1]) {
    fields.text = `${text.length.toLocaleString('en-IN')} key depressions: a passage for this test needs ${fit[0].toLocaleString('en-IN')} to ${fit[1].toLocaleString('en-IN')}.`;
  }
  return { title, text, fields };
}
