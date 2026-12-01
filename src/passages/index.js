// The built-in exam practice passages (docs/EXAM-MODES.md §9), for the Worker only: src/ is not uploaded as a
// public file (.assetsignore), so a passage reaches a browser only through GET /api/exams/passages, which in a
// later step sends Premium passages only to the plans that include them. The page and the Worker mark a test
// against the same text, so their results agree.
//
// Sets, by MODES[mode].set (shared/exam-rules.js):
//   ssc    ten.js       about 1,800 key depressions (the 10-minute typing tests)
//   dest   ten-long.js  about 2,250 key depressions (the data entry tests)
//   cpct   pairs        a 10-minute passage, then a data entry one: about 4,000 key depressions, for 15 fast minutes
//   drill  drills.js    the drills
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

const SETS = { ssc: ten, dest: tenLong, cpct: pairs, drill: drills };

/** The size a passage added in the console or by an institute must have to fit a test: [least, most] key depressions. */
export const FITS = { 'ssc-typing': [1750, 2000], 'ssc-dest': [2100, 2500], cpct: [3800, 4800] };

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
