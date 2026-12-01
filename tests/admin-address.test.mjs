// The admin console at a secret address (docs/ADMIN-CONSOLE.md §10): with the Cloudflare secret ADMIN_PATH set,
// the console lives there, and /admin, /admin.html and /console are unknown pages that point nowhere.
//   node --test tests/admin-address.test.mjs
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { makeEnv, startServer } from './server.mjs';
import { kit, OWNER } from './console-kit.mjs';
import { adminPathOf } from '../src/console/config.js';

const SECRET = '/ops-desk-7k2q9x';
let S, K, owner;
before(async () => {
  const env = makeEnv({ OWNER_EMAILS: OWNER, SITE_URL: 'https://typecraft.test', ADMIN_PATH: SECRET });
  S = { env, srv: await startServer(env, 8811) };
  S.base = `http://localhost:${S.srv.port}`;
  K = kit(S, { ipPrefix: '10.94.0.' });
  owner = await K.consoleLogin(await K.owner());
});
after(() => { S.srv.server.close(); });

const get = (path, cookie) => fetch(S.base + path, { redirect: 'manual', headers: cookie ? { cookie } : {} });

test('the secret address is checked: letters, digits and hyphens, 8 to 64, not one of the site\'s own', () => {
  assert.equal(adminPathOf('ops-desk-7k2q9x'), '/ops-desk-7k2q9x');
  assert.equal(adminPathOf(' /ops-desk-7k2q9x/ '), '/ops-desk-7k2q9x');
  for (const bad of ['', null, '/short', '/Ops-Desk-7k2q9x', '/ops/desk/7k2q9x', '/admin', '/console', '/ops desk 7k2q9x', '/' + 'a'.repeat(65)]) {
    assert.equal(adminPathOf(bad), null, String(bad));
  }
});

test('the old addresses are unknown pages, and nothing on them points to the new one', async () => {
  for (const path of ['/admin', '/admin/login', '/admin/system-health', '/admin.html', '/console', '/console/customers']) {
    const r = await get(path);
    // (the static files answer an old .html address by dropping the .html: /admin, which is unknown)
    if (path === '/admin.html' && r.status === 307) assert.equal(new URL(r.headers.get('location'), S.base).pathname, '/admin');
    else assert.equal(r.status, 404, path);
    assert.ok(!(await r.text()).includes(SECRET) && !String(r.headers.get('location')).includes(SECRET), path);
  }
  const robots = await (await get('/robots.txt')).text();
  assert.ok(!robots.includes(SECRET) && !robots.includes('admin'));
  assert.ok(!(await (await get('/sitemap.xml')).text()).includes(SECRET));
});

test('the console works at its secret address', async () => {
  let r = await get(SECRET);
  assert.equal(r.status, 302); assert.equal(new URL(r.headers.get('location'), S.base).pathname, `${SECRET}/login`);
  r = await get(`${SECRET}/login`);
  assert.equal(r.status, 200);
  const login = await r.text();
  assert.ok(login.includes(`data-console-base="${SECRET}"`));
  // signed in: the pages, their menu and their links all use it
  r = await owner('GET', `${SECRET}/system-health`);
  assert.equal(r.status, 200);
  const page = r.text;
  assert.ok(page.includes(`href="${SECRET}/customers"`) && !/href="\/admin[/"]/.test(page));
  // and links the APIs hand out
  const d = await owner('GET', '/api/console/dashboard');
  assert.equal(d.status, 200); assert.ok(!JSON.stringify(d.body).includes('"/admin'));
});
