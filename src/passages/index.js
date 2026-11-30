// The built-in exam practice passages (docs/EXAM-MODES.md §9), for the Worker only: src/ is not uploaded as a
// public file (.assetsignore), so a passage reaches a browser only through GET /api/exams/passages, which in a
// later step sends Premium passages only to the plans that include them. The page and the Worker mark a test
// against the same text, so their results agree.
//
// Sets, by MODES[mode].set (shared/exam-rules.js):
//   ssc     ten.js       about 1,800 key depressions (the 10-minute typing tests: SSC, RRB, CAPF, EPFO, Supreme Court, DDA, DSSSB)
//   dest    ten-long.js  about 2,250 key depressions (the data entry tests, and Delhi Police's printed passage of 2,000 or more)
//   cpct    pairs        a 10-minute passage, then a data entry one: about 4,000 key depressions, for 15 fast minutes
//   deoA    pairs        a data entry passage, then a 10-minute one: about 4,100 key depressions (SSC DEO Part A)
//   upsssc  ten.js, cut  the opening of each 10-minute passage, ending on a sentence: about 1,100 (5-minute tests)
//   drill   drills.js    the drills
import '../../shared/exam-rules.js';
import ten from './ten.js';
import tenLong from './ten-long.js';
import drills from './drills.js';

const X = globalThis.TC_EXAMS;
const byId = new Map([...ten, ...tenLong].map((p) => [p.id, p]));

/* CPCT-style passages: two in a row. c1 to c4 were the first four pairs and keep their passages (saved results and
   scheduled tests name them); from c5 on, each pairs the 10-minute passage and the data entry passage of its number. */
const PAIRS = [['c1', 's1', 'd2'], ['c2', 's2', 'd3'], ['c3', 's3', 'd1'], ['c4', 's4', 'd2']];
for (let k = 5; byId.has('s' + k) && byId.has('d' + k); k++) PAIRS.push(['c' + k, 's' + k, 'd' + k]);
const pairs = PAIRS.map(([id, a, b], i) => {
  const A = byId.get(a), B = byId.get(b);
  return { id, title: `${A.title}, then ${B.title.charAt(0).toLowerCase()}${B.title.slice(1)}`, text: `${A.text}\n${B.text}`, sample: i < 2 };
});

/* SSC DEO Part A: 15,000 key depressions an hour is 3,750 correct ones in 15 minutes, so each passage is a data entry
   passage and then a 10-minute one, paired across the bank (not as CPCT pairs them). */
const deoA = tenLong.map((B, i) => {
  const A = ten[(i + 15) % ten.length];
  return { id: 'a' + (i + 1), title: `${B.title}, then ${A.title.charAt(0).toLowerCase()}${A.title.slice(1)}`, text: `${B.text}\n${A.text}`, sample: i < 2 };
});

/* 5-minute tests (UPSSSC): the opening of each 10-minute passage, in one paragraph, ending on the last sentence that
   keeps it within 1,000 to 1,300 key depressions: 30 words a minute is 750 in 5 minutes. */
const SENTENCE = /[^.!?]+[.!?]+["')]?(\s+|$)/g;
export function opening(text, least = 1000, most = 1300) {
  const flat = text.replace(/\s*\n\s*/g, ' ');
  let out = '';
  for (const m of flat.matchAll(SENTENCE)) {
    const next = (out + m[0]).trimEnd();
    if (next.length > most) break;
    out += m[0];
  }
  out = out.trimEnd();
  return out.length >= least ? out : flat.slice(0, flat.lastIndexOf(' ', most)).trimEnd();
}
const upsssc = ten.map((p, i) => ({ id: 'u' + (i + 1), title: p.title, text: opening(p.text), sample: i < 2 }));

const SETS = { ssc: ten, dest: tenLong, cpct: pairs, deoA, upsssc, drill: drills };

/** The size a passage added in the console or by an institute must have to fit a test: [least, most] key depressions. */
export const FITS = {
  'ssc-typing': [1750, 2000], 'ssc-dest': [2100, 2500], 'ssc-deo-a': [3800, 4400],
  'rrb-ntpc': [1500, 2500], 'capf-hcm': [1750, 2500], 'epfo-ssa': [1750, 2500], 'sc-jca': [1750, 2500],
  'delhi-police-hcm': [2000, 2600], 'dda-jsa': [1750, 2500], 'dsssb-ldc': [1750, 2500],
  cpct: [3800, 4800], 'upsssc-english': [900, 1500],
};

/** The built-in passages of a test (or of the drills), in order. */
export function builtIn(mode) {
  const M = X.MODES[mode];
  return (M && SETS[M.set]) || [];
}

/** A passage's counts: key depressions, words, figures, paragraphs. */
export function countsOf(p) {
  return { kd: p.text.length, words: X.words(p.text).length, figures: (p.text.match(/\d[\d,./-]*/g) || []).length, paragraphs: p.text.split('\n').length };
}

X.usePassages(builtIn);
export { SETS };
