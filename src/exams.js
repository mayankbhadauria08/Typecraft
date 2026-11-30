// Exam practice and verifiable certificates (docs/EXAM-MODES.md).
//
//   POST /api/exams/results                    signed in   marks an attempt (shared/exam-rules.js) and saves the numbers;
//                                                          with batchTestId, it may count for a batch's scheduled test (src/institute-tests.js)
//   GET  /api/exams/results                    signed in   recent attempts, best per test, certificate codes
//   POST /api/exams/results/:id/certificate    signed in   a code for a passed attempt
//   GET  /api/me/certificates                  signed in   every certificate (course speed certificates and passed tests) with its code
//   PUT  /api/me/certificates/:code            signed in   { shared } stop or start sharing one
//   GET  /api/certificates/:code               public      what a code certifies (name, result, date)
//   GET  /api/exams/passages?mode=             public      a test's passages (or the drills'), with their counts; a passage the
//                                                          learner's plan doesn't include comes as its title only (§12)
//   GET  /api/exams/access                     public      each test's access ('open' | 'plans' | 'closed') and the learner's plan
//
// Exam access (docs/EXAM-MODES.md §12, src/exam-access.js): a test open to everyone (the default) saves up to 20
// results a day; a test that follows the plans gives Free its sample passages and plan.saves results a day; a closed
// test saves nothing. A result for the learner's own scheduled test (started, not yet in) is always taken.
//
// The typed text is marked here and never stored. Codes are random (60 bits): a certificate can only
// be looked up by someone the holder gave the code to.
//
// Two passes (migration 0018, docs/EXAM-MODES.md §7): exam_results.passed is the pass at the general
// (unreserved) limit, which institutes see; exam_result_marks.passed_own is the pass at the limit for the
// learner's own category, which the learner and their certificates use. The category is never stored.
import { countsOf } from './passages/index.js';
import { listPassages, findPassage } from './exam-passage-store.js';
import { HttpError, json, readJson, fieldError, nowIso, clientIp } from './http.js';
import { requireSession, getSession, hitLimit, tooMany } from './session.js';
import { todayOf } from './api.js';
import { countResult, openBatchTestFor } from './institute-tests.js';
import { withMarks, OWN_PASS, MARKS_JOIN, figureOf } from './exam-marks.js';
import { DAILY_SAVES, examRules, stateOf, planOf, mayType, FEATURE } from './exam-access.js';
import { planResponse } from './billing.js';

const X = globalThis.TC_EXAMS;
export { DAILY_SAVES };
export const MAX_GROSS_WPM = 200;
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no I, O, 0 or 1
const LEVELS = ['20', '30', '40', '50', '60'];

/** 12 random characters from ALPHABET. */
export function newCode() {
  const b = new Uint8Array(12);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => ALPHABET[x & 31]).join('');
}
/** 'ABCD-EFGH-JKLM' typed any way (lower case, spaces, no dashes) → 'ABCDEFGHJKLM', or null. */
export function cleanCode(value) {
  const c = String(value || '').toUpperCase().replace(/[\s-]+/g, '');
  return c.length === 12 && [...c].every((ch) => ALPHABET.includes(ch)) ? c : null;
}
export const showCode = (c) => `${c.slice(0, 4)}-${c.slice(4, 8)}-${c.slice(8)}`;

/** The two new tables are migration 0008: until it is applied, say so instead of failing. */
async function ready(fn, message) {
  try { return await fn(); } catch (err) {
    if (/no such table/i.test(String(err && err.message))) throw new HttpError(503, 'exams_not_ready', message);
    throw err;
  }
}
const NOT_READY_SAVE = "Saving exam results isn't switched on yet. Your result is shown, but it can't be kept.";
const NOT_READY_CHECK = "Checking certificates isn't switched on yet.";


/** A saved result for its owner: `passed` is the pass at their own category's limit. */
function resultView(r, code) {
  const M = X.MODES[r.mode] || { name: r.mode, minutes: 0 };
  const own = r.passed_own === undefined || r.passed_own === null ? r.passed : r.passed_own;
  return {
    id: r.id, mode: r.mode, modeName: M.name, minutes: M.minutes, passageId: r.passage_id, seconds: r.seconds,
    strokes: r.strokes, correctStrokes: r.correct_strokes, words: r.words, full: r.full_mistakes, half: r.half_mistakes,
    mistakesPct: r.mistakes_pct, grossWpm: r.gross_wpm, netWpm: r.net_wpm, kdph: r.kdph, passed: !!own, passedGeneral: !!r.passed,
    figure: figureOf(r), day: r.day, createdAt: r.created_at,
    certificate: code ? { code: showCode(code.code), shared: !!code.shared } : null,
  };
}

/* ---------------- POST /api/exams/results ---------------- */
export async function postResult(request, env) {
  const { user } = await requireSession(env, request);
  const body = await readJson(request, 64 * 1024);
  if (typeof body.id !== 'string' || !/^ex-[\w-]{8,64}$/.test(body.id)) throw fieldError({ id: 'id must look like ex-… (8 to 64 letters, digits or dashes).' });
  // the tests only: drills are practice on the page and never saved
  if (!X.isTest(body.mode)) throw fieldError({ mode: 'Unknown test.' });
  // marked against the server's own copy of the passage; the category only sets the pass line: used here, never stored
  // a passage kept in the database is marked against the version the learner typed, even if it was edited since
  const version = Number.isInteger(body.passageVersion) ? body.passageVersion : null;
  const p = typeof body.passageId === 'string' ? await findPassage(env, body.mode, body.passageId, version) : null;
  const batchTestId = typeof body.batchTestId === 'string' && body.batchTestId ? body.batchTestId : null;
  // an institute's own passage is only ever typed in its scheduled test
  if (p && p.owner && !batchTestId) throw fieldError({ passageId: "That passage is for a batch's scheduled test. Start it from the test's box." });
  const res = X.score(body.mode, p || body.passageId, body.typed, Number(body.seconds), { path: typeof body.path === 'string' ? body.path : null, category: body.category });
  if (!res.ok) throw fieldError({ [res.field]: res.message });
  if (res.grossWpm > MAX_GROSS_WPM) throw new HttpError(400, 'implausible', "That result can't be right: it is faster than anyone types. Please take the test again.");
  if (!res.typedWords) throw fieldError({ typed: 'Nothing was typed.' });
  // exam access (§12): the learner's own scheduled test is always taken and never counts towards a daily limit
  const state = stateOf(await examRules(env), body.mode);
  const own = batchTestId ? await openBatchTestFor(env, user.id, batchTestId) : null;
  const forTest = !!(own && own.mode === body.mode && own.passageId === p.id);
  let saves = DAILY_SAVES;
  if (forTest) saves = null;
  else if (state === 'closed') throw new HttpError(403, 'exam_closed', "This test is closed for now, so its results can't be saved.");
  else if (state === 'plans') {
    const plan = await planOf(env, user.id);
    if (!mayType(state, plan, p)) return planResponse('plan_required', "This passage is in the full set of exam practice passages, which your plan doesn't include. The sample passages are free.", FEATURE);
    saves = plan.saves;
  }
  const day = todayOf(body.today);
  const DB = env.DB;
  return ready(async () => {
    return withMarks(async (marks) => {
      const [dup, used] = await DB.batch([
        DB.prepare(`SELECT r.*${marks ? ', m.passed_own' : ''} FROM exam_results r ${MARKS_JOIN(marks)} WHERE r.id = ?1 AND r.user_id = ?2`).bind(body.id, user.id),
        DB.prepare('SELECT COUNT(*) AS n FROM exam_results WHERE user_id = ?1 AND day = ?2').bind(user.id, day),
      ]);
      // before migration 0018 there is nowhere to keep the own pass: the result is marked at the general limit
      const scored = marks ? res : { ...res, category: 'ur', passed: res.passedGeneral, exam: X.judge(res.mode, res, 'ur') };
      const extra = marks ? {} : { categoryIgnored: X.usesCategory(res.mode) && res.category !== 'ur' };
      if (dup.results[0]) {
        return json({ saved: false, duplicate: true, result: resultView(dup.results[0]), verdict: X.verdict(scored), ...extra,
          ...(batchTestId ? { batchTest: await countResult(env, user.id, batchTestId, dup.results[0]) } : {}) });
      }
      if (saves !== null && used.results[0].n >= saves) {
        throw new HttpError(429, 'daily_limit', saves === DAILY_SAVES ? `You've saved ${DAILY_SAVES} exam results today. Your result is shown, but it can't be kept until tomorrow.`
          : `Your plan keeps ${saves} exam result${saves === 1 ? '' : 's'} a day, and today's are saved. Your result is shown, but it can't be kept until tomorrow. Plans with full exam practice have no daily limit.`);
      }
      const now = nowIso();
      const row = {
        id: body.id, user_id: user.id, mode: res.mode, passage_id: res.passageId, seconds: res.seconds, strokes: res.strokes,
        correct_strokes: res.correctStrokes, words: res.words, full_mistakes: res.full, half_mistakes: res.half,
        gross_wpm: res.grossWpm, net_wpm: res.netWpm, kdph: res.kdph, mistakes_pct: res.mistakesPct, passed: res.passedGeneral ? 1 : 0,
        day, created_at: now,
      };
      const cols = Object.keys(row);
      const stmts = [DB.prepare(`INSERT INTO exam_results (${cols.join(', ')}) VALUES (${cols.map((_, i) => '?' + (i + 1)).join(', ')})
                                 ON CONFLICT (id) DO NOTHING`).bind(...cols.map((c) => row[c]))];
      // the own pass, only for this account's own new row
      if (marks) {
        stmts.push(DB.prepare(`INSERT INTO exam_result_marks (result_id, passed_own, created_at)
                               SELECT ?1, ?2, ?3 WHERE EXISTS (SELECT 1 FROM exam_results WHERE id = ?1 AND user_id = ?4) ON CONFLICT (result_id) DO NOTHING`)
          .bind(row.id, scored.passed ? 1 : 0, now, user.id));
      }
      const [ins] = await DB.batch(stmts);
      // the same id from another account: refuse rather than mix them up
      if (!ins.meta || !ins.meta.changes) throw new HttpError(409, 'id_taken', 'That result was already saved. Please take the test again.');
      const saved = { ...row, ...(marks ? { passed_own: scored.passed ? 1 : 0 } : {}) };
      return json({ saved: true, result: resultView(saved), verdict: X.verdict(scored), ...extra, today: { date: day, used: used.results[0].n + 1, limit: saves },
        ...(batchTestId ? { batchTest: await countResult(env, user.id, batchTestId, row) } : {}) }, 201);
    });
  }, NOT_READY_SAVE);
}

/* ---------------- GET /api/exams/results ---------------- */
export async function getResults(request, env) {
  const { user } = await requireSession(env, request);
  const DB = env.DB;
  return ready(() => withMarks(async (marks) => {
    const [rows, best, codes] = await DB.batch([
      DB.prepare(`SELECT r.*${marks ? ', m.passed_own' : ''} FROM exam_results r ${MARKS_JOIN(marks)} WHERE r.user_id = ?1 ORDER BY r.created_at DESC LIMIT 30`).bind(user.id),
      DB.prepare(`SELECT r.mode, COUNT(*) AS n, SUM(${OWN_PASS(marks)}) AS passed, MAX(r.net_wpm) AS net, MAX(r.kdph) AS kdph, MIN(r.mistakes_pct) AS pct
                    FROM exam_results r ${MARKS_JOIN(marks)} WHERE r.user_id = ?1 GROUP BY r.mode`).bind(user.id),
      DB.prepare("SELECT code, ref, shared FROM certificate_codes WHERE user_id = ?1 AND kind = 'exam'").bind(user.id),
    ]);
    const byRef = new Map(codes.results.map((c) => [c.ref, c]));
    return json({
      results: rows.results.map((r) => resultView(r, byRef.get(r.id))),
      best: Object.fromEntries(best.results.map((b) => [b.mode, { attempts: b.n, passed: b.passed || 0, netWpm: b.net, kdph: b.kdph, mistakesPct: b.pct }])),
      limit: DAILY_SAVES,
    });
  }), NOT_READY_SAVE);
}

/** The code for one certificate, made the first time it is asked for. */
export async function codeFor(env, userId, kind, ref) {
  const DB = env.DB;
  const have = await DB.prepare('SELECT code, shared FROM certificate_codes WHERE user_id = ?1 AND kind = ?2 AND ref = ?3').bind(userId, kind, ref).first();
  if (have) return have;
  const now = nowIso();
  for (let tries = 0; tries < 3; tries++) {
    const code = newCode();
    const r = await DB.prepare(`INSERT INTO certificate_codes (code, user_id, kind, ref, shared, created_at, updated_at) VALUES (?1, ?2, ?3, ?4, 1, ?5, ?5)
                                ON CONFLICT DO NOTHING`).bind(code, userId, kind, ref, now).run();
    if (r.meta && r.meta.changes) return { code, shared: 1 };
    // the certificate got a code at the same moment (two tabs), or the code was taken: look again
    const again = await DB.prepare('SELECT code, shared FROM certificate_codes WHERE user_id = ?1 AND kind = ?2 AND ref = ?3').bind(userId, kind, ref).first();
    if (again) return again;
  }
  throw new HttpError(500, 'code_failed', "We couldn't make a code just now. Please try again.");
}

/* ---------------- POST /api/exams/results/:id/certificate ---------------- */
export async function postCertificate(request, env, ctx, params) {
  const { user } = await requireSession(env, request);
  return ready(() => withMarks(async (marks) => {
    const r = await env.DB.prepare(`SELECT r.id, ${OWN_PASS(marks)} AS passed FROM exam_results r ${MARKS_JOIN(marks)} WHERE r.id = ?1 AND r.user_id = ?2`)
      .bind(params.id, user.id).first();
    if (!r) throw new HttpError(404, 'not_found', 'There is no saved result with this ID.');
    if (!r.passed) throw new HttpError(409, 'not_passed', 'Certificates are for tests that meet the goal.');
    const c = await codeFor(env, user.id, 'exam', r.id);
    return json({ code: showCode(c.code), shared: !!c.shared });
  }), NOT_READY_SAVE);
}

/* ---------------- GET /api/me/certificates ---------------- */
// Course speed certificates get their code here, the first time the list is opened.
export async function getMyCertificates(request, env) {
  const { user } = await requireSession(env, request);
  const DB = env.DB;
  const levels = (await DB.prepare('SELECT level, wpm, accuracy, seconds, at FROM certificates WHERE user_id = ?1 ORDER BY level').bind(user.id).all()).results;
  let codes, exams;
  try {
    [codes, exams] = (await DB.batch([
      DB.prepare('SELECT code, kind, ref, shared FROM certificate_codes WHERE user_id = ?1').bind(user.id),
      DB.prepare(`SELECT e.* FROM exam_results e JOIN certificate_codes c ON c.kind = 'exam' AND c.ref = e.id AND c.user_id = e.user_id
                   WHERE e.user_id = ?1 ORDER BY e.created_at DESC`).bind(user.id),
    ])).map((r) => r.results);
  } catch (err) {
    if (!/no such table/i.test(String(err && err.message))) throw err;
    // before migration 0008: the certificates, without codes
    return json({ ready: false, certificates: levels.map((l) => levelView(l, null)) });
  }
  const byKey = new Map(codes.map((c) => [c.kind + ':' + c.ref, c]));
  const out = [];
  for (const l of levels) {
    const ref = String(l.level);
    if (!LEVELS.includes(ref)) continue;
    const c = byKey.get('level:' + ref) || await codeFor(env, user.id, 'level', ref);
    out.push(levelView(l, c));
  }
  for (const e of exams) out.push(examView(e, byKey.get('exam:' + e.id)));
  return json({ ready: true, certificates: out });
}
export function levelView(l, c) {
  return { kind: 'level', level: l.level, title: `${Math.round(l.wpm)} words a minute`, test: `${testWords(l.seconds)} in the TypeCraft course (the ${l.level} wpm certificate)`,
    wpm: Math.round(l.wpm), accuracy: Math.round(l.accuracy), seconds: Math.round(l.seconds), at: l.at,
    code: c ? showCode(c.code) : null, shared: c ? !!c.shared : null };
}
/** The exams that take words off for mistakes their own way (RRB, DDA, Delhi Police, UPSSSC, Supreme Court): their speed is the figure. */
const OWN_SPEED = ['forgiven', 'penalty', 'freeErrors', 'errorPctNet'];
export function examView(e, c) {
  const M = X.MODES[e.mode] || { certificate: 'Typing test', minutes: 0 };
  const own = !!(M.rule && OWN_SPEED.includes(M.rule.kind));
  // rounded down, so a certificate never shows more than was typed (41.6 wpm is 41, 0.29% mistakes is 99% right)
  const wpm = Math.floor(own ? figureOf(e).value : e.net_wpm);
  return { kind: 'exam', id: e.id, mode: e.mode, title: own ? `${wpm} words a minute after mistakes, the exam's way` : `${wpm} net words a minute`, test: M.certificate,
    wpm, grossWpm: e.gross_wpm, kdph: e.kdph, mistakesPct: e.mistakes_pct, accuracy: Math.max(0, Math.floor(100 - e.mistakes_pct)),
    seconds: Math.round(M.minutes * 60), at: e.created_at, code: c ? showCode(c.code) : null, shared: c ? !!c.shared : null };
}
function testWords(seconds) {
  const s = Math.round(Number(seconds) || 0);
  if (s >= 60) { const m = Math.round(s / 60); return `a ${m}-minute timed test`; }
  return `a ${s}-second timed test`;
}

/* ---------------- PUT /api/me/certificates/:code ---------------- */
export async function putMyCertificate(request, env, ctx, params) {
  const { user } = await requireSession(env, request);
  const code = cleanCode(params.code);
  if (!code) throw new HttpError(404, 'not_found', 'There is no certificate with this code.');
  const body = await readJson(request, 1024);
  if (typeof body.shared !== 'boolean') throw fieldError({ shared: 'shared must be true or false.' });
  return ready(async () => {
    const r = await env.DB.prepare('UPDATE certificate_codes SET shared = ?3, updated_at = ?4 WHERE code = ?1 AND user_id = ?2')
      .bind(code, user.id, body.shared ? 1 : 0, nowIso()).run();
    if (!r.meta || !r.meta.changes) throw new HttpError(404, 'not_found', 'There is no certificate with this code.');
    return json({ code: showCode(code), shared: body.shared });
  }, NOT_READY_SAVE);
}

/**
 * The institute a learner had a seat at when they earned a certificate (docs/INSTITUTES.md §9), or null.
 * Before migration 0009 there is none.
 */
export async function instituteAt(env, userId, at) {
  try {
    const row = await env.DB.prepare(
      `SELECT i.name FROM institute_students s JOIN institutes i ON i.id = s.institute_id
        WHERE s.user_id = ?1 AND s.joined_at <= ?2 AND (s.ended_at IS NULL OR s.ended_at >= ?2) ORDER BY s.joined_at DESC LIMIT 1`
    ).bind(userId, at).first();
    return row ? row.name : null;
  } catch (err) {
    if (/no such table/i.test(String(err && err.message))) return null;
    throw err;
  }
}

/* ---------------- GET /api/certificates/:code (public) ---------------- */
const NOT_FOUND = 'No certificate matches this code, or its holder has stopped sharing it. Check the code and try again.';
export async function getCertificate(request, env, ctx, params) {
  if (!(await hitLimit(env, `verify:${clientIp(request)}`, 60, 600))) throw tooMany(10);
  const code = cleanCode(params.code);
  if (!code) throw new HttpError(404, 'not_found', NOT_FOUND);
  return ready(async () => {
    const DB = env.DB;
    const c = await DB.prepare(`SELECT c.code, c.kind, c.ref, c.shared, c.user_id, u.full_name, u.account_status
                                  FROM certificate_codes c JOIN users u ON u.id = c.user_id WHERE c.code = ?1`).bind(code).first();
    if (!c || !c.shared || c.account_status !== 'active') throw new HttpError(404, 'not_found', NOT_FOUND);
    let cert = null;
    if (c.kind === 'level') {
      const l = await DB.prepare('SELECT level, wpm, accuracy, seconds, at FROM certificates WHERE user_id = ?1 AND level = ?2').bind(c.user_id, Number(c.ref)).first();
      if (l) cert = levelView(l, c);
    } else {
      // the holder's own pass: a certificate is theirs to share (it shows the figures, never a category)
      const e = await withMarks((marks) => DB.prepare(`SELECT r.* FROM exam_results r ${MARKS_JOIN(marks)} WHERE r.id = ?1 AND r.user_id = ?2 AND ${OWN_PASS(marks)} = 1`)
        .bind(c.ref, c.user_id).first());
      if (e) cert = examView(e, c);
    }
    if (!cert) throw new HttpError(404, 'not_found', NOT_FOUND);
    const { shared, id, ...view } = cert;
    const institute = await instituteAt(env, c.user_id, cert.at);
    return json({ certificate: { ...view, holder: c.full_name || 'TypeCraft learner', institute, checkedAt: nowIso() } },
      200, { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' });
  }, NOT_READY_CHECK);
}

/* ---------------- GET /api/exams/passages?mode= (public) ---------------- */
// The page fetches a test's passages when the learner shows interest in it (docs/EXAM-MODES.md §9).
export async function getPassages(request, env) {
  const mode = new URL(request.url).searchParams.get('mode') || '';
  if (!X.isTest(mode) && mode !== 'drill') throw new HttpError(404, 'not_found', 'There is no such test.');
  const state = stateOf(await examRules(env), mode);
  if (state === 'closed') return json({ mode, state, full: false, passages: [] }, 200, { 'Cache-Control': 'no-store' });
  let plan = null;
  if (state === 'plans') { const s = await getSession(env, request); plan = s ? await planOf(env, s.user.id) : null; }
  const list = await listPassages(env, mode);
  // a passage the plan doesn't include: its title only, so the page can say what the full set holds
  return json({ mode, state, full: state === 'open' || !!(plan && plan.full), passages: list.map((p) => (mayType(state, plan, p)
    ? { id: p.id, ...(p.version ? { version: p.version } : {}), title: p.title, text: p.text, sample: !!p.sample, ...(p.trains ? { trains: p.trains } : {}), ...countsOf(p) }
    : { id: p.id, title: p.title, sample: false, locked: true, ...countsOf(p) })) },
  200, { 'Cache-Control': 'no-store' });
}

/* ---------------- GET /api/exams/access (public) ---------------- */
// Each test's access, and, when a test follows the plans, what the learner's plan gives: the page marks the cards.
export async function getAccess(request, env) {
  const stored = await examRules(env);
  const exams = Object.fromEntries(X.ORDER.map((m) => [m, stateOf(stored, m)]));
  const plans = Object.values(exams).includes('plans');
  const s = plans ? await getSession(env, request) : null;
  const plan = s ? await planOf(env, s.user.id) : null;
  // for the tests that follow the plans: how many passages are free, of how many
  const counts = {};
  for (const m of X.ORDER.filter((x) => exams[x] === 'plans')) {
    const list = await listPassages(env, m);
    counts[m] = { samples: list.filter((p) => p.sample).length, total: list.length };
  }
  return json({ exams, counts, signedIn: plans ? !!s : null, full: plan ? plan.full : null, saves: plan ? plan.saves : null }, 200, { 'Cache-Control': 'no-store' });
}

export const ROUTES = {
  'GET /api/exams/passages': getPassages,
  'GET /api/exams/access': getAccess,
  'POST /api/exams/results': postResult,
  'GET /api/exams/results': getResults,
  'GET /api/me/certificates': getMyCertificates,
};
export const PATTERNS = [
  ['POST', /^\/api\/exams\/results\/(ex-[\w-]{8,64})\/certificate$/, ['id'], postCertificate],
  ['PUT', /^\/api\/me\/certificates\/([A-Za-z0-9-]{12,20})$/, ['code'], putMyCertificate],
  ['GET', /^\/api\/certificates\/([A-Za-z0-9-]{12,20})$/, ['code'], getCertificate],
];
