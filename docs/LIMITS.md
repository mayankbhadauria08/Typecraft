# Limits for a classroom, and the day's email allowance

A class of students often shares one network address: the institute's Wi-Fi, or a mobile network that puts
many phones behind one address. Limits per address must give a whole class room while still stopping someone
who repeats a request to guess or to spam. And while email is on Resend's free plan (100 emails a day for the
whole site), one class must not use up the day so that a sign-in code for the admin console doesn't arrive.

## Per network address

| What | Before | Now | Where |
| --- | --- | --- | --- |
| Sign-ups without a join code | 10 an hour | 10 an hour | `src/auth.js` `NET.signup` |
| Sign-ups from a batch's join link (`/signup?next=/join/ABCD-EFGH`; the page sends `joinCode`) | 10 an hour | 100 an hour per batch code, when the code opens a batch of an institute that is on and inside its term | `NET.signupClass`, `codeOpensBatch` in `src/institute-access.js` |
| Sign-in tries | 30 per 15 minutes | 300 per 15 minutes (a flood guard) | `NET.login` |
| Wrong passwords | (inside the 30) | 30 per 15 minutes; past it even a right password waits | `NET.loginFail`; per account still 8 |
| Emailed sign-in codes asked for | 20 an hour | 40 an hour; per email still one a minute | `NET.otp` |
| Join codes looked up or used | 60 an hour, right or wrong | 400 an hour, of which 30 may be wrong; per account still 20 an hour | `JOIN_LIMIT` in `src/institutes.js` |

A join code has 8 characters from 32 (about 10^12 codes), so 30 wrong tries an hour can't find one.

## The day's email allowance (`src/mail.js`)

While `RESEND_PLAN` isn't `paid`, the last 25 of Resend's 100 a day are kept for essential emails: sign-in
codes (site and admin), password reset, email confirmation asked for by the person, password and email
changes, security and system alerts, payments, invoices, refunds and support replies (`ESSENTIAL`).

- Past 75 emails in the last 24 hours, any other email waits: its row is `failed` with `last_error`
  `daily_allowance`, not counted as a try, and the 10-minute job tries it every hour until the count drops
  (given up after 3 days). `sendTemplate` answers `deferred`.
- An email holding a code or link (`SENSITIVE`) that has to wait isn't kept: the confirmation sent at sign-up
  is such an email, so a student signing up late in a busy day confirms later from the reminder in their
  account ("send the email again" is essential and goes at once).
- Sign-up sends two emails (welcome and confirmation): both may wait. Student invitations may wait; the batch
  page says so and shows "Email goes out later".
- Resend's own limit still applies to essential emails past 100.
- With `RESEND_PLAN=paid` (after upgrading Resend) nothing waits.

## Not changed

- Workers Free (100,000 requests and 100,000 rows written a day, 10 ms of processing per request) and
  Resend's free plan: the owner moves to Workers Paid and Resend's paid plan with the first institute's
  payment.
- Smart Placement (running the Worker near the database) was considered and not turned on: the Worker serves
  the pages and reads the app's files through the assets binding, which would then come from the far
  location, making pages slower.

Tests: `tests/limits.test.mjs`.
