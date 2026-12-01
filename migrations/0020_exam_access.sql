-- Exam practice: the full set of passages as a plan feature, and saved exam results a day as a plan limit
-- (docs/EXAM-MODES.md §12). No new table. Running the file twice changes nothing more.
-- Apply on the live database by hand (it has no d1_migrations table): take a restore bookmark first.
--
-- Nothing is locked by this file: every test stays open to everyone until a test is set to follow the plans in
-- the admin console's Unlock conditions. Then Free gets the sample passages (two a test) and 5 saved results a day,
-- and every plan with 'Full exam practice' gets every passage and its own daily limit (none, as set here).
INSERT OR IGNORE INTO package_features (key, label, description, display_order) VALUES
  ('exams.full', 'Full exam practice', 'Every passage of the twelve exam practice tests, with no daily limit on saved results. Free has a sample of two passages a test.', 14);

-- every paid plan includes it (untick it on a plan in Packages to leave it out); subscriptions follow their package
UPDATE packages SET features = json_insert(features, '$[#]', 'exams.full')
 WHERE id <> 'free' AND json_valid(features)
   AND NOT EXISTS (SELECT 1 FROM json_each(packages.features) WHERE json_each.value = 'exams.full');

-- saved exam results a day: 5 on Free, no limit on the paid plans (a plan that already has a number keeps it)
UPDATE packages SET limits = json_set(limits, '$.examSaves', CASE WHEN id = 'free' THEN 5 ELSE NULL END)
 WHERE json_valid(limits) AND json_type(limits, '$.examSaves') IS NULL;
