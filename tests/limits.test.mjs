// A classroom on one connection, and the day's email allowance (docs/LIMITS.md).
//   node --test tests/limits.test.mjs
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { makeEnv, startServer } from './server.mjs';
import { kit, OWNER } from './console-kit.mjs';
import { newId, newJoinCode, showJoinCode } from '../src/institute-access.js';
import { sendTemplate, processQueue, ALLOWANCE, sentLastDay } from '../src/mail.js';

const realFetch = globalThis.fetch;
const iso = (ms) => new Date(Date.now() + ms).toISOString();
let S, K, outbox = [], code, n = 0;
before(async () => {
  const env = makeEnv({ OWNER_EMAILS: OWNER, SITE_URL: 'https://typecraft.test', RESEND_API_KEY: 'test-key' });
  globalThis.fetch = async (url, init) => {
    if (String(url).startsWith('https://api.resend.com/')) { outbox.push(JSON.parse(init.body)); return new Response(JSON.stringify({ id: `re_${outbox.length}` }), { status: 200 }); }
    return realFetch(url, init);
  };
  S = { env, srv: await startServer(env, 8812) };
  S.base = `http://localhost:${S.srv.port}`;
  K = kit(S, { ipPrefix: '10.95.0.' });
  // an institute that is on, with a batch and its code
  const ins = newId('ins'), b = newId('bat');
  code = newJoinCode();
  await K.run(`INSERT INTO institutes (id, name, package_id, seats, price_paise, starts_at, ends_at, status, created_at, updated_at)
               VALUES (?1, 'Class Centre', 'premium', 100, 0, ?2, ?3, 'active', ?2, ?2)`, ins, iso(-86400000), iso(300 * 86400000));
  await K.run('INSERT INTO batches (id, institute_id, name, join_code, created_at, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?5)', b, ins, 'Morning', code, iso(0));
});
after(() => { S.srv.server.close(); globalThis.fetch = realFetch; });

/** A browser on the classroom's one connection. */
function onWifi(ip) { const c = K.client(); c.ip = ip; return c; }
const person = () => { const i = ++n; return { fullName: `Student ${i}`, email: `student${i}@example.com`, phoneNumber: '+91 98765 43210', password: 'correct horse 9', confirmPassword: 'correct horse 9' }; };

test('a class signs up on one Wi-Fi from its join link; without one, ten an hour', async () => {
  // without a code (or with a wrong one): the tight cap
  for (let i = 0; i < 10; i++) assert.equal((await onWifi('10.95.1.1')('POST', '/api/auth/signup', person())).status, 201);
  assert.equal((await onWifi('10.95.1.1')('POST', '/api/auth/signup', person())).status, 429);
  assert.equal((await onWifi('10.95.1.1')('POST', '/api/auth/signup', { ...person(), joinCode: 'ABCD-EFGH' })).status, 429, 'a code that opens no batch changes nothing');
  // from the batch's join link: the whole class
  for (let i = 0; i < 50; i++) {
    const r = await onWifi('10.95.1.1')('POST', '/api/auth/signup', { ...person(), joinCode: showJoinCode(code) });
    assert.equal(r.status, 201, `student ${i + 1}: ${r.text}`);
  }
});

test('a class signs in together; wrong passwords from one connection are still stopped', async () => {
  const accounts = [];
  for (let i = 0; i < 40; i++) {
    const c = onWifi(`10.95.2.${i + 1}`), p = person();
    assert.equal((await c('POST', '/api/auth/signup', p)).status, 201);
    accounts.push(p);
  }
  for (const p of accounts) assert.equal((await onWifi('10.95.2.200')('POST', '/api/auth/login', { email: p.email, password: p.password })).status, 200, p.email);
  // guessing: 30 wrong passwords across accounts, then even a right one waits
  for (let i = 0; i < 30; i++) assert.equal((await onWifi('10.95.2.201')('POST', '/api/auth/login', { email: accounts[i].email, password: 'wrong guess 1' })).status, 401);
  assert.equal((await onWifi('10.95.2.201')('POST', '/api/auth/login', { email: accounts[35].email, password: accounts[35].password })).status, 429);
});

test('a class joins its batch on one Wi-Fi; wrong codes from one connection are still stopped', async () => {
  for (let i = 0; i < 45; i++) {
    const c = onWifi(`10.95.3.${i + 1}`);
    assert.equal((await c('POST', '/api/auth/signup', person())).status, 201);
    c.ip = '10.95.3.250';
    assert.equal((await c('GET', `/api/institutes/join?code=${showJoinCode(code)}`)).status, 200);
    const r = await c('POST', '/api/institutes/join', { code: showJoinCode(code), adult: true });
    assert.equal(r.status, 201, `student ${i + 1}: ${r.text}`);
  }
  // two accounts guessing from one connection (each account has its own 20 an hour too)
  const guessers = [onWifi('10.95.3.251'), onWifi('10.95.3.253')];
  for (const g of guessers) { assert.equal((await g('POST', '/api/auth/signup', person())).status, 201); g.ip = '10.95.3.252'; }
  for (let i = 0; i < 30; i++) {
    assert.equal((await guessers[i % 2]('GET', `/api/institutes/join?code=ZZZZ-ZZ${String.fromCharCode(65 + (i % 20))}${String.fromCharCode(65 + Math.floor(i / 20))}`)).status, 404);
  }
  const guesser = guessers[0];
  assert.equal((await guesser('GET', `/api/institutes/join?code=${showJoinCode(code)}`)).status, 429, 'past 30 wrong codes, the connection waits');
});

test("the day's email allowance: past 75, emails that can wait do, and sign-in codes still go", async () => {
  // fill the day up to the line
  const used = await sentLastDay(S.env);
  const now = new Date().toISOString();
  for (let i = used; i < ALLOWANCE.perDay - ALLOWANCE.reserve; i++) {
    await K.run(`INSERT INTO email_logs (id, to_email, template, category, subject, payload, status, provider, attempts, created_at, updated_at, sent_at)
                 VALUES (?1, 'x@example.com', 'welcome', 'auth', 'Hi', '{}', 'sent', 'resend', 1, ?2, ?2, ?2)`, `em_fill_${i}`, now);
  }
  outbox = [];
  const wait = await sendTemplate(S.env, null, { to: 'a@example.com', template: 'welcome', data: { name: 'A', freeLessons: 'the first five lessons' } });
  assert.equal(wait.status, 'deferred');
  let row = await K.one('SELECT status, last_error, attempts, next_attempt_at FROM email_logs WHERE id = ?1', wait.id);
  assert.deepEqual([row.status, row.last_error, row.attempts], ['failed', 'daily_allowance', 0]); assert.ok(row.next_attempt_at);
  // a sign-in code is essential: it goes
  const otp = await sendTemplate(S.env, null, { to: 'b@example.com', template: 'otp_login', data: { name: 'B', code: '123456', minutes: 10 } });
  assert.equal(otp.status, 'sent');
  // a confirmation asked for at sign-up waits (it holds a link: no retry; they ask again), asked for later it goes
  const v1 = await sendTemplate(S.env, null, { to: 'c@example.com', template: 'verify_email', data: { name: 'C', link: 'https://x', code: null }, essential: false });
  assert.equal(v1.status, 'deferred');
  assert.equal((await K.one('SELECT next_attempt_at FROM email_logs WHERE id = ?1', v1.id)).next_attempt_at, null);
  assert.equal((await sendTemplate(S.env, null, { to: 'c@example.com', template: 'verify_email', data: { name: 'C', link: 'https://x', code: null } })).status, 'sent');
  assert.deepEqual(outbox.map((m) => m.to[0]), ['b@example.com', 'c@example.com']);
  // the job: still over, it waits again without a try; once the day's count drops, it goes
  await K.run('UPDATE email_logs SET next_attempt_at = ?2 WHERE id = ?1', wait.id, iso(-1000));
  let c = await processQueue(S.env);
  assert.equal(c.waiting, 1);
  row = await K.one('SELECT status, attempts, next_attempt_at FROM email_logs WHERE id = ?1', wait.id);
  assert.deepEqual([row.status, row.attempts], ['failed', 0]); assert.ok(Date.parse(row.next_attempt_at) > Date.now());
  await K.run('UPDATE email_logs SET sent_at = ?1 WHERE sent_at IS NOT NULL', iso(-2 * 86400000)); // a day later
  await K.run('UPDATE email_logs SET next_attempt_at = ?2 WHERE id = ?1', wait.id, iso(-1000));
  c = await processQueue(S.env);
  assert.equal(c.sent, 1);
  assert.equal((await K.one('SELECT status FROM email_logs WHERE id = ?1', wait.id)).status, 'sent');
  // on Resend's paid plan nothing waits
  await K.run('UPDATE email_logs SET sent_at = ?1 WHERE sent_at IS NOT NULL', new Date().toISOString());
  S.env.RESEND_PLAN = 'paid';
  assert.equal((await sendTemplate(S.env, null, { to: 'd@example.com', template: 'welcome', data: { name: 'D', freeLessons: 'x' } })).status, 'sent');
  delete S.env.RESEND_PLAN;
});
