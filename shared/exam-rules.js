/* Exam practice (docs/EXAM-MODES.md): the tests, and how a test is marked. The same file marks a
   test in the browser (to show the result at once) and in the Worker (the result that is saved),
   so the two always agree. Read globalThis.TC_EXAMS. The passages are not in this file: the Worker's are
   src/passages (registered with usePassages()), and the page gets a test's passages from the API.

   The browser has time to line the words up the best possible way (align()); a Worker request has
   about 10 ms of CPU on the free plan, so the browser sends its path along with the text, and the
   Worker only checks that the path really turns the passage into what was typed and counts the
   mistakes on it (replay()). A path can't hide a mistake: every step is checked. Without a path
   (or with a wrong one) the Worker uses a quick path of its own (alignFast()).

   Mistakes (the full and half mistake method published for Indian recruitment typing tests):
   - full mistake: a passage word left out, a wrong or misspelt word, an extra word (one per word);
   - half mistake: the right word with wrong capitals or punctuation, two words typed without the
     space between them, a space typed inside a word, two words typed the wrong way round, and in
     passages with paragraphs, a paragraph not begun on a new line with the Tab key (or a new line
     where the passage has none);
   - mistakes = full + half / 2. Gross speed = key depressions / 5 / minutes; net speed = gross
     speed - mistakes / minutes; correct key depressions = letters and spaces of the words typed
     exactly right; mistakes % = mistakes / passage words reached x 100 (two decimals).
   The words are lined up with the passage first, so one skipped word does not make every word after
   it wrong. Whatever is left of the passage when time runs out is not a mistake.

   Passing (docs/EXAM-MODES.md §1): each test has its exam's own rule, one of RULE_KINDS. Some exams
   allow more mistakes for some categories of candidate (SSC: every category but unreserved), so a
   result has two answers: `passed`, at the limit for the learner's own category, and `passedGeneral`,
   at the general (unreserved) limit. The general limit is the strictest, so passedGeneral implies
   passed. What other people see (institutes) is passedGeneral; the category itself is never stored. */
(function (root) {

  /** Categories of candidate. SSC allows more mistakes for every category but unreserved. */
  const CATEGORIES = [
    { id: 'ur', name: 'Unreserved (UR)', short: 'UR' },
    { id: 'obc', name: 'OBC', short: 'OBC' },
    { id: 'ews', name: 'EWS', short: 'EWS' },
    { id: 'sc', name: 'SC', short: 'SC' },
    { id: 'st', name: 'ST', short: 'ST' },
    { id: 'pwbd', name: 'Persons with disabilities (PwBD)', short: 'PwBD' },
    { id: 'esm', name: 'Ex-servicemen (ESM)', short: 'ESM' },
  ];
  const categoryOf = (id) => CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
  const isCategory = (id) => CATEGORIES.some((c) => c.id === id);
  /** The error limit (% of words) for a category: `general` for unreserved, `others` for everyone else. */
  const limitOf = (rule, category) => (rule.limits ? rule.limits[categoryOf(category).id === 'ur' ? 'general' : 'others'] : null);

  /* How a test is passed. Every formula that turns key depressions into words counts five to a word,
     as the exams do, and whole words only (1,853 key depressions are 370 words).
     - errorPct:    typed `strokes` key depressions in the time, and mistakes % within the category's limit (SSC typing test)
     - kdph:        `correctStrokes` correct key depressions in the time, and mistakes % within the limit when the exam
                    sets one (SSC data entry; the forces' Head Constable test, which sets none)
     - net:         `wpm` net words a minute over the full time (CPCT)
     - forgiven:    `forgivePct`% of the words typed forgiven, then `perMistake` words off for each mistake left,
                    over the test's minutes (RRB NTPC)
     - penalty:     `perMistake` words off for each mistake, over the test's minutes; optional `marks` bands (DDA, Delhi Police)
     - freeErrors:  `free` mistakes forgiven, then `perMistake` words off for each one after, over the test's minutes (UPSSSC)
     - errorPctNet: `wpm` words a minute after taking one word off for each mistake, and mistakes % within `limits` (Supreme Court)
     - clean:       no mistakes at all (the drills, which are never saved) */
  const RULE_KINDS = ['errorPct', 'kdph', 'net', 'forgiven', 'penalty', 'freeErrors', 'errorPctNet', 'clean'];

  /* The tests. Besides the rule, each has the switches of its exam's screen (docs/EXAM-MODES.md §11):
     - backspace:  corrections allowed (off: no Backspace, no moving the cursor back)
     - wordLimit:  no more words than the passage has (SSC's software)
     - restart:    after the last word, type the passage again from the start; those words count too (RRB)
     - paragraphs: paragraph mistakes are marked (SSC's list)
     - trial:      minutes of a trial round before the test, not marked or saved (DEST, DDA, RRB, CPCT)
     - paper:      the passage is printed in the exam: here it can be printed, and sits apart like a sheet
     - note:       what the exam's notice doesn't say, and what this practice does instead
     Every test stops at its time, and none highlights words or scrolls the passage for you. */
  const MODES = {
    'ssc-typing': {
      id: 'ssc-typing', name: 'SSC-style typing test', short: 'SSC typing', posts: 'LDC, JSA, PA and SA posts', group: 'ssc', page: '/ssc-chsl-typing-test',
      minutes: 10, backspace: true, wordLimit: true, paragraphs: true, set: 'ssc',
      // the limits SSC set for CHSL 2025 (the result of 7 October 2026): 7% unreserved, 10% every other category
      rule: { kind: 'errorPct', strokes: 1750, limits: { general: 7, others: 10 } },
      goal: '1,750 key depressions in 10 minutes (35 wpm), with mistakes within your category\'s limit (7% unreserved, 10% others)',
      certificate: '10-minute typing test with a set passage',
    },
    'ssc-dest': {
      id: 'ssc-dest', name: 'SSC-style data entry test', short: 'SSC data entry', posts: 'the CGL DEST and DEO Part B', group: 'ssc', page: '/ssc-dest-typing-test',
      minutes: 15, backspace: true, wordLimit: true, paragraphs: true, trial: 5, set: 'dest',
      // DEO limits for CHSL 2025: 5% unreserved, 7% every other category
      rule: { kind: 'kdph', correctStrokes: 2000, limits: { general: 5, others: 7 } },
      goal: '2,000 correct key depressions in 15 minutes (8,000 an hour), with mistakes within your category\'s limit (5% unreserved, 7% others)',
      certificate: '15-minute data entry test with a set passage',
    },
    'ssc-deo-a': {
      id: 'ssc-deo-a', name: 'SSC-style DEO test, Part A', short: 'SSC DEO Part A', posts: 'DEO Grade A posts in SSC CHSL', group: 'ssc', page: '/ssc-dest-typing-test',
      minutes: 15, backspace: true, wordLimit: true, paragraphs: true, paper: true, set: 'deoA',
      rule: { kind: 'kdph', correctStrokes: 3750, limits: { general: 5, others: 7 } },
      goal: '3,750 correct key depressions in 15 minutes (15,000 an hour), with mistakes within your category\'s limit (5% unreserved, 7% others)',
      certificate: '15-minute data entry test (Part A) with a printed-style passage',
    },
    'rrb-ntpc': {
      id: 'rrb-ntpc', name: 'RRB NTPC-style typing test', short: 'RRB NTPC', posts: 'RRB NTPC clerk and typist posts', group: 'central', page: '/rrb-ntpc-typing-test',
      minutes: 10, backspace: false, wordLimit: false, restart: true, trial: 1, set: 'ssc',
      rule: { kind: 'forgiven', wpm: 30, forgivePct: 5, perMistake: 10 },
      goal: '30 words a minute after mistakes: 5% of the words you type are forgiven, then each mistake takes 10 words off',
      note: "RRB's notice says editing tools aren't allowed; practice sites read that as no Backspace, and so does this test.",
      certificate: '10-minute typing test with a set passage, marked as RRB marks it',
    },
    'capf-hcm': {
      id: 'capf-hcm', name: 'CAPF Head Constable-style typing test', short: 'CAPF HCM', posts: 'Head Constable (Ministerial) in CRPF, BSF and CISF', group: 'central', page: '/capf-hcm-typing-test',
      minutes: 10, backspace: true, wordLimit: false, set: 'ssc',
      rule: { kind: 'kdph', correctStrokes: 1750 },
      goal: '1,750 correct key depressions in 10 minutes (10,500 an hour, 35 words a minute)',
      note: 'The forces give the speed but no error limit: only the key depressions of words typed right count.',
      certificate: '10-minute typing test with a set passage',
    },
    'epfo-ssa': {
      id: 'epfo-ssa', name: 'EPFO SSA-style typing test', short: 'EPFO SSA', posts: 'EPFO Social Security Assistant', group: 'central', page: '/epfo-ssa-typing-test',
      minutes: 10, backspace: true, wordLimit: false, set: 'ssc',
      rule: { kind: 'net', wpm: 35 },
      goal: '35 net words a minute in 10 minutes',
      note: "EPFO's instructions give the speed but not how mistakes count: this practice takes them off your speed (net speed).",
      certificate: '10-minute typing test with a set passage',
    },
    'sc-jca': {
      id: 'sc-jca', name: 'Supreme Court JCA-style typing test', short: 'Supreme Court JCA', posts: 'Junior Court Assistant (and the Orissa High Court test)', group: 'central', page: '/supreme-court-jca-typing-test',
      minutes: 10, backspace: true, wordLimit: false, set: 'ssc',
      rule: { kind: 'errorPctNet', wpm: 35, limits: { general: 3, others: 3 } },
      goal: '35 words a minute after taking off one word for each mistake, with mistakes at 3% of the words or less',
      certificate: '10-minute typing test with a set passage',
    },
    'delhi-police-hcm': {
      id: 'delhi-police-hcm', name: 'Delhi Police HCM-style typing test', short: 'Delhi Police HCM', posts: 'Delhi Police Head Constable (Ministerial)', group: 'delhi', page: '/delhi-police-hcm-typing-test',
      minutes: 10, backspace: true, wordLimit: false, paper: true, set: 'dest',
      rule: { kind: 'penalty', wpm: 30, perMistake: 10, marks: [[51, 25], [46, 21], [41, 18], [36, 15], [31, 12], [30, 10]] },
      goal: '30 words a minute after taking off 10 words for each mistake; from 30 words a minute up, 10 to 25 marks',
      certificate: '10-minute typing test from a printed-style passage, marked as Delhi Police marks it',
    },
    'dda-jsa': {
      id: 'dda-jsa', name: 'DDA JSA-style typing test', short: 'DDA JSA', posts: 'DDA Junior Secretariat Assistant', group: 'delhi', page: '/dda-jsa-typing-test',
      minutes: 10, backspace: true, wordLimit: false, trial: 2, set: 'ssc',
      rule: { kind: 'penalty', wpm: 35, perMistake: 10 },
      goal: '35 words a minute after taking off 10 words for each mistake',
      certificate: '10-minute typing test with a set passage, marked as DDA marks it',
    },
    'dsssb-ldc': {
      id: 'dsssb-ldc', name: 'DSSSB LDC-style typing test', short: 'DSSSB LDC', posts: 'DSSSB Lower Division Clerk', group: 'delhi', page: '/dsssb-typing-test',
      minutes: 10, backspace: true, wordLimit: false, set: 'ssc',
      rule: { kind: 'net', wpm: 35 },
      goal: '35 net words a minute in 10 minutes',
      note: "DSSSB's notices we read don't say how mistakes count: this practice takes them off your speed (net speed).",
      certificate: '10-minute typing test with a set passage',
    },
    'cpct': {
      id: 'cpct', name: 'CPCT-style English typing test', short: 'CPCT English', posts: 'the MP CPCT', group: 'state', page: '/cpct-typing-test',
      minutes: 15, backspace: false, wordLimit: false, trial: 5, set: 'cpct',
      rule: { kind: 'net', wpm: 30 },
      goal: '30 net words a minute over the full 15 minutes',
      certificate: '15-minute typing test with a set passage and no corrections',
    },
    'upsssc-english': {
      id: 'upsssc-english', name: 'UPSSSC-style English typing test', short: 'UPSSSC English', posts: 'UPSSSC Junior Assistant', group: 'state', page: '/upsssc-typing-test',
      minutes: 5, backspace: true, wordLimit: false, set: 'upsssc',
      rule: { kind: 'freeErrors', wpm: 30, free: 5, perMistake: 5 },
      goal: '30 words a minute in 5 minutes: the first 5 mistakes are free, then each takes 5 words off',
      note: "This marking comes from coaching sites: UPSSSC's own typing instructions weren't found.",
      certificate: '5-minute typing test with a set passage',
    },
  };
  // short drills on the exam practice page: one rule each, never saved, not a test (docs/EXAM-MODES.md §8)
  MODES.drill = {
    id: 'drill', name: 'Exam skills drill', short: 'Drill', posts: '', minutes: 3, backspace: true, wordLimit: true, paragraphs: true, set: 'drill',
    rule: { kind: 'clean' }, goal: 'no mistakes', certificate: '',
  };
  /** How the page groups the tests. */
  const GROUPS = [
    { id: 'ssc', name: 'SSC' },
    { id: 'central', name: 'Railways and central government' },
    { id: 'delhi', name: 'Delhi' },
    { id: 'state', name: 'State tests' },
  ];
  /** The tests, in the order the page shows them (by group); only these can be saved or set for a batch. */
  const ORDER = GROUPS.flatMap((g) => Object.keys(MODES).filter((id) => MODES[id].group === g.id));
  const isTest = (mode) => ORDER.includes(mode);
  /** Does a category change the pass line of this test? */
  const usesCategory = (mode) => !!(MODES[mode] && MODES[mode].rule.limits && MODES[mode].rule.limits.general !== MODES[mode].rule.limits.others);

  /* Where passages come from: the Worker registers its built-in passages (src/passages), the page the ones it
     fetched. A passage is { id, title, text, sample?, trains? }. */
  let source = null;
  function usePassages(fn) { source = typeof fn === 'function' ? fn : null; }
  function passages(mode) { return MODES[mode] && source ? source(mode) || [] : []; }
  function passage(mode, id) { return passages(mode).find((p) => p.id === id) || null; }

  const MAX_TYPED = 30000;
  const TYPEABLE = /^[\x20-\x7e\n\r\t]*$/;
  const words = (text) => String(text || '').split(/\s+/).filter(Boolean);
  const bare = (w) => w.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
  /** 'ok' | 'case' | 'punct' | 'wrong': how a typed word compares with the passage word */
  function compare(want, got) {
    if (want === got) return 'ok';
    if (bare(want) !== bare(got)) return 'wrong';
    if (!bare(want)) return 'punct';     // both only punctuation, but different
    return want.replace(/[^A-Za-z0-9]/g, '') === got.replace(/[^A-Za-z0-9]/g, '') ? 'punct' : 'case';
  }

  /* Lines the typed words up with the passage: the cheapest way, in mistakes, to turn the start of
     the passage (all of it with endFree false) into what was typed. A band around the diagonal keeps
     it to a few milliseconds: the typing may drift up to BAND words from the passage. → path | null */
  const BAND = 40;
  const OP = { NONE: 0, MATCH: 1, OMIT: 2, EXTRA: 3, MERGE: 4, SPLIT: 5, SWAP: 6 };
  function align(want, got, endFree = true) {
    const m = want.length, n = got.length, W = 2 * BAND + 1;
    const size = (n + 2) * W;
    // costs are counted in half mistakes (integers): a full mistake is 2, a half mistake 1
    const BIG = 0x3fffffff;
    const cost = new Int32Array(size).fill(BIG), good = new Int32Array(size), op = new Uint8Array(size), how = new Uint8Array(size);
    // cell of (i passage words, j typed words) used, or -1 outside the band
    const at = (i, j) => { const k = i - j + BAND; return k < 0 || k >= W || i > m ? -1 : j * W + k; };
    // each word's letters and digits, worked out once (comparing in the loop must stay cheap)
    const alnum = (w) => w.replace(/[^A-Za-z0-9]/g, '');
    const wA = want.map(alnum), gA = got.map(alnum), wB = wA.map((x) => x.toLowerCase()), gB = gA.map((x) => x.toLowerCase());
    const wL = new Int32Array(m), gL = new Int32Array(n);
    for (let i = 0; i < m; i++) wL[i] = want[i].length;
    for (let j = 0; j < n; j++) gL[j] = got[j].length;
    cost[at(0, 0)] = 0;
    for (let j = 0; j <= n; j++) {
      const lo = j - BAND > 0 ? j - BAND : 0, hi = j + BAND < m ? j + BAND : m, row = j * W - j + BAND;
      for (let i = lo; i <= hi; i++) {
        const k = row + i, c = cost[k];
        if (c === BIG) continue;
        const g = good[k];
        let t, cc, gg;
        // (i+1, j): leave out passage word i (same row, one step right in the band)
        if (i < m && i - j + 1 + BAND < W) {
          t = k + 1; cc = c + 2;
          if (cc < cost[t] || (cc === cost[t] && g > good[t])) { cost[t] = cc; good[t] = g; op[t] = 2; how[t] = 0; }
        }
        if (j === n) continue;
        // (i, j+1): an extra typed word (next row, one step left in the band)
        if (i - j - 1 + BAND >= 0) {
          t = k + W - 1; cc = c + 2;
          if (cc < cost[t] || (cc === cost[t] && g > good[t])) { cost[t] = cc; good[t] = g; op[t] = 3; how[t] = 0; }
        }
        if (i === m) continue;
        // (i+1, j+1): passage word i typed as typed word j. 0 ok, 1 case, 2 punct, 3 wrong
        const h = want[i] === got[j] ? 0 : wB[i] !== gB[j] ? 3 : !wB[i] ? 2 : wA[i] === gA[j] ? 2 : 1;
        t = k + W; cc = c + (h === 0 ? 0 : h === 3 ? 2 : 1); gg = h === 0 ? g + wL[i] + 1 : g;
        if (cc < cost[t] || (cc === cost[t] && gg > good[t])) { cost[t] = cc; good[t] = gg; op[t] = 1; how[t] = h; }
        // two words typed the wrong way round (i+2, j+2): one half mistake, not two wrong words
        if (h !== 0 && i + 1 < m && j + 1 < n && want[i] === got[j + 1] && want[i + 1] === got[j] && want[i] !== want[i + 1]) {
          t = k + 2 * W; cc = c + 1;
          if (cc < cost[t] || (cc === cost[t] && g > good[t])) { cost[t] = cc; good[t] = g; op[t] = 6; how[t] = 0; }
        }
        // two passage words typed as one (i+2, j+1), or one word typed with a space inside (i+1, j+2)
        if (h === 3) {
          if (i + 1 < m && gL[j] === wL[i] + wL[i + 1] && i - j + 1 + BAND < W && got[j] === want[i] + want[i + 1]) {
            t = k + W + 1; cc = c + 1;
            if (cc < cost[t] || (cc === cost[t] && g > good[t])) { cost[t] = cc; good[t] = g; op[t] = 4; how[t] = 0; }
          }
          if (j + 1 < n && wL[i] === gL[j] + gL[j + 1] && i - j - 1 + BAND >= 0 && want[i] === got[j] + got[j + 1]) {
            t = k + 2 * W - 1; cc = c + 1;
            if (cc < cost[t] || (cc === cost[t] && g > good[t])) { cost[t] = cc; good[t] = g; op[t] = 5; how[t] = 0; }
          }
        }
      }
    }
    // everything typed is used; the rest of the passage is free (time ran out)
    let best = -1, bestI = 0;
    for (let i = endFree ? Math.max(0, n - BAND) : m; i <= Math.min(m, n + BAND); i++) {
      const k = at(i, n); if (k < 0 || cost[k] === BIG) continue;
      if (best < 0 || cost[k] < cost[best] || (cost[k] === cost[best] && good[k] > good[best])) { best = k; bestI = i; }
    }
    if (best < 0) return null; // drifted beyond the band: far too many mistakes to line up
    // walk back for the path: M a passage word typed (right or not), O left out, X extra, J two words
    // typed as one, S one word typed in two, T two words typed the wrong way round
    const ops = []; let i = bestI, j = n;
    while (i > 0 || j > 0) {
      const o = op[at(i, j)];
      if (o === OP.MATCH) { ops.push('M'); i--; j--; }
      else if (o === OP.OMIT) { ops.push('O'); i--; }
      else if (o === OP.EXTRA) { ops.push('X'); j--; }
      else if (o === OP.MERGE) { ops.push('J'); i -= 2; j--; }
      else if (o === OP.SPLIT) { ops.push('S'); i--; j -= 2; }
      else if (o === OP.SWAP) { ops.push('T'); i -= 2; j -= 2; }
      else return null;
    }
    return ops.reverse().join('');
  }

  /* The same result, quickly: words typed exactly right are taken as they come; at a slip, the next
     place where three words in a row agree again is found through an index of the passage, and
     only the few words in between go through align(). A run with no such place left (typing that
     has lost the passage altogether) is compared word by word. */
  const K = 50, TAIL = 80;
  const straight = (di, dj) => 'M'.repeat(Math.min(di, dj)) + 'O'.repeat(Math.max(0, di - dj)) + 'X'.repeat(Math.max(0, dj - di));
  function alignFast(want, got) {
    const m = want.length, n = got.length;
    const index = new Map();
    for (let i = 0; i + 2 < m; i++) {
      const key = want[i] + ' ' + want[i + 1] + ' ' + want[i + 2];
      const at = index.get(key); if (at) at.push(i); else index.set(key, [i]);
    }
    let i = 0, j = 0;
    const out = [];
    while (j < n) {
      if (i < m && want[i] === got[j]) { out.push('M'); i++; j++; continue; }
      // the nearest place, from here, where three words agree again
      let best = null;
      for (let dj = 0; dj <= K && j + dj + 2 < n; dj++) {
        if (best && dj >= best.d) break;
        const at = index.get(got[j + dj] + ' ' + got[j + dj + 1] + ' ' + got[j + dj + 2]);
        if (!at) continue;
        for (const pos of at) {
          if (pos < i) continue;
          if (pos - i > K) break;
          if (!best || pos - i + dj < best.d) best = { i2: pos, j2: j + dj, d: pos - i + dj };
          break;
        }
      }
      if (best) {
        out.push(align(want.slice(i, best.i2), got.slice(j, best.j2), false) || straight(best.i2 - i, best.j2 - j));
        i = best.i2; j = best.j2; continue;
      }
      // no place to meet again: the end of what was typed
      const tail = n - j <= TAIL ? align(want.slice(i, Math.min(m, i + (n - j) + BAND)), got.slice(j), true) : null;
      out.push(tail !== null ? tail : straight(Math.min(m - i, n - j), n - j));
      break;
    }
    return out.join('');
  }

  /** Counts the mistakes along a path (from align() or alignFast(), or sent by a browser), checking
      that it really turns the start of the passage into what was typed. → null when it does not. */
  function replay(want, got, path) {
    if (typeof path !== 'string' || path.length > 4 * (want.length + got.length) + 10) return null;
    const m = want.length, n = got.length, list = [];
    let i = 0, j = 0, full = 0, half = 0, good = 0;
    for (let k = 0; k < path.length; k++) {
      const o = path[k];
      if (o === 'M') {
        if (i >= m || j >= n) return null;
        const h = compare(want[i], got[j]);
        if (h === 'ok') good += want[i].length + 1;
        else { if (h === 'wrong') full++; else half++; list.push({ at: i, kind: h, want: want[i], got: got[j] }); }
        i++; j++;
      } else if (o === 'O') {
        if (i >= m) return null;
        full++; list.push({ at: i, kind: 'missing', want: want[i], got: '' }); i++;
      } else if (o === 'X') {
        if (j >= n) return null;
        full++; list.push({ at: i, kind: 'extra', want: '', got: got[j] }); j++;
      } else if (o === 'J') {
        if (i + 1 >= m || j >= n || got[j] !== want[i] + want[i + 1]) return null;
        half++; list.push({ at: i, kind: 'space', want: want[i] + ' ' + want[i + 1], got: got[j] }); i += 2; j++;
      } else if (o === 'S') {
        if (i >= m || j + 1 >= n || want[i] !== got[j] + got[j + 1]) return null;
        half++; list.push({ at: i, kind: 'space', want: want[i], got: got[j] + ' ' + got[j + 1] }); i++; j += 2;
      } else if (o === 'T') {
        if (i + 1 >= m || j + 1 >= n || want[i] !== got[j + 1] || want[i + 1] !== got[j] || want[i] === want[i + 1]) return null;
        half++; list.push({ at: i, kind: 'order', want: want[i] + ' ' + want[i + 1], got: got[j] + ' ' + got[j + 1] }); i += 2; j += 2;
      } else return null;
    }
    if (j !== n) return null;
    return { reached: i, full, half, correctStrokes: good, list, path };
  }

  /** The fewest mistakes found: the path sent (checked), the quick path, and with optimal the full
      alignment as well (browsers have the time for it; the Worker does not, and checks a path instead). */
  function mark(want, got, opts) {
    const o = opts || {};
    if (!got.length) return { reached: 0, full: 0, half: 0, correctStrokes: 0, list: [], path: '' };
    // a path from the browser is used as it stands once checked: the browser already kept the
    // cheapest of its paths, and any path that really fits costs at least the fewest mistakes
    if (o.path) { const r = replay(want, got, o.path); if (r) return r; }
    const tries = [replay(want, got, alignFast(want, got))];
    if (o.optimal) { const p = align(want, got, true); if (p !== null) tries.push(replay(want, got, p)); }
    let best = null;
    for (const t of tries) {
      if (!t) continue;
      const c = t.full * 2 + t.half;
      if (!best || c < best.c || (c === best.c && t.correctStrokes > best.t.correctStrokes)) best = { c, t };
    }
    return best.t;
  }


  /** Each kind of mistake: its name, full or half, and the rule it breaks (SSC's revised guidelines, 2022). */
  const MISTAKES = {
    missing: { name: 'Left out', weight: 'full', rule: 'A word or figure of the passage left out' },
    extra: { name: 'Extra word', weight: 'full', rule: 'A word or figure that is not in the passage, or one typed twice' },
    wrong: { name: 'Wrong word', weight: 'full', rule: 'A wrong or misspelt word or figure, or a word left half typed' },
    case: { name: 'Capitals', weight: 'half', rule: 'A capital letter for a small one, or the other way round' },
    punct: { name: 'Punctuation', weight: 'half', rule: 'A punctuation mark left out, added or changed' },
    space: { name: 'Spacing', weight: 'half', rule: 'Two words run together, or a space inside a word' },
    order: { name: 'Word order', weight: 'half', rule: 'Two words typed the wrong way round' },
    paragraph: { name: 'Paragraph', weight: 'half', rule: 'Each paragraph begins on a new line with the Tab key, and only where the passage has one' },
  };

  /* Paragraphs (SSC: each paragraph begun with the Tab key; an irregular paragraph is a half mistake), for
     passages that have them: a new line in the passage starts a paragraph. Walks the path that lined the
     words up, so the browser and the Worker find the same ones. → list entries, each a half mistake. */
  function paragraphMistakes(passageText, typed, path) {
    const want = words(passageText);
    const starts = new Set();
    let n = 0;
    for (const para of String(passageText).split(/\n+/)) { const w = words(para); if (w.length) { starts.add(n); n += w.length; } }
    // each typed word: did a new line come before it (the first word always starts one), and was that line begun with Tab?
    const lay = [];
    const re = /(\s*)(\S+)/g;
    let m;
    while ((m = re.exec(typed))) {
      const ws = m[1];
      const nl = !lay.length || /[\n\r]/.test(ws);
      const indent = ws.slice(Math.max(ws.lastIndexOf('\n'), ws.lastIndexOf('\r')) + 1);
      lay.push({ nl, tab: /^\t+$/.test(indent), spaces: indent.length > 0 });
    }
    const out = [];
    let i = 0, j = 0, pending = false;
    const check = (pi, tj) => {
      const L = lay[tj];
      if (!L) return;
      if (starts.has(pi) || pending) {
        pending = false;
        if (!L.nl) out.push({ at: pi, kind: 'paragraph', want: '(new paragraph) ' + want[pi], got: 'on the same line' });
        else if (!L.tab) out.push({ at: pi, kind: 'paragraph', want: '(Tab) ' + want[pi], got: L.spaces ? 'begun with spaces' : 'not indented' });
      } else if (L.nl && tj > 0) out.push({ at: pi, kind: 'paragraph', want: want[pi], got: '(new paragraph) ' + want[pi] });
    };
    for (const o of path || '') {
      if (o === 'M') { check(i, j); i++; j++; }
      else if (o === 'J') { check(i, j); i += 2; j++; }
      else if (o === 'S') { check(i, j); i++; j += 2; }
      else if (o === 'T') { check(i, j); i += 2; j += 2; }
      else if (o === 'O') { if (starts.has(i)) pending = true; i++; }
      else if (o === 'X') j++;
    }
    return out;
  }

  const r1 = (x) => Math.round(x * 10) / 10, r2 = (x) => Math.round(x * 100) / 100;
  const n0 = (x) => Math.round(Number(x)).toLocaleString('en-IN');                        // 1,750
  const n1 = (x) => Number(x).toLocaleString('en-IN', { maximumFractionDigits: 1 });       // 38.4, 30
  const n2 = (x) => Number(x).toLocaleString('en-IN', { maximumFractionDigits: 2 });       // 4.5, 6.25
  const minutesText = (m) => `${n2(m)} minute${m === 1 ? '' : 's'}`;

  /**
   * Whether a result passes by its test's rule, for a category, and the working that shows it.
   * n: { strokes, correctStrokes, full, half, words (passage words reached), seconds (time used), finished }.
   * → { kind, label, value, text, needed, passed, passedGeneral, mistakes, pct, limitPct, generalLimitPct,
   *     speed?, kdph?, marks?, early?, working: [lines] }
   */
  function judge(mode, n, category) {
    const M = MODES[mode], R = M.rule, minutes = M.minutes;
    const cat = categoryOf(category);
    const mistakes = n.full + n.half / 2;
    const pct = n.words ? r2((100 * mistakes) / n.words) : 0;
    const lim = limitOf(R, cat.id), gen = R.limits ? R.limits.general : null;
    const used = Math.max(Number(n.seconds) || 0, 1) / 60;
    const words = Math.floor(n.strokes / 5);
    const forCat = usesCategory(mode) ? ` for ${cat.short} candidates` : '';
    const lines = {
      mistakes: `Mistakes: ${n.full} full + ${n.half} half ÷ 2 = ${n2(mistakes)}`,
      pct: `Mistakes % = ${n2(mistakes)} × 100 ÷ ${n0(n.words)} words of the passage reached = ${n2(pct)}%`,
      limit: lim === null ? null : `Limit${forCat}: ${n2(lim)}% of the words` + (lim !== gen ? ` (unreserved: ${n2(gen)}%)` : ''),
      words: `Words: ${n0(n.strokes)} key depressions ÷ 5 = ${n0(words)} whole words`,
    };
    const base = { kind: R.kind, mistakes, pct, limitPct: lim, generalLimitPct: gen };
    if (R.kind === 'errorPct') {
      const enough = n.strokes >= R.strokes;
      return { ...base, label: 'Key depressions', value: n.strokes, text: `${n0(n.strokes)} key depressions`, needed: R.strokes,
        passed: enough && pct <= lim, passedGeneral: enough && pct <= gen,
        working: [`Key depressions typed: ${n0(n.strokes)} of the ${n0(R.strokes)} needed in ${minutes} minutes`, lines.mistakes, lines.pct, lines.limit] };
    }
    if (R.kind === 'kdph') {
      const enough = n.correctStrokes >= R.correctStrokes;
      const kdph = Math.round((n.correctStrokes * 60) / used);
      // an exam that sets no error limit (the forces' Head Constable test): the correct key depressions alone
      const within = (l) => l === null || pct <= l;
      return { ...base, label: 'Correct key depressions', value: n.correctStrokes, text: `${n0(n.correctStrokes)} correct key depressions`, needed: R.correctStrokes, kdph,
        passed: enough && within(lim), passedGeneral: enough && within(gen),
        working: [`Correct key depressions: ${n0(n.correctStrokes)} of the ${n0(R.correctStrokes)} needed in ${minutes} minutes (${n0(kdph)} an hour)`, lines.mistakes, lines.pct,
          lim === null ? 'No error limit: mistakes count only as the key depressions they cost' : lines.limit] };
    }
    if (R.kind === 'net') {
      const grossRaw = n.strokes / 5 / used;
      const net = r1(Math.max(0, grossRaw - mistakes / used));
      const whole = !!n.finished || n.seconds >= minutes * 60 - 2;
      const ok = whole && net >= R.wpm;
      return { ...base, label: 'Net speed', value: net, text: `${n1(net)} net wpm`, needed: R.wpm, speed: net, early: !whole,
        passed: ok, passedGeneral: ok,
        working: [`Gross speed: ${n0(n.strokes)} key depressions ÷ 5 ÷ ${minutesText(r2(used))} = ${n1(r1(grossRaw))} wpm`, lines.mistakes,
          `Net speed: gross speed − ${n2(mistakes)} mistakes ÷ ${minutesText(r2(used))} = ${n1(net)} wpm (${R.wpm} needed)`,
          whole ? null : `Stopped before the ${minutes} minutes were up: this test counts only over its full time`] };
    }
    if (R.kind === 'forgiven') {
      const forgiven = r2((words * R.forgivePct) / 100);
      const left = r2(Math.max(0, mistakes - forgiven));
      const speed = r1(Math.max(0, (words - left * R.perMistake) / minutes));
      const ok = speed >= R.wpm;
      return { ...base, label: 'Speed', value: speed, text: `${n1(speed)} wpm`, needed: R.wpm, speed, passed: ok, passedGeneral: ok,
        working: [lines.words, lines.mistakes, `Forgiven: ${R.forgivePct}% of ${n0(words)} words = ${n2(forgiven)} mistakes`,
          `Mistakes counted: ${n2(mistakes)} − ${n2(forgiven)} = ${n2(left)}` + (left ? '' : ' (none)'),
          `Speed: (${n0(words)} − ${n2(left)} × ${R.perMistake}) ÷ ${minutes} minutes = ${n1(speed)} wpm (${R.wpm} needed)`] };
    }
    if (R.kind === 'penalty') {
      const speed = r1(Math.max(0, (words - mistakes * R.perMistake) / minutes));
      const ok = speed >= R.wpm;
      const band = R.marks ? R.marks.find(([from]) => Math.floor(speed) >= from) : null;
      const marks = R.marks ? (ok && band ? band[1] : 0) : null;
      return { ...base, label: 'Speed', value: speed, text: `${n1(speed)} wpm`, needed: R.wpm, speed, marks, passed: ok, passedGeneral: ok,
        working: [lines.words, lines.mistakes, `Speed: (${n0(words)} − ${n2(mistakes)} × ${R.perMistake}) ÷ ${minutes} minutes = ${n1(speed)} wpm (${R.wpm} needed)`,
          R.marks ? (ok ? `Marks: ${marks} out of ${R.marks[0][1]}` : `Below ${R.wpm} wpm: not qualified`) : null] };
    }
    if (R.kind === 'freeErrors') {
      const over = r2(Math.max(0, mistakes - R.free));
      const off = r2(over * R.perMistake);
      const speed = r1(Math.max(0, (words - off) / minutes));
      const ok = speed >= R.wpm;
      return { ...base, label: 'Speed', value: speed, text: `${n1(speed)} wpm`, needed: R.wpm, speed, passed: ok, passedGeneral: ok,
        working: [lines.words, lines.mistakes,
          over ? `Mistakes after the first ${R.free}: ${n2(over)} × ${R.perMistake} words = ${n2(off)} words off` : `The first ${R.free} mistakes are forgiven: no words off`,
          `Speed: (${n0(words)} − ${n2(off)}) ÷ ${minutes} minutes = ${n1(speed)} wpm (${R.wpm} needed)`] };
    }
    if (R.kind === 'clean') {
      const ok = mistakes === 0;
      return { ...base, label: 'Mistakes', value: mistakes, text: `${n2(mistakes)} mistakes`, needed: 0, passed: ok, passedGeneral: ok,
        working: [lines.mistakes, lines.pct] };
    }
    if (R.kind === 'errorPctNet') {
      const speed = r1(Math.max(0, (words - mistakes) / minutes));
      const ok = speed >= R.wpm && pct <= lim, okGeneral = speed >= R.wpm && pct <= gen;
      return { ...base, label: 'Speed', value: speed, text: `${n1(speed)} wpm`, needed: R.wpm, speed, passed: ok, passedGeneral: okGeneral,
        working: [lines.words, lines.mistakes, `Speed after mistakes: (${n0(words)} − ${n2(mistakes)}) ÷ ${minutes} minutes = ${n1(speed)} wpm (${R.wpm} needed)`, lines.pct, lines.limit] };
    }
    throw new Error('Unknown rule: ' + R.kind);
  }

  /**
   * Marks one attempt. passage: the passage ({ id, text }) or its id; typed: the text as typed; seconds: the time
   * used; opts: { path?, optimal?, category? }.
   * → { ok: true, ..., passed (at the category's limit), passedGeneral, exam: judge(...) } or { ok: false, field, message }
   */
  function score(mode, passageOrId, typed, seconds, opts) {
    const o = opts || {};
    const M = MODES[mode];
    if (!M) return { ok: false, field: 'mode', message: 'Unknown test.' };
    const p = passageOrId && typeof passageOrId === 'object' ? passageOrId : passage(mode, passageOrId);
    if (!p || typeof p.text !== 'string') return { ok: false, field: 'passageId', message: 'Unknown passage.' };
    const passageId = p.id;
    if (typeof typed !== 'string' || typed.length > MAX_TYPED || !TYPEABLE.test(typed)) return { ok: false, field: 'typed', message: 'The typed text has characters the test does not use.' };
    const limit = M.minutes * 60;
    if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds < 1 || seconds > limit + 5) return { ok: false, field: 'seconds', message: `The time must be from 1 second to ${M.minutes} minutes.` };
    if (o.category !== undefined && o.category !== null && o.category !== '' && !isCategory(o.category)) return { ok: false, field: 'category', message: 'Choose a category from the list.' };
    const category = isCategory(o.category) ? o.category : 'ur';
    const secs = Math.min(seconds, limit);
    const once = words(p.text), got = words(typed);
    // a test with restart (RRB): after the last word the passage starts again, and those words count too
    let want = once;
    if (M.restart && once.length) while (want.length < got.length + BAND) want = want.concat(once);
    const text = typed.replace(/\r/g, '').replace(/[\n\t]/g, ' ').replace(/\s+$/, '');
    const strokes = text.length;
    let a = mark(want, got, o);
    // paragraphs: only in passages that have them, in tests that mark them
    if (M.paragraphs && /\n/.test(p.text)) {
      const paras = paragraphMistakes(p.text, typed, a.path);
      if (paras.length) a = { ...a, half: a.half + paras.length, list: a.list.concat(paras).sort((x, y) => x.at - y.at) };
    }
    const minutes = secs / 60;
    const mistakes = a.full + a.half / 2;
    const gross = strokes / 5 / minutes;
    const net = Math.max(0, gross - mistakes / minutes);
    const correct = Math.min(a.correctStrokes, strokes);
    const pct = a.reached ? (100 * mistakes) / a.reached : 0;
    const finished = a.reached >= once.length;
    const exam = judge(mode, { strokes, correctStrokes: correct, full: a.full, half: a.half, words: a.reached, seconds: secs, finished }, category);
    return {
      ok: true, mode, passageId, category, seconds: r1(secs), minutes: M.minutes, strokes, correctStrokes: correct,
      words: a.reached, passageWords: once.length, typedWords: got.length, finished,
      full: a.full, half: a.half, mistakes, mistakesPct: r2(pct),
      grossWpm: r1(gross), netWpm: r1(net), kdph: Math.round((correct * 60) / minutes),
      accuracy: strokes ? r1((100 * correct) / strokes) : 0,
      passed: exam.passed, passedGeneral: exam.passedGeneral, exam, list: a.list, path: a.path,
    };
  }

  /** The headline figure of a saved result, for lists (history, an institute's results): { label, value, text }. */
  function headline(mode, r) {
    if (!MODES[mode]) return { label: 'Net speed', value: r.netWpm, text: `${n1(r.netWpm)} net wpm` };
    const j = judge(mode, { strokes: r.strokes, correctStrokes: r.correctStrokes, full: r.full, half: r.half, words: r.words, seconds: r.seconds, finished: false }, 'ur');
    return { label: j.label, value: j.value, text: j.text };
  }

  /** A test's goal in words, with the limit for a category where the category changes it. */
  function goalText(mode, category) {
    const M = MODES[mode], R = M.rule, lim = limitOf(R, category);
    const forCat = usesCategory(mode) ? ` (the limit for ${categoryOf(category).short} candidates)` : '';
    if (R.kind === 'errorPct') return `${n0(R.strokes)} key depressions in ${M.minutes} minutes, with mistakes at ${n2(lim)}% of the words or less${forCat}`;
    if (R.kind === 'kdph') return `${n0(R.correctStrokes)} correct key depressions in ${M.minutes} minutes` + (lim === null ? '' : `, with mistakes at ${n2(lim)}% of the words or less${forCat}`);
    return M.goal;
  }

  /** What the result means, in a sentence (for the result card): { passed, text }. */
  function verdict(res) {
    const M = MODES[res.mode], R = M.rule;
    const j = res.exam || judge(res.mode, res, res.category);
    const cat = categoryOf(res.category);
    const forCat = usesCategory(res.mode) ? ` for ${cat.short} candidates` : '';
    const general = j.passed && !j.passedGeneral && j.generalLimitPct !== null ? ` For unreserved candidates the limit is ${n2(j.generalLimitPct)}%.` : '';
    const within = `with mistakes at ${n2(j.pct)}% of the words (the limit${forCat} is ${n2(j.limitPct)}%)`;
    const over = `mistakes were ${n2(j.pct)}% of the words. The limit${forCat} is ${n2(j.limitPct)}%.`;
    if (R.kind === 'errorPct') {
      if (j.passed) return { passed: true, text: `You met the goal: ${n0(res.strokes)} key depressions in ${M.minutes} minutes, ${within}.${general}` };
      if (res.strokes < R.strokes) return { passed: false, text: `Not enough typed: ${n0(res.strokes)} of the ${n0(R.strokes)} key depressions needed in ${M.minutes} minutes.` };
      return { passed: false, text: `Speed reached, but ${over}` };
    }
    if (R.kind === 'kdph') {
      if (j.passed) return { passed: true, text: `You met the goal: ${n0(res.correctStrokes)} correct key depressions (${n0(j.kdph)} an hour)` + (j.limitPct === null ? '.' : `, ${within}.${general}`) };
      if (res.correctStrokes < R.correctStrokes) return { passed: false, text: `${n0(res.correctStrokes)} correct key depressions of the ${n0(R.correctStrokes)} needed.` };
      return { passed: false, text: `Enough correct key depressions, but ${over}` };
    }
    if (R.kind === 'clean') {
      if (j.passed) return { passed: true, text: 'A clean run: no mistakes.' };
      return { passed: false, text: `${n2(j.mistakes)} mistake${j.mistakes === 1 ? '' : 's'}: ${res.full} full and ${res.half} half. The list below shows each one and the rule it breaks.` };
    }
    if (R.kind === 'net') {
      if (j.passed) return { passed: true, text: `You met the goal: ${n1(j.speed)} net words a minute over the full ${M.minutes} minutes.` };
      if (j.early && j.speed >= R.wpm) return { passed: false, text: `Fast enough, but the test was stopped early. Type for the full ${M.minutes} minutes to pass.` };
      return { passed: false, text: `Net speed ${n1(j.speed)} wpm, below the ${R.wpm} wpm needed.` };
    }
    const marks = j.marks !== null && j.marks !== undefined && j.passed ? ` That is ${j.marks} marks out of ${R.marks[0][1]}.` : '';
    if (R.kind === 'errorPctNet' && j.speed >= R.wpm && !j.passed) return { passed: false, text: `Speed reached, but ${over}` };
    if (j.passed) return { passed: true, text: `You met the goal: ${n1(j.speed)} words a minute after mistakes (${R.wpm} needed)` + (R.kind === 'errorPctNet' ? `, ${within}.` : '.') + marks };
    return { passed: false, text: `${n1(j.speed)} words a minute after mistakes, below the ${R.wpm} needed.` };
  }

  root.TC_EXAMS = { MODES, GROUPS, ORDER, isTest, usePassages, MISTAKES, paragraphMistakes, RULE_KINDS, CATEGORIES, categoryOf, isCategory, usesCategory, limitOf, passages, passage, words, compare,
    align, alignFast, replay, mark, judge, score, headline, goalText, verdict, MAX_TYPED, BAND };
})(typeof globalThis !== 'undefined' ? globalThis : window);
