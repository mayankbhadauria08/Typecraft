-- Exam practice: passages kept in the database (docs/EXAM-MODES.md §10).
-- Adds one table only. Every statement is CREATE … IF NOT EXISTS, so running the file twice changes nothing.
-- Apply on the live database by hand (it has no d1_migrations table): take a restore bookmark first.
--
-- The built-in passages stay in the code (src/passages). This table holds the extras: TypeCraft's own, added on
-- the admin console's Exam passages page (owner NULL), and an institute's own, written for one of its scheduled
-- tests (owner = the institute's id; never listed for anyone else, and sent to a student only once the test is open).
-- An edit adds a version and never changes an old one: a learner typing version 1 while it is edited is still
-- marked against version 1. The newest version of an id is the passage; its status says where it is shown.
CREATE TABLE IF NOT EXISTS exam_passages (
  id          TEXT NOT NULL,              -- 'x' + 10 hex (TypeCraft's own) or 'i' + 10 hex (an institute's)
  version     INTEGER NOT NULL,           -- 1, 2, …
  mode        TEXT NOT NULL,              -- the test it is for (shared/exam-rules.js MODES)
  title       TEXT NOT NULL,
  text        TEXT NOT NULL,              -- plain ASCII; a new line starts a paragraph
  owner       TEXT,                       -- NULL: TypeCraft's own; else institutes.id
  status      TEXT NOT NULL CHECK (status IN ('draft', 'live', 'retired')),
  sample      INTEGER NOT NULL DEFAULT 0, -- 1: free on every plan (TypeCraft's own only)
  created_by  TEXT,                       -- users.id of who saved this version
  created_at  TEXT NOT NULL,
  PRIMARY KEY (id, version)
);
CREATE INDEX IF NOT EXISTS exam_passages_mode ON exam_passages (mode, status);
CREATE INDEX IF NOT EXISTS exam_passages_owner ON exam_passages (owner);
