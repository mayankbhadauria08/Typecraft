// Exam access (docs/EXAM-MODES.md §12): every test open to everyone until the console says otherwise; a test that
// follows the plans gives Free the sample passages and a daily limit, and plans with Full exam practice every passage;
// a closed test can't be taken; a batch's scheduled test is always open to its students.
//   node --test tests/exam-access.test.mjs
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { makeEnv, startServer } from './server.mjs';
import { kit, OWNER } from './console-kit.mjs';
import { newId, newJoinCode } from '../src/institute-access.js';
import { builtIn } from '../src/passages/index.js';
import { mergeLimits, entitlementsFor } from '../src/entitlements.js';
import { cleanStored } from '../src/learning-rules.js';
import '../shared/exam-rules.js';

const X = globalThis.TC_EXAMS;
const IST = 330 * 60000;
const iso = (ms) => new Date(Date.now() + ms).toISOString();
const istParts = (ms) => { const s = new Date(Date.now() + ms + IST).toISOString(); return { day: s.slice(0, 10), time: s.slice(11, 16) }; };
let S, K, owner, admin, free, paid, n = 0;
before(async () => {
  const env = makeEnv({ OWNER_EMAILS: OWNER, SITE_URL: 'https://typecraft.test' });
  S = { env, srv: await startServer(env, 8810) };
  S.base = `http://localhost:${S.srv.port}`;
  K = kit(S, { ipPrefix: '10.93.0.' });
  owner = await K.consoleLogin(await K.owner());
  admin = await K.consoleLogin(await K.account({ role: 'admin', name: 'Kavita Ops' }));
  free = await K.account({ email: 'free.exam@example.com', name: 'Asha Free' });
  paid = await K.account({ email: 'paid.exam@example.com', name: 'Ravi Paid' });
  await K.subscription(paid.id, 'pro');
});
after(() => { S.srv.server.close(); });

const visitor = () => K.client();
const SSC = builtIn('ssc-typing');
const upTo = (text, at) => text.slice(0, text.lastIndexOf(' ', at));
/** A result's body, typed (in part) from `passage` and marked in the browser the way the page does it. */
function attempt(mode, passage, extra = {}) {
  const typed = upTo(passage.text, 600), r = X.score(mode, passage, typed, 300, { optimal: true });
  return { id: `ex-acc-${String(++n).padStart(6, '0')}`, mode, passageId: passage.id, typed, seconds: 300, path: r.path, today: new Date().toISOString().slice(0, 10), ...extra };
}
const save = (who, body) => who.learner('POST', '/api/exams/results', body);
const passagesOf = async (c, mode = 'ssc-typing') => (await c('GET', `/api/exams/passages?mode=${mode}`)).body;
async function setExams(exams, who = owner) {
  const u = (await who('GET', '/api/console/unlock')).body;
  return who('PUT', '/api/console/unlock/exams', { exams, reason: 'Selling the full set', updatedAt: u.updatedAt });
}

test('limits: saved exam results a day merge as the most generous, and a plan that does not say leaves it as it is', () => {
  assert.equal(mergeLimits({ examSaves: 5 }, { examSaves: null }).examSaves, null);
  assert.equal(mergeLimits({ examSaves: 5 }, { examSaves: 12 }).examSaves, 12);
  assert.equal(mergeLimits({ examSaves: 5 }, {}).examSaves, 5);
  assert.equal(mergeLimits({}, {}).examSaves, undefined);
  // the rules keep only real tests, and only the states that differ from open
  assert.deepEqual(Object.keys(cleanStored({ exams: { 'ssc-typing': { state: 'plans' }, cpct: { state: 'open' }, nope: { state: 'closed' } } }).exams), ['ssc-typing']);
});

test('by default every test is open to everyone: every passage, no sign-in needed, 20 saved results a day', async () => {
  const a = (await visitor()('GET', '/api/exams/access')).body;
  assert.ok(X.ORDER.every((m) => a.exams[m] === 'open')); assert.equal(a.full, null); assert.deepEqual(a.counts, {});
  const p = await passagesOf(visitor());
  assert.equal(p.state, 'open'); assert.equal(p.full, true);
  assert.ok(p.passages.every((x) => x.text && !x.locked));
  const r = await save(free, attempt('ssc-typing', SSC[9]));
  assert.equal(r.status, 201); assert.equal(r.body.today.limit, 20);
});

test('the console: only with a plan on sale that has Full exam practice can a test follow the plans', async () => {
  // migration 0020 put the feature on every paid plan, and 5 a day on Free
  const pk = await K.many("SELECT id, features, limits FROM packages ORDER BY display_order");
  assert.deepEqual(pk.map((p) => [p.id, JSON.parse(p.features).includes('exams.full'), JSON.parse(p.limits).examSaves]),
    [['free', false, 5], ['starter', true, null], ['pro', true, null], ['premium', true, null], ['lifetime', true, null]]);
  let u = (await admin('GET', '/api/console/unlock')).body;
  assert.equal(u.exams.length, 12); assert.ok(u.exams.every((e) => e.state === 'open' && e.samples === 2));
  assert.deepEqual(u.fullPlans.map((p) => p.id), ['starter', 'pro', 'premium', 'lifetime']);
  assert.equal((await setExams({ 'ssc-typing': 'plans' }, admin)).status, 403, 'admins see it; changing it is for those with "Change unlock conditions"');
  assert.equal((await owner('PUT', '/api/console/unlock/exams', { exams: { 'ssc-typing': 'plans' }, updatedAt: u.updatedAt })).status, 400, 'a reason is needed');
  assert.equal((await owner('PUT', '/api/console/unlock/exams', { exams: { 'ssc-typing': 'sometimes' }, reason: 'x', updatedAt: u.updatedAt })).status, 400);
  // no paid plan on sale with the feature: refused
  const saved = pk.filter((p) => p.id !== 'free');
  await K.run("UPDATE packages SET features = '[\"lessons.all\"]' WHERE id <> 'free'");
  let r = await setExams({ 'ssc-typing': 'plans' });
  assert.equal(r.status, 409); assert.equal(r.body.error.code, 'no_full_plan');
  for (const p of saved) await K.run('UPDATE packages SET features = ?2 WHERE id = ?1', p.id, p.features);
  r = await setExams({ 'ssc-typing': 'plans', 'ssc-dest': 'plans', 'rrb-ntpc': 'open' });
  assert.equal(r.status, 200, JSON.stringify(r.body)); assert.equal(r.body.done, '2 tests changed. Learners see it within a minute.');
  assert.deepEqual(r.body.exams.filter((e) => e.state !== 'open').map((e) => [e.id, e.state, e.reason, e.by]),
    [['ssc-typing', 'plans', 'Selling the full set', 'Mayank Owner'], ['ssc-dest', 'plans', 'Selling the full set', 'Mayank Owner']]);
  const log = await K.audits('unlock.exams');
  assert.deepEqual(JSON.parse(log.at(-1).detail).changes, [{ test: 'SSC typing', from: 'open', to: 'plans' }, { test: 'SSC data entry', from: 'open', to: 'plans' }]);
  assert.equal((await setExams({ 'ssc-typing': 'plans' })).body.unchanged, true);
  // a lesson rule saved afterwards keeps the exam rules
  u = (await owner('GET', '/api/console/unlock')).body;
  r = await owner('POST', '/api/console/unlock/rules', { scope: 'lesson', target: 'l40', effect: 'open', reason: 'Open day', updatedAt: u.updatedAt });
  assert.equal(r.status, 200); assert.equal(r.body.exams.find((e) => e.id === 'ssc-typing').state, 'plans');
  u = r.body;
  r = await owner('POST', '/api/console/unlock/rules', { scope: 'lesson', target: 'l40', effect: 'plans', reason: 'Back', updatedAt: u.updatedAt });
  assert.equal(r.status, 200);
});

test('following the plans: Free gets the sample, and its 5 saved results a day; a plan with the full set gets everything', async () => {
  // signed out: the sample in full, the rest as titles only
  let p = await passagesOf(visitor());
  assert.equal(p.state, 'plans'); assert.equal(p.full, false);
  assert.deepEqual(p.passages.filter((x) => !x.locked).map((x) => x.id), ['s1', 's2']);
  assert.ok(p.passages.filter((x) => x.locked).every((x) => !('text' in x) && x.title && x.kd));
  const a = (await visitor()('GET', '/api/exams/access')).body;
  assert.equal(a.exams['ssc-typing'], 'plans'); assert.equal(a.signedIn, false); assert.deepEqual(a.counts['ssc-typing'], { samples: 2, total: 30 });
  // Free: the same; a locked passage's result is refused, the sample's are kept up to 5 a day (one was saved while open)
  p = await passagesOf(free.learner);
  assert.equal(p.full, false); assert.equal(p.passages.filter((x) => !x.locked).length, 2);
  let r = await save(free, attempt('ssc-typing', SSC[4]));
  assert.equal(r.status, 402); assert.equal(r.body.error.code, 'plan_required'); assert.equal(r.body.error.feature, 'exams.full');
  for (let i = 0; i < 4; i++) {
    r = await save(free, attempt('ssc-typing', SSC[i % 2]));
    assert.equal(r.status, 201, JSON.stringify(r.body)); assert.equal(r.body.today.limit, 5);
  }
  r = await save(free, attempt('ssc-typing', SSC[0]));
  assert.equal(r.status, 429); assert.match(r.body.error.message, /Your plan keeps 5 exam results a day/);
  // a test still open to everyone keeps its 20 a day
  r = await save(free, attempt('cpct', builtIn('cpct')[6]));
  assert.equal(r.status, 201); assert.equal(r.body.today.limit, 20);
  // a paid plan: every passage, no daily limit
  p = await passagesOf(paid.learner);
  assert.equal(p.full, true); assert.ok(p.passages.every((x) => x.text));
  assert.equal((await paid.learner('GET', '/api/exams/access')).body.full, true);
  for (let i = 0; i < 7; i++) {
    r = await save(paid, attempt('ssc-typing', SSC[5 + i]));
    assert.equal(r.status, 201); assert.equal(r.body.today.limit, null);
  }
  // drills are always open
  assert.ok((await passagesOf(visitor(), 'drill')).passages.every((x) => x.text));
});

test('a plan bought before full exam practice existed gets it once its package has it; an institute seat too', async () => {
  const old = await K.account({ email: 'old.sub@example.com', name: 'Old Subscriber' });
  const sub = await K.subscription(old.id, 'starter');
  await K.run(`UPDATE user_subscriptions SET features = '["lessons.all","arcade.daily","arcade.all","tests.basic"]', limits = '{"lessons":"all","dailyTests":20,"historyDays":null}' WHERE id = ?1`, sub);
  let ent = await entitlementsFor(S.env, old.id);
  assert.ok(ent.features.includes('exams.full')); assert.equal(ent.limits.examSaves, null);
  assert.equal((await passagesOf(old.learner)).full, true);
  // taken off the package: a plan bought without it goes back to the sample
  await K.run(`UPDATE packages SET features = json_remove(features, '$[#-1]') WHERE id = 'starter' AND json_extract(features, '$[#-1]') = 'exams.full'`);
  ent = await entitlementsFor(S.env, old.id);
  assert.equal(ent.features.includes('exams.full'), false);
  await K.run(`UPDATE packages SET features = json_insert(features, '$[#]', 'exams.full') WHERE id = 'starter'`);
  // an institute seat counts like its package
  const ins = newId('ins'), b = newId('bat');
  await K.run(`INSERT INTO institutes (id, name, package_id, seats, price_paise, starts_at, ends_at, status, created_at, updated_at)
               VALUES (?1, 'Seat Centre', 'premium', 5, 0, ?2, ?3, 'active', ?2, ?2)`, ins, iso(-86400000), iso(300 * 86400000));
  await K.run('INSERT INTO batches (id, institute_id, name, join_code, created_at, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?5)', b, ins, 'Morning', newJoinCode(), iso(0));
  const st = await K.account({ email: 'seat.student@example.com', name: 'Seat Student' });
  await K.run(`INSERT INTO institute_students (id, institute_id, batch_id, user_id, status, adult_confirmed_at, joined_at) VALUES (?1, ?2, ?3, ?4, 'active', ?5, ?5)`, newId('mem'), ins, b, st.id, iso(0));
  assert.equal((await passagesOf(st.learner)).full, true);
});

test("a batch's scheduled test is always open to its students, whatever their plan", async () => {
  // an institute on a plan without the full set
  await K.run(`INSERT OR IGNORE INTO packages (id, name, description, price_paise, validity_days, features, limits, highlight, active, display_order, created_at, updated_at)
               VALUES ('basic', 'Basic', 'Lessons only', 4900, 30, '["lessons.all"]', '{"lessons":"all","dailyTests":3,"historyDays":7,"examSaves":5}', 0, 0, 9, ?1, ?1)`, iso(0));
  const ins = newId('ins'), b = newId('bat');
  await K.run(`INSERT INTO institutes (id, name, package_id, seats, price_paise, starts_at, ends_at, status, created_at, updated_at)
               VALUES (?1, 'Basic Centre', 'basic', 5, 0, ?2, ?3, 'active', ?2, ?2)`, ins, iso(-86400000), iso(300 * 86400000));
  await K.run('INSERT INTO batches (id, institute_id, name, join_code, created_at, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?5)', b, ins, 'Evening', newJoinCode(), iso(0));
  const teacher = await K.account({ email: 'basic.teacher@example.com', name: 'Basic Teacher' });
  const sid = newId('stf');
  await K.run(`INSERT INTO institute_staff (id, institute_id, user_id, email, role, status, invited_at, joined_at) VALUES (?1, ?2, ?3, ?4, 'teacher', 'active', ?5, ?5)`, sid, ins, teacher.id, teacher.email, iso(0));
  await K.run('INSERT INTO batch_teachers (batch_id, staff_id, assigned_at) VALUES (?1, ?2, ?3)', b, sid, iso(0));
  const st = await K.account({ email: 'basic.student@example.com', name: 'Basic Student' });
  await K.run(`INSERT INTO institute_students (id, institute_id, batch_id, user_id, status, adult_confirmed_at, joined_at) VALUES (?1, ?2, ?3, ?4, 'active', ?5, ?5)`, newId('mem'), ins, b, st.id, iso(0));
  assert.equal((await passagesOf(st.learner)).full, false, 'the institute\'s plan has no full set');
  const now = istParts(0);
  let r = await teacher.learner('POST', `/api/institutes/${ins}/batches/${b}/tests`, { mode: 'ssc-typing', passageId: 's7', day: now.day, time: now.time, windowMinutes: 60 });
  assert.equal(r.status, 201);
  const tid = r.body.test.id;
  // its result outside the test is refused; started, it is taken and counts
  assert.equal((await save(st, attempt('ssc-typing', SSC[6]))).status, 402);
  r = await st.learner('POST', `/api/me/batch-tests/${tid}/start`, {});
  assert.equal(r.status, 200); assert.equal(r.body.passage.id, 's7');
  r = await save(st, attempt('ssc-typing', r.body.passage, { batchTestId: tid }));
  assert.equal(r.status, 201, JSON.stringify(r.body)); assert.equal(r.body.batchTest.counted, true); assert.equal(r.body.today.limit, null);
  // once in, another result for it is practice, and follows the plan again
  assert.equal((await save(st, attempt('ssc-typing', SSC[6], { batchTestId: tid }))).status, 402);
});

test('a closed test: nothing to type and nothing saved; open again, as before', async () => {
  let r = await setExams({ cpct: 'closed' });
  assert.equal(r.status, 200);
  const p = await passagesOf(paid.learner, 'cpct');
  assert.deepEqual([p.state, p.passages.length], ['closed', 0]);
  assert.equal((await visitor()('GET', '/api/exams/access')).body.exams.cpct, 'closed');
  r = await save(paid, attempt('cpct', builtIn('cpct')[3]));
  assert.equal(r.status, 403); assert.equal(r.body.error.code, 'exam_closed');
  r = await setExams({ cpct: 'open', 'ssc-typing': 'open', 'ssc-dest': 'open' });
  assert.equal(r.status, 200);
  assert.ok((await passagesOf(free.learner)).passages.every((x) => x.text), 'open again: every passage for everyone');
});

test("the plan's saved results a day is set in Packages; a save without it keeps it; System health sees update 0020", async () => {
  const pkg = (await owner('GET', '/api/console/packages/free')).body;
  assert.equal(pkg.package.limits.examSaves, 5);
  let r = await owner('PUT', '/api/console/packages/free', { limits: { ...pkg.package.limits, examSaves: -1 } });
  assert.equal(r.status, 400);
  const { examSaves, ...rest } = pkg.package.limits;
  r = await owner('PUT', '/api/console/packages/free', { limits: { ...rest, dailyTests: 4 } });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(JSON.parse((await K.one("SELECT limits FROM packages WHERE id = 'free'")).limits).examSaves, 5, 'not sent: kept');
  let h = (await owner('GET', '/api/console/health')).body;
  assert.equal(h.migrations.find((m) => m.id === '0020').applied, true);
  await K.run("DELETE FROM package_features WHERE key = 'exams.full'");
  h = (await owner('GET', '/api/console/health')).body;
  const m = h.migrations.find((x) => x.id === '0020');
  assert.deepEqual([m.applied, m.missing], [false, ["the plan feature 'exams.full'"]]);
  await K.run("INSERT INTO package_features (key, label, description, display_order) VALUES ('exams.full', 'Full exam practice', 'x', 14)");
  assert.equal(examSaves, 5);
});
