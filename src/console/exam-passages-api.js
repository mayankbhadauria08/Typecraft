// Exam passages (docs/EXAM-MODES.md §10): the exam practice passages, built-in and extra. Console-only endpoints.
//
//   GET  /api/console/exam-passages             exams.view     { modes: [each test, its size, its built-in passages], items: the extras,
//                                                              can }; q: owner = 'typecraft' (default) | 'institutes', mode, status
//   GET  /api/console/exam-passages/:id         exams.view     one extra passage with every version
//   POST /api/console/exam-passages             exams.manage   { mode, title, text, sample, status: 'draft' | 'live' }
//   PUT  /api/console/exam-passages/:id         exams.manage   { version (the one you started from), title?, text?, sample?, status? }
//
// The built-in passages are in the code (src/passages) and only shown here. An extra passage is TypeCraft's own;
// an institute's own passages are shown, but only the institute changes them. Changing the title or the text adds a
// version and keeps the old ones (a learner typing the old version is marked against it); the status and the
// free-sample tick change the newest version. Every change is in the Activity log. A change clears the public
// pages' minute-long cache (src/index.js), so learners see it at once.
import { HttpError, json, readJson, fieldError, clientIp, nowIso } from '../http.js';
import { audit } from '../billing.js';
import { requireAdmin } from './session.js';
import { can } from './permissions.js';
import { builtIn, countsOf, FITS } from '../passages/index.js';
import { isStoredId, newPassageId, storedView, cleanPassage, insertPassage } from '../exam-passage-store.js';

const X = globalThis.TC_EXAMS;
const STATUSES = ['draft', 'live', 'retired'];
const LATEST = 'p.version = (SELECT MAX(q.version) FROM exam_passages q WHERE q.id = p.id)';
const log = (env, who, action, target, detail, request) => audit(env, { actorId: who.user.id, action, target, detail, ip: clientIp(request) });
const listView = (r) => {
  const c = countsOf(r);
  return { id: r.id, mode: r.mode, modeName: (X.MODES[r.mode] || { name: r.mode }).name, title: r.title, status: r.status, sample: !!r.sample,
    version: r.version, versions: r.versions || r.version, kd: c.kd, words: c.words, paragraphs: c.paragraphs,
    owner: r.owner || null, ownerName: r.owner_name || null, updatedAt: r.created_at, updatedBy: r.by_name || null };
};

/** Another passage of this test with this title (built in, or TypeCraft's own and not retired): learners and
 *  teachers choose passages by title, so each has its own. → truthy when taken */
async function titleTaken(env, mode, title, exceptId = '') {
  const t = title.toLowerCase();
  if (builtIn(mode).some((p) => p.title.toLowerCase() === t)) return true;
  return env.DB.prepare(`SELECT p.id FROM exam_passages p WHERE p.mode = ?1 AND p.owner IS NULL AND p.status <> 'retired' AND lower(p.title) = ?2
                          AND p.id <> ?3 AND ${LATEST}`).bind(mode, t, exceptId).first();
}
const TAKEN = 'Another passage of this test has this title. Give this one its own.';

/* ---------------- GET /api/console/exam-passages ---------------- */
export async function getPassages(request, env) {
  const who = await requireAdmin(env, request, 'exams.view');
  const q = new URL(request.url).searchParams;
  const institutes = q.get('owner') === 'institutes';
  const mode = X.isTest(q.get('mode')) ? q.get('mode') : null;
  const status = STATUSES.includes(q.get('status')) ? q.get('status') : null;
  const where = [institutes ? 'p.owner IS NOT NULL' : 'p.owner IS NULL', LATEST];
  const args = [];
  if (mode) { args.push(mode); where.push(`p.mode = ?${args.length}`); }
  if (status) { args.push(status); where.push(`p.status = ?${args.length}`); }
  const rows = (await env.DB.prepare(
    `SELECT p.*, (SELECT COUNT(*) FROM exam_passages v WHERE v.id = p.id) AS versions, u.full_name AS by_name${institutes ? ', i.name AS owner_name' : ''}
       FROM exam_passages p LEFT JOIN users u ON u.id = p.created_by ${institutes ? 'LEFT JOIN institutes i ON i.id = p.owner' : ''}
      WHERE ${where.join(' AND ')} ORDER BY p.mode, p.created_at DESC LIMIT 500`
  ).bind(...args).all()).results;
  return json({
    modes: X.ORDER.map((m) => ({ id: m, name: X.MODES[m].name, fits: FITS[m] || null,
      builtIn: builtIn(m).map((p) => ({ id: p.id, title: p.title, sample: !!p.sample, ...countsOf(p) })) })),
    items: rows.map(listView),
    can: { manage: await can(env, who.role, 'exams.manage') },
  });
}

/* ---------------- GET /api/console/exam-passages/:id ---------------- */
export async function getPassage(request, env, ctx, params) {
  await requireAdmin(env, request, 'exams.view');
  if (!isStoredId(params.id)) throw new HttpError(404, 'not_found', 'There is no such passage.');
  const rows = (await env.DB.prepare(`SELECT p.*, u.full_name AS by_name FROM exam_passages p LEFT JOIN users u ON u.id = p.created_by
                                       WHERE p.id = ?1 ORDER BY p.version DESC`).bind(params.id).all()).results;
  if (!rows.length) throw new HttpError(404, 'not_found', 'There is no such passage.');
  return json({ passage: { ...storedView(rows[0]), ...countsOf(rows[0]) },
    versions: rows.map((r) => ({ version: r.version, title: r.title, text: r.text, status: r.status, ...countsOf(r), createdAt: r.created_at, createdBy: r.by_name || null })) });
}

/* ---------------- POST /api/console/exam-passages ---------------- */
export async function postPassage(request, env) {
  const who = await requireAdmin(env, request, 'exams.manage');
  const body = await readJson(request, 32 * 1024);
  const c = cleanPassage(body.mode, body);
  const status = body.status === 'live' ? 'live' : 'draft';
  if (!c.fields.title && !c.fields.mode && await titleTaken(env, body.mode, c.title)) c.fields.title = TAKEN;
  if (Object.keys(c.fields).length) throw fieldError(c.fields);
  const id = newPassageId(null), now = nowIso();
  await insertPassage(env.DB, { id, mode: body.mode, title: c.title, text: c.text, status, sample: !!body.sample, createdBy: who.user.id, createdAt: now }).run();
  await log(env, who, 'course.passage_add', `exam_passage:${id}`, { title: c.title, test: X.MODES[body.mode].short, status, sample: !!body.sample }, request);
  return json({ passage: { ...storedView({ id, version: 1, mode: body.mode, title: c.title, text: c.text, owner: null, status, sample: body.sample ? 1 : 0, created_at: now }), ...countsOf({ text: c.text }) } }, 201);
}

/* ---------------- PUT /api/console/exam-passages/:id ---------------- */
export async function putPassage(request, env, ctx, params) {
  const who = await requireAdmin(env, request, 'exams.manage');
  if (!isStoredId(params.id)) throw new HttpError(404, 'not_found', 'There is no such passage.');
  const body = await readJson(request, 32 * 1024);
  const cur = await env.DB.prepare(`SELECT p.* FROM exam_passages p WHERE p.id = ?1 AND ${LATEST}`).bind(params.id).first();
  if (!cur) throw new HttpError(404, 'not_found', 'There is no such passage.');
  if (cur.owner) throw new HttpError(403, 'institute_passage', "This is an institute's own passage: only the institute can change it.");
  if (body.version !== cur.version) throw new HttpError(409, 'changed', 'Someone changed this passage after you opened it. Reload it and make your change again.');
  const fields = {};
  const status = body.status === undefined ? cur.status : STATUSES.includes(body.status) ? body.status : (fields.status = 'Choose draft, live or retired.', cur.status);
  const sample = body.sample === undefined ? !!cur.sample : !!body.sample;
  const words = body.title !== undefined || body.text !== undefined;
  const c = words ? cleanPassage(cur.mode, { title: body.title === undefined ? cur.title : body.title, text: body.text === undefined ? cur.text : body.text }) : null;
  if (c) Object.assign(fields, c.fields);
  if (c && !c.fields.title && c.title.toLowerCase() !== cur.title.toLowerCase() && await titleTaken(env, cur.mode, c.title, cur.id)) fields.title = TAKEN;
  if (Object.keys(fields).length) throw fieldError(fields);
  const now = nowIso();
  const changed = c && (c.title !== cur.title || c.text !== cur.text);
  // two people saving at once: the second finds its version taken (or no longer the newest) and is asked to reload
  const STALE = new HttpError(409, 'changed', 'Someone changed this passage after you opened it. Reload it and make your change again.');
  if (changed) {
    const r = await env.DB.prepare(`INSERT INTO exam_passages (id, version, mode, title, text, owner, status, sample, created_by, created_at)
                                    VALUES (?1, ?2, ?3, ?4, ?5, NULL, ?6, ?7, ?8, ?9) ON CONFLICT (id, version) DO NOTHING`)
      .bind(cur.id, cur.version + 1, cur.mode, c.title, c.text, status, sample ? 1 : 0, who.user.id, now).run();
    if (!r.meta || r.meta.changes !== 1) throw STALE;
    await log(env, who, 'course.passage_edit', `exam_passage:${cur.id}`, { title: c.title, version: cur.version + 1, ...(status !== cur.status ? { status } : {}) }, request);
  } else if (status !== cur.status || sample !== !!cur.sample) {
    const r = await env.DB.prepare(`UPDATE exam_passages SET status = ?3, sample = ?4 WHERE id = ?1 AND version = ?2
                                      AND NOT EXISTS (SELECT 1 FROM exam_passages q WHERE q.id = ?1 AND q.version > ?2)`).bind(cur.id, cur.version, status, sample ? 1 : 0).run();
    if (!r.meta || r.meta.changes !== 1) throw STALE;
    await log(env, who, 'course.passage_status', `exam_passage:${cur.id}`, { title: cur.title, from: cur.status, to: status, sample }, request);
  } else return json({ passage: { ...storedView(cur), ...countsOf(cur) }, unchanged: true });
  const row = await env.DB.prepare(`SELECT p.* FROM exam_passages p WHERE p.id = ?1 AND ${LATEST}`).bind(cur.id).first();
  return json({ passage: { ...storedView(row), ...countsOf(row) } });
}

export const ROUTES = {
  'GET /api/console/exam-passages': getPassages,
  'POST /api/console/exam-passages': postPassage,
};
export const PATTERNS = [
  ['GET', /^\/api\/console\/exam-passages\/([xi][0-9a-f]{10})$/, ['id'], getPassage],
  ['PUT', /^\/api\/console\/exam-passages\/([xi][0-9a-f]{10})$/, ['id'], putPassage],
];
