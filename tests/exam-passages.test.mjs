// Exam practice passages kept in the database (docs/EXAM-MODES.md §10): TypeCraft's own, added on the admin
// console, and an institute's own, written for one of its scheduled tests.
//   node --test tests/exam-passages.test.mjs
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { makeEnv, startServer } from './server.mjs';
import { kit, OWNER } from './console-kit.mjs';
import { newId, newJoinCode } from '../src/institute-access.js';
import { builtIn } from '../src/passages/index.js';
import { cleanPassage, isStoredId } from '../src/exam-passage-store.js';
import { forgetAll } from '../src/memo.js';
import '../shared/exam-rules.js';

const X = globalThis.TC_EXAMS;
const IST = 330 * 60000;
const iso = (ms) => new Date(Date.now() + ms).toISOString();
const istParts = (ms) => { const s = new Date(Date.now() + ms + IST).toISOString(); return { day: s.slice(0, 10), time: s.slice(11, 16) }; };
const today = () => new Date().toISOString().slice(0, 10);
let S, K, admin, support, learner, n = 0;
before(async () => {
  const env = makeEnv({ OWNER_EMAILS: OWNER, SITE_URL: 'https://typecraft.test' });
  S = { env, srv: await startServer(env, 8809) };
  S.base = `http://localhost:${S.srv.port}`;
  K = kit(S, { ipPrefix: '10.92.0.' });
  admin = await K.consoleLogin(await K.account({ role: 'admin', name: 'Kavita Ops' }));
  support = await K.consoleLogin(await K.account({ role: 'support', name: 'Rahul Help' }));
  learner = await K.account({ email: 'passage.learner@example.com', name: 'Passage Learner' });
});
after(() => { S.srv.server.close(); });

const SSC = builtIn('ssc-typing');
// TypeCraft's own extra passage, then an edit of it: three words changed
const V1 = 'A notice from the district office. ' + SSC[1].text;
let k = 0;
const V2 = V1.replace(/ the /g, (m) => (++k <= 3 ? ' a ' : m));
// an institute's own, with curly quotes as a word processor types them
const OWN_RAW = '  “Quillmoor” Typing Hall opens at nine. ' + SSC[2].text + '\r\n';
const OWN = '"Quillmoor" Typing Hall opens at nine. ' + SSC[2].text;
/** The passage up to a whole word near `at` characters: what someone stopped typing at. */
const upTo = (text, at) => text.slice(0, text.lastIndexOf(' ', at));
const pub = async (who = learner, mode = 'ssc-typing') => (await who.learner('GET', `/api/exams/passages?mode=${mode}`)).body.passages;
/** A saved result's body: `passage` typed (in part), marked in the browser the way the page does it. */
function attempt(passage, typed, extra = {}) {
  const r = X.score('ssc-typing', passage, typed, 600, { optimal: true });
  return { id: `ex-pass-${String(++n).padStart(6, '0')}`, mode: 'ssc-typing', passageId: passage.id, typed, seconds: 600, path: r.path, today: today(), ...extra };
}

async function setup(tag) {
  const ins = newId('ins'), b = newId('bat');
  await K.run(`INSERT INTO institutes (id, name, package_id, seats, price_paise, starts_at, ends_at, status, created_at, updated_at)
               VALUES (?1, ?2, 'premium', 20, 0, ?3, ?4, 'active', ?3, ?3)`, ins, `Centre ${tag}`, iso(-10 * 86400000), iso(300 * 86400000));
  await K.run('INSERT INTO batches (id, institute_id, name, join_code, created_at, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?5)', b, ins, 'Morning', newJoinCode(), iso(0));
  const teacher = await K.account({ email: `teacher.${tag}@example.com`, name: 'Pooja Verma' });
  const sid = newId('stf');
  await K.run(`INSERT INTO institute_staff (id, institute_id, user_id, email, role, status, invited_at, joined_at) VALUES (?1, ?2, ?3, ?4, 'teacher', 'active', ?5, ?5)`, sid, ins, teacher.id, teacher.email, iso(0));
  await K.run('INSERT INTO batch_teachers (batch_id, staff_id, assigned_at) VALUES (?1, ?2, ?3)', b, sid, iso(0));
  const asha = await K.account({ email: `asha.${tag}@example.com`, name: 'Asha Singh' });
  await K.run(`INSERT INTO institute_students (id, institute_id, batch_id, user_id, status, adult_confirmed_at, joined_at) VALUES (?1, ?2, ?3, ?4, 'active', ?5, ?5)`,
    newId('mem'), ins, b, asha.id, iso(0));
  return { ins, b, teacher, asha, url: `/api/institutes/${ins}/batches/${b}/tests` };
}

test('a passage from a form: keyboard characters only, a paragraph a line, the size of the test', () => {
  let c = cleanPassage('ssc-typing', { title: '  A   test ', text: '  “Fees” — ₹500…\r\n\r\n  second   line\t here ' });
  assert.equal(c.title, 'A test');
  assert.equal(c.text, '"Fees" - Rs. 500...\nsecond line here');
  assert.match(c.fields.text, /^36 key depressions: a passage for this test needs 1,750 to 2,000\.$/);
  c = cleanPassage('ssc-typing', { title: 'No', text: OWN_RAW });
  assert.equal(c.text, OWN); assert.ok(c.fields.title, 'a title of 3 to 80'); assert.equal(c.fields.text, undefined);
  c = cleanPassage('ssc-typing', { title: 'Accents', text: OWN.replace('opens', 'ouvre à') });
  assert.match(c.fields.text, /English \(US\) keyboard\. Change or remove: à/);
  assert.equal(cleanPassage('drill', { title: 'A drill', text: 'asdf' }).fields.mode, 'Choose a test.');
  assert.match(cleanPassage('cpct', { title: 'Too short for CPCT', text: OWN }).fields.text, /3,800 to 4,800/);
});

test('the console: support looks, an admin adds and edits; every version is kept, and only live ones reach learners', async () => {
  let r = await support('GET', '/api/console/exam-passages');
  assert.equal(r.status, 200); assert.equal(r.body.can.manage, false);
  assert.deepEqual(r.body.modes.map((m) => m.id), X.ORDER);
  assert.equal(r.body.modes[0].builtIn.length, SSC.length); assert.deepEqual(r.body.modes[0].fits, [1750, 2000]);
  assert.equal((await support('POST', '/api/console/exam-passages', { mode: 'ssc-typing', title: 'From support', text: V1 })).status, 403);
  assert.equal((await learner.learner('GET', '/api/console/exam-passages')).status, 401);
  r = await admin('POST', '/api/console/exam-passages', { mode: 'ssc-typing', title: 'x', text: 'Too short.' });
  assert.equal(r.status, 400); assert.ok(r.body.error.fields.title); assert.ok(r.body.error.fields.text);

  assert.equal((await pub()).length, SSC.length, 'learners: the built-in ones (and now remembered for a minute)');
  r = await admin('POST', '/api/console/exam-passages', { mode: 'ssc-typing', title: 'A notice from the district office', text: V1, status: 'draft' });
  assert.equal(r.status, 201, JSON.stringify(r.body));
  const id = r.body.passage.id;
  assert.ok(isStoredId(id) && id[0] === 'x'); assert.equal(r.body.passage.version, 1); assert.equal(r.body.passage.kd, V1.length);
  assert.equal((await pub()).length, SSC.length, 'a draft is not shown');
  for (const title of ['A NOTICE from the district office', SSC[5].title]) {
    r = await admin('POST', '/api/console/exam-passages', { mode: 'ssc-typing', title, text: V2 });
    assert.equal(r.status, 400); assert.match(r.body.error.fields.title, /has this title/, title);
  }
  r = await admin('POST', '/api/console/exam-passages', { mode: 'ssc-dest', title: 'A notice from the district office', text: V1 });
  assert.equal(r.status, 400); assert.equal(r.body.error.fields.title, undefined, 'the same title for another test is fine (this one is too short for DEST)');
  r = await admin('PUT', `/api/console/exam-passages/${id}`, { version: 1, status: 'live' });
  assert.equal(r.status, 200); assert.equal(r.body.passage.status, 'live'); assert.equal(r.body.passage.version, 1, 'a status change is not a new version');
  let list = await pub();
  assert.equal(list.length, SSC.length + 1, 'live: shown at once (the console change cleared the remembered list)');
  assert.deepEqual([list.at(-1).id, list.at(-1).version, list.at(-1).text], [id, 1, V1]);
  assert.equal((await pub(learner, 'ssc-dest')).length, builtIn('ssc-dest').length, "another test's list is unchanged");

  // a learner starts version 1 …
  const typed = upTo(V1, 1200);
  const first = attempt({ id, text: V1 }, typed, { passageVersion: 1 });
  // … while an admin changes the words: version 2. Saving from version 1 again is refused.
  r = await admin('PUT', `/api/console/exam-passages/${id}`, { version: 1, text: V2 });
  assert.equal(r.status, 200); assert.equal(r.body.passage.version, 2);
  r = await admin('PUT', `/api/console/exam-passages/${id}`, { version: 1, title: 'Another title' });
  assert.equal(r.status, 409); assert.equal(r.body.error.code, 'changed');
  r = await admin('PUT', `/api/console/exam-passages/${id}`, { version: 2, text: '  ' + V2 + '  ' });
  assert.equal(r.body.unchanged, true, 'the same words, once cleaned');
  r = await admin('GET', `/api/console/exam-passages/${id}`);
  assert.deepEqual(r.body.versions.map((v) => [v.version, v.text === V1, v.createdBy]), [[2, false, 'Kavita Ops'], [1, true, 'Kavita Ops']]);
  list = await pub();
  assert.deepEqual([list.at(-1).version, list.at(-1).text], [2, V2]);

  // the result is marked against the version typed; without one, against the newest
  r = await learner.learner('POST', '/api/exams/results', first);
  assert.equal(r.status, 201, JSON.stringify(r.body)); assert.equal(r.body.result.full + r.body.result.half, 0, 'version 1, typed without a mistake');
  r = await learner.learner('POST', '/api/exams/results', attempt({ id, text: V1 }, typed));
  assert.equal(r.status, 201); assert.ok(r.body.result.full > 0, 'marked against version 2, the changed words are mistakes');

  // retired: not shown to learners, but old results stay marked, and its versions stay in the console
  r = await admin('PUT', `/api/console/exam-passages/${id}`, { version: 2, status: 'retired' });
  assert.equal(r.status, 200);
  assert.equal((await pub()).length, SSC.length);
  r = await admin('GET', '/api/console/exam-passages?status=retired');
  assert.deepEqual(r.body.items.map((x) => [x.id, x.versions, x.updatedBy]), [[id, 2, 'Kavita Ops']]);
  assert.deepEqual((await K.audits('course.passage_%')).map((a) => a.action), ['course.passage_add', 'course.passage_status', 'course.passage_edit', 'course.passage_status']);
  assert.equal((await admin('PUT', '/api/console/exam-passages/x0000000000', { version: 1, status: 'live' })).status, 404);
});

test("an institute's own passage: only its students get it, and only once the test is open", async () => {
  const s = await setup('own');
  const later = istParts(2 * 3600000), now = istParts(0);
  const when = { day: later.day, time: later.time, windowMinutes: 60 };
  let d = (await s.teacher.learner('GET', s.url)).body;
  assert.equal(d.ownPassages, true);
  assert.deepEqual(d.modes.map((m) => [m.id, m.fits, m.own]), X.ORDER.map((m) => [m, d.modes.find((x) => x.id === m).fits, []]));
  assert.deepEqual(d.modes[0].fits, [1750, 2000]);

  let r = await s.teacher.learner('POST', s.url, { mode: 'ssc-typing', passageId: 'own', ownPassage: { title: 'x', text: 'Too short.' }, ...when });
  assert.equal(r.status, 400); assert.ok(r.body.error.fields.ownTitle); assert.match(r.body.error.fields.ownText, /key depressions/);
  r = await s.teacher.learner('POST', s.url, { mode: 'ssc-typing', passageId: 'own', ...when });
  assert.equal(r.status, 400, 'no passage sent'); assert.ok(r.body.error.fields.ownText);
  r = await s.teacher.learner('POST', s.url, { mode: 'ssc-typing', passageId: 'own', ownPassage: { title: 'The Quillmoor notice', text: OWN_RAW }, ...when });
  assert.equal(r.status, 201, JSON.stringify(r.body));
  const t1 = r.body.test;
  assert.match(t1.passageId, /^i[0-9a-f]{10}$/); assert.equal(t1.passageTitle, 'The Quillmoor notice'); assert.equal(t1.state, 'upcoming');
  const pid = t1.passageId;

  // listed for this institute to use again; never in the list every learner gets, nor for another institute
  d = (await s.teacher.learner('GET', s.url)).body;
  assert.deepEqual(d.modes.find((m) => m.id === 'ssc-typing').own, [{ id: pid, title: 'The Quillmoor notice' }]);
  assert.equal(d.tests[0].passageTitle, 'The Quillmoor notice');
  assert.ok(!(await pub(s.asha)).some((p) => p.id === pid));
  const s2 = await setup('own2');
  assert.deepEqual((await s2.teacher.learner('GET', s2.url)).body.modes.find((m) => m.id === 'ssc-typing').own, []);
  r = await s2.teacher.learner('POST', s2.url, { mode: 'ssc-typing', passageId: pid, ...when });
  assert.equal(r.status, 400); assert.ok(r.body.error.fields.passageId, "another institute's passage can't be set");
  r = await s.teacher.learner('POST', s.url, { mode: 'ssc-dest', passageId: pid, ...when });
  assert.equal(r.status, 400, 'nor for another test');

  // the student sees the title while it waits, never the words
  r = await s.asha.learner('GET', `/api/me/batch-tests/${t1.id}`);
  assert.equal(r.status, 200); assert.equal(r.body.test.passageTitle, 'The Quillmoor notice');
  assert.ok(!r.text.includes('Typing Hall opens at nine'));
  r = await s.asha.learner('POST', `/api/me/batch-tests/${t1.id}/start`, {});
  assert.equal(r.status, 409); assert.ok(!r.text.includes('Typing Hall opens at nine'));

  // the same passage again, open now: the start sends it
  r = await s.teacher.learner('POST', s.url, { mode: 'ssc-typing', passageId: pid, day: now.day, time: now.time, windowMinutes: 60 });
  assert.equal(r.status, 201); const t2 = r.body.test; assert.equal(t2.state, 'open');
  r = await s.asha.learner('POST', `/api/me/batch-tests/${t2.id}/start`, {});
  assert.equal(r.status, 200);
  assert.deepEqual(r.body.passage, { id: pid, title: 'The Quillmoor notice', text: OWN, version: 1 });
  const P = r.body.passage;

  // a result for it: only in its test
  r = await s.asha.learner('POST', '/api/exams/results', attempt(P, upTo(P.text, 900), { passageVersion: 1 }));
  assert.equal(r.status, 400); assert.match(r.body.error.fields.passageId, /scheduled test/);
  r = await s.asha.learner('POST', '/api/exams/results', attempt(P, upTo(P.text, 900), { passageVersion: 1, batchTestId: t2.id }));
  assert.equal(r.status, 201, JSON.stringify(r.body)); assert.equal(r.body.batchTest.counted, true);
  assert.equal(r.body.result.full + r.body.result.half, 0);
  r = await s.teacher.learner('GET', `${s.url}/${t2.id}`);
  assert.equal(r.body.test.passageTitle, 'The Quillmoor notice'); assert.equal(r.body.rows[0].state, 'submitted');

  // a built-in passage's start sends it too
  r = await s.teacher.learner('POST', s.url, { mode: 'ssc-typing', passageId: 's4', day: now.day, time: now.time, windowMinutes: 30 });
  r = await s.asha.learner('POST', `/api/me/batch-tests/${r.body.test.id}/start`, {});
  assert.deepEqual(r.body.passage, { id: 's4', title: SSC[3].title, text: SSC[3].text });

  // the console sees it, with the institute's name, and can't change it
  r = await admin('GET', '/api/console/exam-passages?owner=institutes');
  assert.deepEqual(r.body.items.map((x) => [x.id, x.ownerName, x.status]), [[pid, 'Centre own', 'live']]);
  assert.equal((await admin('GET', '/api/console/exam-passages')).body.items.some((x) => x.id === pid), false, "TypeCraft's list is its own");
  r = await admin('PUT', `/api/console/exam-passages/${pid}`, { version: 1, status: 'retired' });
  assert.equal(r.status, 403);
  const logs = await K.audits('institute.passage_add');
  assert.equal(logs.length, 1); assert.equal(logs[0].target, `institute:${s.ins}`);
  assert.deepEqual(JSON.parse(logs[0].detail), { batch: 'Morning', mode: 'ssc-typing', title: 'The Quillmoor notice', passage: pid, by: 'institute' });
});

test('before migration 0019: the built-in passages work as before, and the extras say they are not switched on yet', async () => {
  const s = await setup('pre19');
  await K.run('DROP TABLE exam_passages');
  forgetAll(S.env);
  const when = { ...istParts(3 * 3600000), windowMinutes: 60 };
  assert.equal((await pub()).length, SSC.length);
  let r = await admin('GET', '/api/console/exam-passages');
  assert.equal(r.status, 503); assert.match(r.body.error.message, /0019/);
  assert.equal((await s.teacher.learner('GET', s.url)).body.ownPassages, false);
  r = await s.teacher.learner('POST', s.url, { mode: 'ssc-typing', passageId: 'own', ownPassage: { title: 'Mine', text: OWN }, ...when });
  assert.equal(r.status, 503); assert.equal(r.body.error.code, 'own_passages_not_ready');
  assert.equal((await K.one('SELECT COUNT(*) AS n FROM batch_tests WHERE batch_id = ?1', s.b)).n, 0, 'nothing half kept');
  r = await s.teacher.learner('POST', s.url, { mode: 'ssc-typing', passageId: 'x0123456789', ...when });
  assert.equal(r.status, 400, 'a stored passage that cannot be found');
  r = await s.teacher.learner('POST', s.url, { mode: 'ssc-typing', passageId: 's3', ...when });
  assert.equal(r.status, 201); assert.equal(r.body.test.passageTitle, SSC[2].title);
  r = await learner.learner('POST', '/api/exams/results', attempt(SSC[0], upTo(SSC[0].text, 700)));
  assert.equal(r.status, 201);
  r = await learner.learner('POST', '/api/exams/results', attempt({ id: 'x0123456789', text: V1 }, upTo(V1, 700), { passageVersion: 1 }));
  assert.equal(r.status, 400); assert.ok(r.body.error.fields.passageId);
});
