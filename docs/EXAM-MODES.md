# Exam practice and verifiable certificates

Practice tests in the style of the government typing tests Indian learners prepare for, and a
code on every certificate that anyone can check on a public page.

## Status

| Step | What | Status |
| --- | --- | --- |
| 0 | This plan, migration 0008, shared rules and passages | built |
| 1 | Exam practice page and saving results | built |
| 2 | Certificate codes, verify page, Certificates page in the account | built |
| 3 | Codes on the certificates printed from the app | built |
| 4 | Tests, walk-through, docs, pull request | built |
| 5 | Each exam's own marking, pass lines by category (§7, migration 0018) | built (exam course step 1) |
| 6 | Word order and paragraphs marked as SSC does, mistakes labelled, drills (§8) | built (exam course step 2) |
| 7 | The passage bank: 30 passages a test, private to the Worker, served by the API (§9) | built (exam course step 3a) |
| 8 | Passages kept in the database: TypeCraft's own from the console, an institute's own for its tests (§10, migration 0019) | built (exam course step 3b) |
| 9 | Each exam's screen (trial round, restart, printed passage) and nine more tests: twelve in all, each with its exam page (§11) | built (exam course step 4) |
| 10 | Exam access: a free sample and the full set on the plans, switched per test in Unlock conditions (§12, migration 0020) | built, switched off (exam course step 4b) |

## 1. Decisions

- **Three tests, English only** (Hindi comes with Hindi typing, later):

  | Test | Time | Passage | Backspace | Words | Passes when |
  | --- | --- | --- | --- | --- | --- |
  | SSC-style typing test (LDC, JSA, PA, SA) | 10 min | about 1,800 key depressions | allowed | only as many words as the passage | 1,750 key depressions typed (35 wpm) and mistakes within the category's limit: 7% of the words unreserved, 10% others |
  | SSC-style data entry test (DEO, DEST) | 15 min | about 2,250 key depressions | allowed | only as many words as the passage | 2,000 correct key depressions (8,000 an hour) and mistakes within the category's limit: 5% unreserved, 7% others |
  | CPCT-style English typing test (MP) | 15 min | two passages, about 4,000 key depressions | **off** | no limit | 30 net words a minute over the full 15 minutes |

  Sources: SSC's skill-test notices (master text on screen, about 1,750 key depressions in English,
  only as many words as the master text, arrow keys and Backspace allowed to correct), the SSC CHSL
  scheme (35 wpm English in 10 minutes = about 10,500 key depressions an hour; DEO 8,000 key
  depressions an hour, 15 minutes, 2,000 to 2,200 key depressions, judged on correct entry), and
  published CPCT guides (15 minutes English, 30 net wpm to qualify, Backspace disabled). SSC sets the
  error limits in each year's result, by category (§7); until 1 December 2026 our bar was a flat 5%.
- **Marking** follows the full and half mistake method Indian recruitment typing tests publish:
  - full mistake: a word left out, a wrong or misspelt word, an extra word (one per word at most);
  - half mistake: wrong capitals, wrong or missing punctuation, a missing space between two words or
    a space inside a word;
  - mistakes = full + half / 2; gross speed = key depressions / 5 / minutes; net speed = gross speed −
    mistakes / minutes; correct key depressions = the letters and spaces of the words typed right;
    mistakes % = mistakes / words of the passage reached × 100.
- **Practice, not the real thing.** Every page says these are practice tests in the style of the
  exams, not the exams' own software, and that each exam's notice has the final word. Certificates
  never name SSC or CPCT: they say "10-minute typing test with a set passage".
- **The server marks the test.** The browser sends what was typed and how long it took; the
  Worker scores it with the same shared rules and stores the numbers only, never the typed text.
  Impossible results (faster than 200 wpm, longer than the test) are refused.
  Lining the words up the best way takes a few milliseconds of CPU, and a free-plan Worker has 10 ms
  a request, so the browser does it and sends its path (one letter per step: M a word typed, O left
  out, X extra, J two words run together, S a word split). The Worker replays the path against the
  passage and the typing, refuses one that does not fit, and counts the mistakes itself, in about
  1 ms. A path cannot hide a mistake; a wrong path only costs more. Without a usable path the
  Worker uses its own quick path, which can count a mistake or two more in rare cases (a skipped
  line and a repeated line close together).
- **Certificate figures are rounded down** (41.6 net wpm shows as 41; 0.29% mistakes as 99% right),
  so a certificate never claims more than was typed.
- **Free for everyone.** Anyone can take a test; a free account saves results (20 a day).
- **Certificates:** every speed certificate from the course and every passed exam test gets a code
  (12 letters and digits, in three groups). Anyone can check a code at `/verify`; the page shows the
  holder's name, the result and the date, and says the test was taken online without supervision.
  The holder can stop sharing a certificate (the page then says the code can't be checked) and
  share it again. Printing stays a Premium feature, as today; the code and link work on every plan.

## 2. Data: `migrations/0008_exams.sql`

- `exam_results`: one row per saved attempt (the numbers, never the typed text).
- `certificate_codes`: `code` → `user_id`, `kind` ('level' | 'exam'), `ref` (the level, or the
  exam result's id), `shared`, `created_at`, `updated_at`. One code per certificate.

Before 0008 is applied: the exam page still works without saving ("not switched on yet"), the
verify page says checking isn't switched on yet, and the app prints certificates without a code.

## 3. Files

- `shared/exam-rules.js` (TC_EXAMS): the tests, `score(mode, passage, typed, seconds, { category })`,
  `judge()` (each exam's own rule), `verdict()`, `headline()`, `goalText()`, the categories.
- `src/exam-marks.js`: the two passes of a saved result (§7), for every module that reads `exam_results`.
- `src/exams.js`: `POST /api/exams/results`, `GET /api/exams/results`,
  `POST /api/exams/results/:id/certificate`, `GET /api/me/certificates`,
  `PUT /api/me/certificates/:code`, `GET /api/certificates/:code` (public).
- Pages: `/exam-practice` (public, in the site menu), `/verify` and `/verify/:code` (public, not
  indexed), `/account/certificates` (account menu). The app's account menu links to both, and its
  Progress screen shows each speed certificate's code (on the picture and as a link).
- `js/rewards-ui.js`: the certificate picture prints the code and where to check it.
- Privacy policy: two lines on exam results and certificate checks (its own date, 19 November 2026).
- Tests: `tests/exams.test.mjs`.

## 4. Going live

1. Bookmark, then apply `migrations/0008_exams.sql` (two new tables; no row changes). Never
   `wrangler d1 migrations apply`. **Done 19 Nov 2026** (bookmark in `docs/LAUNCH.md` §1f).
2. Merge. Learners see "Update ready, reload" once (`sw.js` typecraft-next-8).


Institutes (docs/INSTITUTES.md §9): the verify answer also carries `institute` (where the holder had a seat when they earned the certificate, or null), and the certificate picture prints "Trained at <institute>" when given one.

## 5. Exam pages and guides (build sequence step 3)

Public pages that explain each exam and send people to the practice tests. Search engines can
find them: they are in the sitemap, the footer ("Exams"), the Resources menu (Guides), the exam
practice page and the typing test page. All are server-rendered with no page script, apart from
the 10-minute test.

| Page | What it has | JSON-LD |
| --- | --- | --- |
| `/ssc-chsl-typing-test` | LDC/JSA typing test: rules table, marking, our test next to the real one, tips, FAQ | BreadcrumbList, FAQPage |
| `/ssc-dest-typing-test` | CGL DEST and CHSL DEO skill test: rules, what 8,000 an hour means, FAQ | BreadcrumbList, FAQPage |
| `/cpct-typing-test` | MP CPCT: rules, the score scale, Backspace off, FAQ | BreadcrumbList, FAQPage |
| `/10-minute-typing-test` | the typing test set to 10 minutes, exam totals for 10 minutes, FAQ | BreadcrumbList, FAQPage |
| `/guides` | the guides and exam pages | none |
| `/guides/ssc-typing-test-marking` | full and half mistakes from SSC's guidelines, a worked example | Article, BreadcrumbList |
| `/guides/key-depressions-per-hour` | KDPH, converting, correct key depressions, worked examples | Article, BreadcrumbList |
| `/guides/gross-and-net-typing-speed` | gross and net speed, mistakes %, character accuracy versus word marking | Article, BreadcrumbList |

- Files: `src/pages/public/exam-seo.js` (the lists that link the pages, tables, FAQ section,
  JSON-LD), one file per page, registered in `src/pages/public.js`.
- `/typing-test` now offers 15 s to 15 minutes (`LENGTHS` in `src/pages/public/typing-test.js`;
  the server keeps up to 900 s) and reads `?d=<seconds>`; it also gained an FAQ and links to the
  exam pages. The account history filter lists the new lengths.
- **Facts.** Rules come from the exams' notices and guidelines where we could read them, and each
  file's header comment names its sources. Where a notice is silent (SSC's error allowance, CPCT's
  Backspace rule) the page says so instead of guessing. Every exam page says the tests are
  TypeCraft's practice, not the exams' software, and names the official site. `CHECKED` in
  `exam-seo.js` is the date the facts were checked: re-check the pages when a new notice comes
  out (SSC CHSL and CGL each year) and update it.
- `tests/exam-pages.test.mjs` checks that the pages render with valid JSON-LD, are in the sitemap
  and linked from the site, that every link on them works, and that what they say about our
  practice tests (lengths, passage sizes, goals, the worked example's marking) matches
  `shared/exam-rules.js`. Change a test's rules there and this test tells you which page to update.
- Search Console and Bing are not set up yet, and the sitemap has not been submitted (owner's
  decision, build sequence step 2).

## 7. Each exam's own marking (exam course step 1)

The research behind this is the doc "Government typing exams: research and course design" (30 Nov 2026).

- **Rule kinds** (`RULE_KINDS` in `shared/exam-rules.js`), each test has one in `MODES[id].rule`:

  | Kind | Passes when | Exam |
  | --- | --- | --- |
  | `errorPct` | `strokes` key depressions typed in the time, mistakes % within the category's limit | SSC typing test |
  | `kdph` | `correctStrokes` correct key depressions in the time, mistakes % within the limit | SSC data entry (DEST, DEO) |
  | `net` | `wpm` net words a minute over the full time | CPCT |
  | `forgiven` | (words − (mistakes − `forgivePct`% of words) × `perMistake`) ÷ minutes ≥ `wpm` | RRB NTPC |
  | `penalty` | (words − mistakes × `perMistake`) ÷ minutes ≥ `wpm`; optional `marks` bands | DDA JSA, Delhi Police HCM |
  | `freeErrors` | (words − (mistakes − `free`) × `perMistake`) ÷ minutes ≥ `wpm` | UPSSSC |
  | `errorPctNet` | (words − mistakes) ÷ minutes ≥ `wpm` and mistakes % within the limit | Supreme Court JCA |

  Words are key depressions ÷ 5, whole words only. The speed formulas divide by the test's own minutes, as
  the exams' notices do. `tests/exams.test.mjs` checks each kind against the exams' own worked examples
  (RRB, DDA, Delhi Police, UPSSSC). Every result carries `exam.working`: the lines that show how it was worked
  out, shown under the result.
- **Categories.** SSC allows more mistakes for every category but unreserved: for CHSL 2025, 7% and 10% in the
  typing test, 5% and 7% in the data entry test (`rule.limits = { general, others }`). The page asks for the
  category (unreserved, OBC, EWS, SC, ST, PwBD, ex-servicemen), keeps it in the browser (`tc.exam.category`) and
  sends it with each result. **The server never stores it.**
- **Two passes** (migration 0018). `exam_results.passed` is now the pass at the general (unreserved) limit:
  institutes see only this (batch tests, the teaching page, a student's page, the spreadsheet), so a teacher
  can't work out a student's category. `exam_result_marks.passed_own` is the pass at the limit for the
  learner's own category: their own list, their scheduled-test status and their certificates use it. The
  general limit is the strictest, so a general pass is always an own pass. Results saved before 0018 have no
  marks row and keep the pass they were given (5% then).
- **Before 0018 is applied** results are marked at the general limit, and the answer says `categoryIgnored`
  so the page can say so. Nothing fails.
- Pages: the SSC CHSL and DEST pages and the marking guide give the CHSL 2025 limits by category (sources in
  each file's header); `CHECKED` is 30 November 2026.

### Going live

1. Merge. Nothing changes for anyone until a result is saved.
2. Bookmark, then apply `migrations/0018_exam_marks.sql` (one new table; no row changes). Never
   `wrangler d1 migrations apply`. System health lists it.

## 8. Closer marking and drills (exam course step 2)

- **Word order.** Two words typed the wrong way round are one half mistake (SSC's transposition rule), where
  they used to be two wrong words. The alignment has a sixth step, `T`, in the path the browser sends; the
  Worker checks it like the others (`replay()` refuses a `T` over words that were not swapped).
- **Paragraphs.** A new line in a passage starts a paragraph. In tests that mark them (`paragraphs: true`: the
  SSC typing and data entry tests, and the drills), each paragraph must begin on a new line with the Tab key,
  the first one too; a paragraph begun with spaces, not begun at all, or a new line where the passage has none
  is a half mistake (`paragraphMistakes()`, worked out from the same path, so the browser and the Worker agree).
  Passages without paragraphs are marked as before: a new line is a space. On the page, Tab types a tab in the
  box while a passage has paragraphs; Esc, then Tab, leaves the box, so the keyboard never gets stuck.
- **Mistakes labelled.** `MISTAKES` names each kind, full or half, and the rule it breaks (SSC's revised
  guidelines, 2022); the result lists every mistake with its rule, and says which kinds cost the most.
- **Drills.** Seven three-minute drills (`P.drill`, mode `drill`, rule `clean`), each on one rule: spaces after
  marks, capitals for names, figures and amounts, paragraphs with Tab, brackets and quotes, long words, every
  word in order. Free, marked like a test, never saved: the API refuses them (`X.isTest()`), and they can't be
  set for a batch or given as an assignment.
- No migration.

## 9. The passage bank (exam course step 3a)

- **Where passages live.** `src/passages/` (`ten.js`, `ten-long.js`, `drills.js`, and `index.js`, the registry).
  `src/` is not uploaded as a public file (`.assetsignore`), so a passage reaches a browser only through
  `GET /api/exams/passages?mode=<test or drill>` (public, `no-store`), which sends the set with each passage's
  counts. The old public `shared/exam-passages.js` is gone. `shared/exam-rules.js` has no passages of its own:
  the Worker registers its built-in ones (`usePassages()`), the page the ones it fetched, and `score()` takes the
  passage itself. Server modules ask `src/exam-passage-store.js` (`listPassages`, `findPassage`), so passages
  kept elsewhere can join the built-in ones.
- **The page** fetches a test's passages when the learner points at or focuses its card (so Start is usually
  instant), or on the click; a deep link (`?test=`) and a scheduled test fetch first, then start.
- **Sets** (by `MODES[mode].set`): `ssc` 30 passages of 1,780 to 1,900 key depressions (SSC's master passage is
  about 1,750); `dest` 30 of 2,180 to 2,350 (DEST and DEO: 2,000 to 2,200); `cpct` 30 pairs, a 10-minute passage
  then a data entry one (about 4,000); `drill` the 7 drills. The 53 new passages (s5 to s30, d4 to d30) are
  original, in 4 to 6 paragraphs, with figures, dates and amounts; s1 to s4 and d1 to d3 are unchanged, and c1 to
  c4 keep their pairs (saved results and scheduled tests name passages by id).
- **Free sample.** The first two passages of each set carry `sample: true` (s1, s2, d1, d2, c1, c2). Nothing is
  locked yet: that is step 4b (§12).
- `tests/exams.test.mjs` checks every passage's size for its test, plain ASCII, single spaces and one new line
  between paragraphs, paragraphs in the new ones, figures in the data entry ones, unique ids and titles, and
  the samples. Add a passage: give it the next id, run the tests, and check its counts.
- No migration.

## 10. Passages kept in the database (exam course step 3b)

- **Migration 0019** adds `exam_passages` (one table, two indexes; nothing else changes). A row is one version of a
  passage: `id` is `x` + 10 hex (TypeCraft's own) or `i` + 10 hex (an institute's), `owner` is NULL or the
  institute's id, `status` is draft, live or retired, `sample` marks a free one (step 4b). An edit of the title or
  the words adds the next version and never changes an old one; the status and the sample tick change the newest
  version. The newest version of an id is the passage.
- **`src/exam-passage-store.js`** is where every server module gets a passage: `listPassages(env, mode)` (the
  built-in set, then TypeCraft's live extras, newest version, remembered for a minute), `findPassage(env, mode,
  id, version?)` (any status, any owner: for marking), `titlesOf()`, `institutePassages()`,
  `passageForInstitute()` (built-in, TypeCraft's live, or the institute's own), `cleanPassage(mode, { title, text })`
  and `insertPassage()`.
- **A passage from a form** (`cleanPassage`): curly quotes, long dashes, the ellipsis and the rupee sign become what
  an English (US) keyboard types (`"`, `-`, `...`, `Rs. `); each line is a paragraph, blank lines go, spaces are
  single; any other character outside printable ASCII is refused by name. The title is 3 to 80 characters. The
  size must fit the test (`FITS` in `src/passages/index.js`): SSC typing 1,750 to 2,000 key depressions, DEST
  2,100 to 2,500, CPCT 3,800 to 4,800.
- **Admin console, Course → Exam passages** (`/course/exam-passages`; `exams.view` for admin and support,
  `exams.manage` for admin). It shows the built-in passages of each test (read-only: they are in the code), and
  lists the extras with filters: whose (TypeCraft's or institutes'), test, status. New passage: test, title, words,
  free sample, draft or live. A title is used once a test (the built-in ones and TypeCraft's own that aren't
  retired), since learners and teachers choose by title. Edit: from the version opened; if someone saved in between, the save is refused and
  asks for a reload (two people saving at once: the same). Versions: every version, with who saved it. An
  institute's passage is shown with the institute's name and can't be changed here. Activity log:
  `course.passage_add`, `course.passage_edit`, `course.passage_status`. A change clears the public pages' minute
  cache, so learners see it at once.
- **Learners** get live extras after the built-in passages in `GET /api/exams/passages`, each with its `version`.
  The page sends `passageVersion` with a result, and the result is marked against that version: someone typing
  version 1 while it is edited is still marked against version 1. Without a version, the newest is used.
- **An institute's own passage.** The scheduling dialog on the batch page has "Write my own passage…" (and lists
  the ones it wrote before, "Yours: …"). `POST …/tests` with `passageId: 'own'` and `ownPassage { title, text }`
  cleans it as above (field errors `ownTitle`, `ownText`; the dialog asks again with what was written) and keeps
  the passage and the test together (one batch: neither without the other). The passage is never listed for
  anyone else, and another institute can't set it. A student sees its title while the test waits; the words come
  only from `POST /api/me/batch-tests/:tid/start`, so only while the test is open. A result for it is saved only
  with its `batchTestId`. Activity log: `institute.passage_add` (and `institute.test_add` names the passage).
- **Every scheduled test's start now sends its passage** (`passage { id, title, text, version? }`), built-in ones
  too; the page starts with it, and fetches the test's set alongside for "Take it again". A TypeCraft passage
  edited while a test is open: students who start after the edit type the new version; each is marked against the
  version they typed.
- **Before migration 0019**: the built-in passages work as before; the console page says database update 0019
  hasn't been applied; the batch page doesn't offer "Write my own passage", and a request for one is answered
  503 `own_passages_not_ready` with nothing kept.
- **Going live**: take a restore bookmark, then apply `migrations/0019_exam_passages.sql` by hand (never
  `wrangler d1 migrations apply`). System health detects it by its table and indexes.
- Tests: `tests/exam-passages.test.mjs`.

## 11. Twelve tests, each with its exam's screen (exam course step 4)

Sources: the research of 30 November 2026 (project doc `claude/exam-course-research.md` and the doc it links to).
Where a notice was silent the test says what it does instead (`MODES[mode].note`), and so does its page.

| Test (`mode`) | Group | Time | Rule | Screen | Passages (set) | Page |
| --- | --- | --- | --- | --- | --- | --- |
| SSC typing (`ssc-typing`) | SSC | 10 | errorPct 1,750, 7% / 10% | Backspace, word limit, paragraphs | `ssc` | /ssc-chsl-typing-test |
| SSC data entry (`ssc-dest`) | SSC | 15 | kdph 2,000, 5% / 7% | as SSC, trial 5 min | `dest` | /ssc-dest-typing-test |
| SSC DEO Part A (`ssc-deo-a`) | SSC | 15 | kdph 3,750 (15,000 an hour), 5% / 7% | as SSC, printed | `deoA` | /ssc-dest-typing-test |
| RRB NTPC (`rrb-ntpc`) | central | 10 | forgiven: 30 wpm, 5% forgiven, 10 words a mistake | no Backspace, restart, trial 1 min | `ssc` | /rrb-ntpc-typing-test |
| CAPF HCM (`capf-hcm`) | central | 10 | kdph 1,750 (10,500 an hour), no error limit | Backspace | `ssc` | /capf-hcm-typing-test |
| EPFO SSA (`epfo-ssa`) | central | 10 | net 35 (formula not published) | Backspace | `ssc` | /epfo-ssa-typing-test |
| Supreme Court JCA (`sc-jca`) | central | 10 | errorPctNet: 35 wpm, 3% | Backspace | `ssc` | /supreme-court-jca-typing-test |
| Delhi Police HCM (`delhi-police-hcm`) | delhi | 10 | penalty: 30 wpm, 10 words a mistake, 10 to 25 marks | Backspace, printed | `dest` | /delhi-police-hcm-typing-test |
| DDA JSA (`dda-jsa`) | delhi | 10 | penalty: 35 wpm, 10 words a mistake | Backspace, trial 2 min | `ssc` | /dda-jsa-typing-test |
| DSSSB LDC (`dsssb-ldc`) | delhi | 10 | net 35 (formula not found) | Backspace | `ssc` | /dsssb-typing-test |
| CPCT English (`cpct`) | state | 15 | net 30 over the full time | no Backspace, trial (mock) 5 min | `cpct` | /cpct-typing-test |
| UPSSSC English (`upsssc-english`) | state | 5 | freeErrors: 30 wpm, 5 free, 5 words each (coaching sites) | Backspace | `upsssc` | /upsssc-typing-test |

- **The screen's switches** (`MODES[mode]`): `backspace`; `wordLimit` (SSC's software: no more words than the
  passage); `restart` (RRB: after the last word the passage starts again, and those words count: marking lines the
  typing up with the passage repeated as often as needed); `paragraphs`; `trial` (minutes of a trial round, offered
  on the card, not marked or saved: a summary, the mistakes, then "Start the test"); `paper` (the passage looks like
  a printed sheet in a book face, and "Print it" prints the passage alone); `note`. Every test stops at its time;
  none highlights words or scrolls the passage. Where there is no word limit, the page says when the end of the
  passage is reached (RRB: start again).
- **Marking**: `kdph` works without `limits` (CAPF: only correct key depressions count). The page shows each exam's
  working. Certificates for the exams that take words off their own way (RRB, DDA, Delhi Police, UPSSSC, Supreme
  Court) show that speed, "words a minute after mistakes, the exam's way"; the others keep net speed.
- **Passages**: `deoA` pairs each data entry passage with a 10-minute one (3,989 to 4,084 key depressions);
  `upsssc` is the opening of each 10-minute passage, in one paragraph, ending on a sentence (1,124 to 1,297). `FITS`
  gives every test the size an added passage must have. Seven tests share the `ssc` set: TypeCraft's own extras are
  per test (§10).
- **Institutes** can schedule and assign any of the twelve; the batch page's exam table has a column only for the
  tests its students have taken.
- **Pages**: eight new exam pages built from one shape (`src/pages/public/exam-page-kit.js`, which describes our
  practice test from the rules, so the two can't drift); DEO Part A is on the DEST page, with the DEST's trial. All
  are in `EXAM_PAGES` (the guides hub and exam practice link every one; the footer the main ones) and in
  `/sitemap.xml`. The sitemap is not submitted to Search Console until the owner says so.
- **Cached scripts**: every page script now carries `?v=` `ASSET_VERSION` (14), so the app's service worker, which
  serves files from its cache first, can't keep an old `shared/exam-rules.js` that disagrees with the Worker.
- No migration. Tests: `tests/exams.test.mjs`, `tests/exam-pages.test.mjs`.

## 12. Exam access: a free sample, the full set on the plans (exam course step 4b)

Shipped **switched off**: every test stays open to everyone, as before, until the owner changes it in the admin
console. Switch it on once payments are live, or Free learners would meet a lock with no way to buy.

- **Each test's access** is set in **Unlock conditions → Exam practice** (`unlock.manage`; a reason is asked for and
  kept in the Activity log as `unlock.exams`): *Open to everyone* (the default), *Follows the plans* or *Closed*.
  Stored in `platform_settings.learning_rules` as `exams: { mode: { state, reason, by, at } }` (no migration for
  this part; `src/learning-rules.js` keeps it through lesson and progress changes). A test can follow the plans only
  while a paid plan on sale includes Full exam practice.
- **Open to everyone**: every passage, signed in or not; up to 20 saved results a day (as before).
- **Follows the plans**: Free (and signed-out visitors) get the sample passages, two a test (the first two
  built-in ones, and any extra ticked "Free sample" on the Exam passages page), and the Free plan's saved results
  a day (`limits.examSaves`, 5). A plan with the feature **Full exam practice** (`exams.full`) gets every passage
  and its own limit (none on the paid plans). The marking, the working, the mistakes list, the category pass lines
  and the drills stay free.
- **Closed**: nobody can take it; the card says it isn't available.
- **Always open**: a batch's scheduled test, for its students (the start sends the passage, and the result is taken
  without a daily limit while their result for it isn't in yet); the drills; old results and certificates.
- **The server decides.** `GET /api/exams/passages` sends a passage the learner may not type as its title and
  counts only (`locked: true`); `POST /api/exams/results` answers 402 `plan_required` (feature `exams.full`) for one,
  403 `exam_closed` for a closed test, and 429 `daily_limit` at the plan's limit. `GET /api/exams/access` gives the
  page each test's access, and for tests that follow the plans how many passages are free and whether the
  learner's plan has the full set. The page marks the cards ("2 of 30 passages free · Full set: see plans"), keeps
  to the passages it may use, and says when a result was the free sample.
- **Plans**: migration **0020** adds the feature row, puts it on every paid package, and sets `limits.examSaves`
  (5 on Free, none on the paid plans). Packages has the field *Saved exam results a day*. Full exam practice
  follows the package as it is now, like lessons (`src/entitlements.js`): a plan bought before it existed gets it
  once its package includes it; an institute seat follows its package too.
- **System health** knows 0020 by its plan feature row (`src/console/migration-list.js` takes a check for updates
  that only add rows).
- **Going live**: take a restore bookmark, apply `migrations/0020_exam_access.sql` by hand (never
  `wrangler d1 migrations apply`). Nothing is locked by it. Then, when payments are live, set tests to *Follows the
  plans* in Unlock conditions. The pricing page lists Full exam practice on the paid plans from 0020 on.
- Tests: `tests/exam-access.test.mjs`.
