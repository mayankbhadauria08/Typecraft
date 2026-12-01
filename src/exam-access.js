// Who may practise which exam passages (docs/EXAM-MODES.md §12). Each test is open to everyone (the default),
// follows the plans, or is closed, as set in Unlock conditions (src/learning-rules.js, 'exams'). Following the plans:
// Free gets the sample passages (two a test) and `limits.examSaves` saved results a day (5); a plan with the feature
// 'exams.full' gets every passage and its own limit (none on the paid plans). A batch's scheduled test is always
// open to its students, and drills always open to everyone. The server decides: passages the learner may not type
// are sent as titles only, and their results are refused.
import { remember, PUBLIC_DATA_TTL } from './memo.js';
import { loadRules, examStateOf } from './learning-rules.js';
import { entitlementsFor, has } from './entitlements.js';

const X = globalThis.TC_EXAMS;
/** Saved exam results a day while a test is open to everyone (as before exam access existed). */
export const DAILY_SAVES = 20;
/** Free's saved results a day when a test follows the plans, if its package doesn't say (migration 0020 sets 5). */
export const FREE_SAVES = 5;
export const FEATURE = 'exams.full';

/** The rules for everyone, remembered a minute (a console change clears it at once). */
export async function examRules(env) {
  return (await remember(env, 'learning-rules', PUBLIC_DATA_TTL, () => loadRules(env))).stored;
}
/** 'open' | 'plans' | 'closed' for a test; the drills are always open. */
export const stateOf = (stored, mode) => (X.isTest(mode) ? examStateOf(stored, mode) : 'open');

/** A learner's exam practice plan: { full: every passage, saves: saved results a day when a test follows the plans (null: no limit) }. */
export async function planOf(env, userId) {
  const ent = await entitlementsFor(env, userId);
  const saves = ent.limits ? ent.limits.examSaves : undefined;
  return { full: has(ent, FEATURE), saves: saves === undefined ? FREE_SAVES : saves };
}

/** Can this learner type this passage of a test in this state? (A batch's own test is checked separately.) */
export const mayType = (state, plan, passage) => state === 'open' || (state === 'plans' && (!!(plan && plan.full) || !!(passage && passage.sample)));
