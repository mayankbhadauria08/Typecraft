// The two passes of a saved exam practice result (migration 0018, docs/EXAM-MODES.md §7), for every module
// that reads exam_results: `exam_results.passed` is the pass at the general (unreserved) limit, which an
// institute sees; `exam_result_marks.passed_own` is the pass at the limit for the learner's own category,
// which the learner and their certificates use. The category itself is never stored.
import '../shared/exam-passages.js';
import '../shared/exam-rules.js';

const X = globalThis.TC_EXAMS;

/**
 * Runs fn(marks): marks is true with exam_result_marks to read from, false before migration 0018 is applied
 * (then a result's own pass is its general pass, as it was before categories).
 */
export async function withMarks(fn) {
  try { return await fn(true); } catch (err) {
    if (/no such table: exam_result_marks/i.test(String(err && err.message))) return fn(false);
    throw err;
  }
}
/** SQL for a result's own pass (alias `a` is exam_results), and the join it needs. */
export const OWN_PASS = (marks, a = 'r') => (marks ? `COALESCE(m.passed_own, ${a}.passed)` : `${a}.passed`);
export const MARKS_JOIN = (marks, a = 'r') => (marks ? `LEFT JOIN exam_result_marks m ON m.result_id = ${a}.id` : '');

/** The figure lists show for a saved result row (snake_case columns, with `mode`): { label, value, text }. */
export function figureOf(r, mode = r.mode) {
  return X.headline(mode, { strokes: r.strokes, correctStrokes: r.correct_strokes, full: r.full_mistakes, half: r.half_mistakes,
    words: r.words, seconds: r.seconds, netWpm: r.net_wpm });
}
