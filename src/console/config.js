// Admin console settings shared by the server modules in src/console/.
// See docs/ADMIN-CONSOLE.md.

/**
 * Where the console's pages live: '/admin' unless the Cloudflare secret ADMIN_PATH gives another address
 * (docs/ADMIN-CONSOLE.md §10). The repository is public, so the real address is never written in the code.
 * With ADMIN_PATH set, /admin, /admin.html and /console answer "page not found" like any unknown address.
 * A live binding: useAdminPath() sets it at the start of every request and job (the env is the same for all).
 */
export const DEFAULT_BASE = '/admin';
export let CONSOLE_BASE = DEFAULT_BASE;
/** Paths the console can't take over: the site's own top-level addresses. */
const TAKEN = /^\/(api|app|site|shared|js|css|img|fonts|account|institute|login|signup|admin|console)(\/|$)/;
/** ADMIN_PATH cleaned: '/' + 8 to 64 lower-case letters, digits and hyphens, or null if unusable. */
export function adminPathOf(value) {
  const v = String(value || '').trim().replace(/\/+$/, '');
  const p = v.startsWith('/') ? v : '/' + v;
  return /^\/[a-z0-9-]{8,64}$/.test(p) && !TAKEN.test(p) ? p : null;
}
export function useAdminPath(env) { CONSOLE_BASE = adminPathOf(env && env.ADMIN_PATH) || DEFAULT_BASE; }
/** Is the console at its own secret address (so the old ones must look like nothing)? */
export const hiddenAddress = () => CONSOLE_BASE !== DEFAULT_BASE;

// __Host- cookies: Secure, Path=/, no Domain (see src/http.js). Strict: never sent on cross-site requests.
export const ADMIN_COOKIE = '__Host-tc_admin';
export const STEP_COOKIE = '__Host-tc_admin_step';

const MIN = 60 * 1000, HOUR = 60 * MIN, DAY = 24 * HOUR;

/**
 * How long an admin sign-in lasts. A Super Admin picks one under Security (platform_settings 'admin_session',
 * { length: '1d' }); it is read on every request, so a change applies at once to everyone signed in.
 * idleMs: signed out after this long without a request. maxMs: signed out this long after signing in,
 * whatever the activity. The sensitive-change password check (FRESH_MS) is the same for every choice.
 */
export const SESSION_LENGTHS = {
  '30m': { idleMs: 30 * MIN, maxMs: 8 * HOUR, idle: '30 minutes', max: '8 hours' },
  '2h': { idleMs: 2 * HOUR, maxMs: 12 * HOUR, idle: '2 hours', max: '12 hours' },
  '8h': { idleMs: 8 * HOUR, maxMs: DAY, idle: '8 hours', max: '1 day' },
  '1d': { idleMs: DAY, maxMs: 7 * DAY, idle: '1 day', max: '7 days' },
};
export const DEFAULT_SESSION_LENGTH = '30m';
export const SESSION_SETTING = 'admin_session';
/** The cookie outlives every choice: the server alone decides when a session has ended. */
export const COOKIE_MAX_MS = Math.max(...Object.values(SESSION_LENGTHS).map((l) => l.maxMs));

/** The rules for a stored setting (its JSON text, or null): { key, idleMs, maxMs, idle, max }. Anything unknown is the default. */
export function sessionLength(value) {
  let key = DEFAULT_SESSION_LENGTH;
  try { const v = JSON.parse(value || '{}'); if (v && Object.prototype.hasOwnProperty.call(SESSION_LENGTHS, v.length)) key = v.length; } catch { /* the default */ }
  return { key, ...SESSION_LENGTHS[key] };
}
export const FRESH_MS = 10 * 60 * 1000;     // sensitive actions need the password confirmed in the last 10 minutes
export const TOUCH_MS = 60 * 1000;          // last_seen_at is written at most once a minute
export const STEP_MS = 10 * 60 * 1000;      // time to enter the emailed code after the password step

export const ROLE_LABELS = { owner: 'Super Admin', admin: 'Admin', support: 'Support' };
