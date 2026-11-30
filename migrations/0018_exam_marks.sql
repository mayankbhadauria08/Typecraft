-- Exam practice: each exam's own marking (docs/EXAM-MODES.md §7).
-- Adds one table only. Every statement is CREATE … IF NOT EXISTS, so running the file twice changes nothing.
-- Apply on the live database by hand (it has no d1_migrations table): take a restore bookmark first.
--
-- From this update, exam_results.passed is the pass at the general (unreserved) limit: what an institute
-- sees, and what scheduled tests count. Some exams allow more mistakes for other categories of candidate
-- (SSC: every category but unreserved). The pass at the learner's own category's limit is kept here, for the
-- learner's own pages and their certificates. The category itself is never stored.
-- Results saved before this table exists have no row here: their `passed` stays what it was.
CREATE TABLE IF NOT EXISTS exam_result_marks (
  result_id   TEXT PRIMARY KEY REFERENCES exam_results (id) ON DELETE CASCADE,
  passed_own  INTEGER NOT NULL,    -- 1: met the goal at the limit for the learner's own category
  created_at  TEXT NOT NULL
);
