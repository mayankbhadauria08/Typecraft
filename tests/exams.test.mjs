// Exam practice and verifiable certificates (docs/EXAM-MODES.md).
//   node --test tests/exams.test.mjs
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { makeEnv, startServer } from './server.mjs';
import { kit, OWNER } from './console-kit.mjs';
import { countsOf } from '../src/passages/index.js';
import '../shared/exam-rules.js';

const X = globalThis.TC_EXAMS;
let S, K, asha, ravi;
before(async () => {
  const env = makeEnv({ OWNER_EMAILS: OWNER, SITE_URL: 'https://typecraft.test' });
  S = { env, srv: await startServer(env, 8785) };
  S.base = `http://localhost:${S.srv.port}`;
  K = kit(S, { ipPrefix: '10.72.0.' });
  asha = await K.account({ email: 'asha.exam@example.com', name: 'Asha Verma' });
  ravi = await K.account({ email: 'ravi.exam@example.com', name: 'Ravi Kumar' });
});
after(() => { S.srv.server.close(); });

const text = (mode, id) => X.passage(mode, id).text;
const W = (mode, id) => X.words(text(mode, id));
let n = 0;
const newId = () => `ex-test-${String(++n).padStart(6, '0')}`;
/** What the page sends: the typed text, its path from the browser's full alignment, the time. */
function attempt(mode, passageId, typed, seconds, extra = {}) {
  const r = X.score(mode, passageId, typed, seconds, { optimal: true });
  return { id: newId(), mode, passageId, typed, seconds, path: r.path, today: new Date().toISOString().slice(0, 10), ...extra };
}
const save = (c, body) => c('POST', '/api/exams/results', body);

/* ---------------- the shared rules ---------------- */
test('marking: full and half mistakes, lined up with the passage; the rest of the passage is free', () => {
  const w = W('ssc-typing', 's1');
  let r = X.score('ssc-typing', 's1', text('ssc-typing', 's1'), 540);
  assert.equal(r.full, 0); assert.equal(r.half, 0); assert.equal(r.strokes, text('ssc-typing', 's1').length); assert.equal(r.passed, true);
  assert.equal(r.correctStrokes, r.strokes, 'every key depression right (the last word has no space after it)');
  // 20 words, then: one left out, one with capitals, one misspelt, one extra, two run together, one punctuation
  const t = w.slice(0, 40);
  t.splice(3, 1);                       // left out: full
  t[6] = t[6].toUpperCase();            // capitals: half
  t[10] = t[10] + 'z';                  // misspelt: full
  t.splice(14, 0, 'and');               // extra: full
  t[20] = t[20] + t[21]; t.splice(21, 1); // run together: half
  t[25] = t[25] + ';';                  // punctuation: half
  r = X.score('ssc-typing', 's1', t.join(' '), 60);
  assert.equal(r.full, 3); assert.equal(r.half, 3); assert.equal(r.mistakes, 4.5);
  assert.equal(r.words, 40, 'lined up to the 40th passage word: nothing after it counts');
  assert.deepEqual(r.list.map((x) => x.kind), ['missing', 'case', 'wrong', 'extra', 'space', 'punct']);
  assert.equal(r.mistakesPct, 11.25);
  // a word typed with a space inside it
  const s = w.slice(0, 6); s[2] = 'li brary';
  r = X.score('ssc-typing', 's1', s.join(' '), 20);
  assert.equal(r.full, 0); assert.equal(r.half, 1); assert.equal(r.list[0].kind, 'space');
  // speeds: gross from every key depression, net minus mistakes a minute
  r = X.score('cpct', 'c1', w.slice(0, 100).join(' ') + ' wrong words here', 120);
  assert.equal(r.grossWpm, Math.round((r.strokes / 5 / 2) * 10) / 10);
  assert.equal(r.netWpm, Math.round((r.grossWpm - r.mistakes / 2) * 10) / 10);
});

test('marking: goals, verdicts and refused input', () => {
  const dest = text('ssc-dest', 'd2');
  let r = X.score('ssc-dest', 'd2', dest, 900);
  assert.equal(r.passed, true); assert.ok(r.correctStrokes >= 2000);
  r = X.score('ssc-dest', 'd2', X.words(dest).slice(0, 200).join(' '), 900);
  assert.equal(r.passed, false); assert.match(X.verdict(r).text, /correct key depressions of the 2,000 needed/);
  // SSC typing: enough typed but too many mistakes
  const many = X.words(text('ssc-typing', 's2')).map((x, i) => (i % 12 === 0 ? x + 'q' : x)).join(' ');
  r = X.score('ssc-typing', 's2', many, 590);
  assert.ok(r.strokes >= 1750 && r.mistakesPct > 7); assert.equal(r.passed, false);
  assert.match(X.verdict(r).text, /mistakes were 8\.\d\d% of the words\. The limit for UR candidates is 7%/);
  // CPCT: fast but stopped early does not pass
  r = X.score('cpct', 'c2', X.words(text('cpct', 'c2')).slice(0, 150).join(' '), 180);
  assert.ok(r.netWpm >= 30); assert.equal(r.passed, false); assert.match(X.verdict(r).text, /stopped early/);
  r = X.score('cpct', 'c2', X.words(text('cpct', 'c2')).slice(0, 600).join(' '), 900);
  assert.equal(r.passed, true);
  // refused
  assert.equal(X.score('nope', 's1', 'a', 10).field, 'mode');
  assert.equal(X.score('ssc-typing', 'd1', 'a', 10).field, 'passageId');
  assert.equal(X.score('ssc-typing', 's1', 'The ₹', 10).field, 'typed');
  assert.equal(X.score('ssc-typing', 's1', 'The', 700).field, 'seconds');
  assert.equal(X.score('ssc-typing', 's1', 'x'.repeat(30001), 60).field, 'typed');
  assert.equal(X.score('ssc-typing', 's1', 'The', 10, { category: 'general' }).field, 'category');
});

test('pass lines by category: SSC allows more mistakes for every category but unreserved', () => {
  // about one word in 13 misspelt: 7 to 8% mistakes
  const typed = X.words(text('ssc-typing', 's1')).map((x, i) => (i % 13 === 0 ? x + 'q' : x)).join(' ');
  const ur = X.score('ssc-typing', 's1', typed, 590, { category: 'ur' });
  assert.ok(ur.mistakesPct > 7 && ur.mistakesPct <= 10, String(ur.mistakesPct));
  assert.equal(ur.passed, false); assert.equal(ur.passedGeneral, false);
  for (const c of ['obc', 'ews', 'sc', 'st', 'pwbd', 'esm']) {
    const r = X.score('ssc-typing', 's1', typed, 590, { category: c });
    assert.equal(r.passed, true, c); assert.equal(r.passedGeneral, false, c);
    assert.equal(r.exam.limitPct, 10); assert.equal(r.exam.generalLimitPct, 7);
  }
  const obc = X.score('ssc-typing', 's1', typed, 590, { category: 'obc' });
  assert.match(X.verdict(obc).text, /the limit for OBC candidates is 10%\)\. For unreserved candidates the limit is 7%\./);
  assert.deepEqual(obc.exam.working.slice(1), [`Mistakes: ${obc.full} full + 0 half ÷ 2 = ${obc.full}`,
    `Mistakes % = ${obc.full} × 100 ÷ ${obc.words} words of the passage reached = ${obc.mistakesPct}%`, 'Limit for OBC candidates: 10% of the words (unreserved: 7%)']);
  // no category means unreserved, the general limit
  assert.equal(X.score('ssc-typing', 's1', typed, 590).passed, false);
  // data entry: enough correct key depressions, but the mistakes decide (5% unreserved, 7% others)
  const dest = X.words(text('ssc-dest', 'd1')).map((x, i) => (i % 16 === 0 ? x + 'q' : x)).join(' ');
  const d = X.score('ssc-dest', 'd1', dest, 900);
  assert.ok(d.correctStrokes >= 2000 && d.mistakesPct > 5 && d.mistakesPct <= 7, `${d.correctStrokes} ${d.mistakesPct}`);
  assert.equal(d.passed, false); assert.match(X.verdict(d).text, /Enough correct key depressions, but mistakes were/);
  assert.equal(X.score('ssc-dest', 'd1', dest, 900, { category: 'st' }).passed, true);
  // CPCT has no category limits
  assert.equal(X.usesCategory('cpct'), false); assert.equal(X.usesCategory('ssc-typing'), true);
  const c = X.words(text('cpct', 'c1')).slice(0, 600).join(' ');
  assert.equal(X.score('cpct', 'c1', c, 900, { category: 'sc' }).passed, X.score('cpct', 'c1', c, 900).passed);
});

test("every rule kind, with the exams' own worked examples", () => {
  const judge = (rule, minutes, n, category) => {
    X.MODES.__t = { id: '__t', name: 'Test', minutes, rule };
    try { return X.judge('__t', { correctStrokes: 0, half: 0, seconds: minutes * 60, ...n }, category); } finally { delete X.MODES.__t; }
  };
  // RRB NTPC (CBTST notice): 400 words with 10 mistakes left after the 5% forgiven: (400 - 10 x 10) / 10 = 30 wpm
  let j = judge({ kind: 'forgiven', wpm: 30, forgivePct: 5, perMistake: 10 }, 10, { strokes: 2000, full: 30, words: 400 });
  assert.equal(j.speed, 30); assert.equal(j.passed, true);
  assert.deepEqual(j.working, ['Words: 2,000 key depressions ÷ 5 = 400 whole words', 'Mistakes: 30 full + 0 half ÷ 2 = 30', 'Forgiven: 5% of 400 words = 20 mistakes',
    'Mistakes counted: 30 − 20 = 10', 'Speed: (400 − 10 × 10) ÷ 10 minutes = 30 wpm (30 needed)']);
  j = judge({ kind: 'forgiven', wpm: 30, forgivePct: 5, perMistake: 10 }, 10, { strokes: 1700, full: 6, half: 4, words: 340 });
  assert.equal(j.speed, 34); assert.match(j.working[3], /\(none\)/, 'fewer mistakes than forgiven: none counted');
  // DDA JSA (corrected instructions): 1,850 key depressions and 5 mistakes: (370 - 50) / 10 = 32 wpm, not 35
  j = judge({ kind: 'penalty', wpm: 35, perMistake: 10 }, 10, { strokes: 1850, full: 5, words: 370 });
  assert.equal(j.speed, 32); assert.equal(j.passed, false); assert.equal(j.marks, null);
  // Delhi Police HCM (addendum): 2,000 strokes, 10 mistakes: 40 - 10 = 30 wpm, 10 marks of 25; whole words only
  const marks = [[51, 25], [46, 21], [41, 18], [36, 15], [31, 12], [30, 10]];
  j = judge({ kind: 'penalty', wpm: 30, perMistake: 10, marks }, 10, { strokes: 2000, full: 10, words: 400 });
  assert.equal(j.speed, 30); assert.equal(j.marks, 10); assert.equal(j.working[3], 'Marks: 10 out of 25');
  assert.equal(judge({ kind: 'penalty', wpm: 30, perMistake: 10, marks }, 10, { strokes: 2304, full: 6, words: 460 }).marks, 15, '(460 - 60) / 10 = 40 wpm: 15 marks');
  assert.equal(judge({ kind: 'penalty', wpm: 30, perMistake: 10, marks }, 10, { strokes: 1994, full: 10, words: 400 }).passed, false, '398 whole words: 29.8 wpm');
  // UPSSSC: 5 mistakes forgiven, then 5 words each: 825 key depressions = 165 words, 11 mistakes: (165 - 30) / 5 = 27 wpm
  j = judge({ kind: 'freeErrors', wpm: 30, free: 5, perMistake: 5 }, 5, { strokes: 825, full: 9, half: 4, words: 165 });
  assert.equal(j.speed, 27); assert.equal(j.passed, false); assert.equal(j.working[2], 'Mistakes after the first 5: 6 × 5 words = 30 words off');
  // Supreme Court JCA: 35 wpm after deducting mistakes, and mistakes up to 3%
  const sc = { kind: 'errorPctNet', wpm: 35, limits: { general: 3, others: 3 } };
  j = judge(sc, 10, { strokes: 1900, full: 8, words: 370 });
  assert.equal(j.speed, 37.2); assert.equal(j.passed, true); assert.equal(j.pct, 2.16); assert.equal(j.working[4], 'Limit: 3% of the words');
  j = judge(sc, 10, { strokes: 1900, full: 14, words: 370 });
  assert.equal(j.passed, false); assert.ok(j.speed >= 35, 'fast enough, but over 3%');
  assert.deepEqual(X.RULE_KINDS, ['errorPct', 'kdph', 'net', 'forgiven', 'penalty', 'freeErrors', 'errorPctNet', 'clean']);
});

test('two words the wrong way round are one half mistake, and a path cannot claim a swap that was not typed', () => {
  const w = X.words('We must work hard every day and keep the records in order');
  let r = X.mark(w, X.words('We must hard work every day and keep the records in order'), { optimal: true });
  assert.deepEqual([r.full, r.half], [0, 1]); assert.equal(r.list[0].kind, 'order'); assert.equal(r.path, 'MMTMMMMMMMM');
  assert.deepEqual(X.mark(w, X.words('We must hard work every day and keep the records in order'), {}).list.map((x) => x.kind), ['order'], 'the quick path finds it too');
  // the same word twice is not a swap
  r = X.mark(X.words('the the end'), X.words('the the end'), { optimal: true });
  assert.equal(r.full + r.half, 0);
  // a path that says "swapped" over two words that were simply wrong is refused
  const typed = X.words('We must play games every day and keep the records in order');
  assert.equal(X.replay(w, typed, 'MMTMMMMMMMM'), null);
  assert.equal(X.mark(w, typed, { path: 'MMTMMMMMMMM' }).full, 2);
  // in a real test: swap two words of an SSC passage
  const s1 = W('ssc-typing', 's1').slice(0, 30); [s1[10], s1[11]] = [s1[11], s1[10]];
  r = X.score('ssc-typing', 's1', s1.join(' '), 60);
  assert.equal(r.full, 0); assert.equal(r.half, 1); assert.equal(r.list[0].kind, 'order');
});

test('paragraphs: each one begun on a new line with Tab, in passages that have them', () => {
  const p = text('drill', 'dr4'), paras = p.split('\n');
  assert.equal(paras.length, 3);
  const half = (typed) => { const r = X.score('drill', 'dr4', typed, 120); return [r.full, r.half, r.list.map((x) => x.got)]; };
  assert.deepEqual(half('\t' + paras.join('\n\t')), [0, 0, []]);
  assert.deepEqual(half('\t' + paras.join('\r\n\t')), [0, 0, []], 'Windows line ends too');
  assert.deepEqual(half('    ' + paras.join('\n    ')), [0, 3, ['begun with spaces', 'begun with spaces', 'begun with spaces']]);
  assert.deepEqual(half(paras.join(' ')), [0, 3, ['not indented', 'on the same line', 'on the same line']]);
  assert.deepEqual(half(paras.join('\n\t')), [0, 1, ['not indented']], 'the first paragraph too');
  // a new line where the passage has none
  const extra = '\t' + paras[0].replace('Each letter', '\n\tEach letter') + '\n\t' + paras.slice(1).join('\n\t');
  assert.deepEqual(half(extra), [0, 1, ['(new paragraph) Each']]);
  // a paragraph's first word left out: one full mistake, and the paragraph still counts where it begins
  const skipped = '\t' + paras[0] + '\n\t' + paras[1].replace(/^When /, '') + '\n\t' + paras[2];
  assert.deepEqual(half(skipped).slice(0, 2), [1, 0]);
  // passages without paragraphs: a new line is just a space between words, as before
  const r = X.score('ssc-typing', 's1', text('ssc-typing', 's1').replace(/\. /g, '.\n'), 500);
  assert.equal(r.half, 0);
  assert.ok(X.MISTAKES.paragraph.weight === 'half' && X.MISTAKES.order.weight === 'half' && X.MISTAKES.wrong.weight === 'full');
});

test('drills: short, marked like a test, never saved and never set for a batch', async () => {
  assert.equal(X.isTest('drill'), false); assert.ok(X.passages('drill').length >= 6);
  for (const d of X.passages('drill')) {
    assert.ok(d.title && d.trains && /^[\x20-\x7e\n]*$/.test(d.text), d.id);
    assert.ok(X.words(d.text).length >= 60 && X.words(d.text).length <= 110, d.id);
  }
  const clean = X.score('drill', 'dr1', text('drill', 'dr1'), 150);
  assert.equal(clean.passed, true); assert.equal(X.verdict(clean).text, 'A clean run: no mistakes.');
  const slips = X.score('drill', 'dr1', text('drill', 'dr1').replace('ten. The', 'ten.The').replace('aloud;', 'aloud'), 150);
  assert.equal(slips.half, 2); assert.match(X.verdict(slips).text, /^1 mistake: 0 full and 2 half/);
  const r = await save(asha.learner, attempt('drill', 'dr1', text('drill', 'dr1'), 150));
  assert.equal(r.status, 400); assert.equal(r.body.error.fields.mode, 'Unknown test.');
});

test('a path from the browser is checked step by step and cannot hide a mistake', () => {
  const w = W('ssc-dest', 'd1');
  const t = w.slice(0, 120); t[5] = 'wrong'; t.splice(30, 2); t.splice(60, 0, 'extra', 'words');
  const best = X.mark(w, t, { optimal: true });
  assert.deepEqual([best.full, best.half], [5, 0]);
  // the Worker, given the browser's path, agrees
  const server = X.mark(w, t, { path: best.path });
  assert.deepEqual([server.full, server.half, server.correctStrokes], [best.full, best.half, best.correctStrokes]);
  // a path that skips the mistakes does not fit what was typed: refused, the Worker marks it itself
  assert.equal(X.replay(w, t, 'M'.repeat(t.length + 5)), null);
  assert.equal(X.replay(w, t, 'J' + best.path.slice(2)), null, 'two words "typed as one" that were not');
  const shifted = X.replay(w, t, best.path.replace('O', ''));   // fits, but lines the words up badly
  assert.ok(shifted.full > best.full, 'a worse path only costs more');
  const fallback = X.mark(w, t, { path: 'garbage' });
  assert.ok(fallback.full * 2 + fallback.half >= best.full * 2 + best.half);
  // any path that does fit costs at least the fewest mistakes
  const pairwise = X.replay(w, t, 'M'.repeat(t.length));
  assert.ok(pairwise.full * 2 + pairwise.half >= best.full * 2 + best.half);
});

/* ---------------- the passages ---------------- */
test('the passage bank: sizes for each test, plain ASCII, paragraphs, figures, two free samples, old ids unchanged', () => {
  const sizes = { 'ssc-typing': [1780, 1900], 'ssc-dest': [2180, 2350], cpct: [3950, 4300] };
  for (const [mode, [lo, hi]] of Object.entries(sizes)) {
    const list = X.passages(mode);
    assert.ok(list.length >= 30, `${mode}: ${list.length} passages`);
    assert.equal(new Set(list.map((p) => p.id)).size, list.length, `${mode}: ids unique`);
    assert.equal(new Set(list.map((p) => p.title)).size, list.length, `${mode}: titles unique`);
    assert.deepEqual(list.filter((p) => p.sample).map((p) => p.id), list.slice(0, 2).map((p) => p.id), `${mode}: the first two are the free sample`);
    for (const p of list) {
      const c = countsOf(p);
      assert.ok(c.kd >= lo && c.kd <= hi, `${mode} ${p.id}: ${c.kd} key depressions, not ${lo} to ${hi}`);
      assert.ok(/^[\x20-\x7e\n]*$/.test(p.text) && !/\n\n|^\s|\s$| {2}/.test(p.text), `${p.id}: plain text, single spaces, one new line between paragraphs`);
    }
  }
  // the new passages have paragraphs and figures; the old ones are as they were
  for (const p of X.passages('ssc-typing').concat(X.passages('ssc-dest'))) {
    const n = Number(p.id.slice(1)), c = countsOf(p);
    if ((p.id[0] === 's' && n > 4) || (p.id[0] === 'd' && n > 3)) assert.ok(c.paragraphs >= 3 && c.paragraphs <= 7, `${p.id}: ${c.paragraphs} paragraphs`);
    else assert.equal(c.paragraphs, 1, p.id);
  }
  for (const p of X.passages('ssc-dest')) assert.ok(countsOf(p).figures >= 4, `${p.id}: data entry passages carry figures`);
  assert.equal(X.passage('ssc-typing', 's2').text.slice(0, 40), 'Every year the town receives most of its');
  assert.equal(X.passage('cpct', 'c1').title, 'A town library, then simple accounts for a small shop');
  assert.equal(X.passage('cpct', 'c5').text, X.passage('ssc-typing', 's5').text + '\n' + X.passage('ssc-dest', 'd5').text);
  assert.ok(X.passage('ssc-typing', 's1').text.length === 1875, 's1 unchanged');
});

test("twelve tests: each exam's screen, a set of passages the right size, and its own page", async () => {
  const { FITS, SETS } = await import('../src/passages/index.js');
  assert.deepEqual(X.GROUPS.map((g) => g.id), ['ssc', 'central', 'delhi', 'state']);
  assert.deepEqual(X.ORDER, ['ssc-typing', 'ssc-dest', 'ssc-deo-a', 'rrb-ntpc', 'capf-hcm', 'epfo-ssa', 'sc-jca', 'delhi-police-hcm', 'dda-jsa', 'dsssb-ldc', 'cpct', 'upsssc-english']);
  const pick = (k) => X.ORDER.filter((m) => X.MODES[m][k]).map((m) => [m, X.MODES[m][k]]);
  assert.deepEqual(pick('trial'), [['ssc-dest', 5], ['rrb-ntpc', 1], ['dda-jsa', 2], ['cpct', 5]]);
  assert.deepEqual(pick('paper').map(([m]) => m), ['ssc-deo-a', 'delhi-police-hcm']);
  assert.deepEqual(pick('restart').map(([m]) => m), ['rrb-ntpc']);
  assert.deepEqual(pick('wordLimit').map(([m]) => m), ['ssc-typing', 'ssc-dest', 'ssc-deo-a'], "only SSC's software stops at the passage's words");
  assert.deepEqual(X.ORDER.filter((m) => !X.MODES[m].backspace), ['rrb-ntpc', 'cpct']);
  assert.deepEqual(X.ORDER.filter((m) => X.MODES[m].note), ['rrb-ntpc', 'capf-hcm', 'epfo-ssa', 'dsssb-ldc', 'upsssc-english'], 'where a notice is silent, the test says so');
  for (const m of X.ORDER) {
    const M = X.MODES[m], list = X.passages(m);
    assert.ok(X.RULE_KINDS.includes(M.rule.kind) && M.group && /^\/[a-z0-9-]+$/.test(M.page) && M.certificate && M.goal, m);
    assert.ok(list.length >= 30 && FITS[m], m);
    for (const p of list) assert.ok(p.text.length >= FITS[m][0] && p.text.length <= FITS[m][1], `${m} ${p.id}: ${p.text.length}`);
    assert.equal(new Set(list.map((p) => p.title)).size, list.length, `${m}: titles unique`);
    assert.deepEqual(list.filter((p) => p.sample).length, 2, `${m}: a sample of two`);
    assert.ok(X.goalText(m, 'obc').length > 20);
  }
  // DEO Part A: a data entry passage, then a 10-minute one, about 4,000; 5-minute passages: one paragraph, whole sentences
  for (const p of SETS.deoA) assert.ok(p.text.length >= 3950 && p.text.length <= 4300 && countsOf(p).paragraphs >= 2, p.id);
  assert.equal(X.passage('ssc-deo-a', 'a1').text, text('ssc-dest', 'd1') + '\n' + text('ssc-typing', 's16'));
  for (const p of SETS.upsssc) assert.ok(p.text.length >= 1000 && p.text.length <= 1300 && !/\n/.test(p.text) && /[.!?]["')]?$/.test(p.text), p.id);
  assert.ok(text('ssc-typing', 's7').replace(/\n/g, ' ').startsWith(text('upsssc-english', 'u7')));
});

test("RRB's restart: after the last word the passage starts again, and those words count", () => {
  const once = text('rrb-ntpc', 's1'), again = X.words(once).slice(0, 60).join(' ');
  const r = X.score('rrb-ntpc', 's1', once + ' ' + again, 600, { optimal: true });
  assert.deepEqual([r.full, r.half, r.finished, r.passageWords, r.typedWords], [0, 0, true, X.words(once).length, X.words(once).length + 60]);
  assert.equal(r.exam.speed, Math.floor((once.length + 1 + again.length) / 5) / 10, 'every word typed counts');
  // the Worker, given the path, agrees; without one it lines them up itself
  assert.deepEqual([X.score('rrb-ntpc', 's1', once + ' ' + again, 600, { path: r.path }).full, X.score('rrb-ntpc', 's1', once + ' ' + again, 600).full], [0, 0]);
  // a test without restart: the words after the passage are extra words
  assert.equal(X.score('dda-jsa', 's1', once + ' ' + again, 600, { optimal: true }).full, 60);
  // a slip in the second time through is a mistake like any other
  const slip = X.score('rrb-ntpc', 's1', once + ' ' + again.replace(/\S+$/, 'xyzzy'), 600, { optimal: true });
  assert.equal(slip.full, 1);
});

test("an exam with no error limit (the forces' Head Constable test): only the correct key depressions count", () => {
  const words = W('capf-hcm', 's2'), typed = words.map((w, i) => (i % 12 === 5 ? w + 'x' : w)).join(' ');
  const r = X.score('capf-hcm', 's2', typed, 600, { optimal: true });
  assert.ok(r.mistakesPct > 7, `${r.mistakesPct}% mistakes`);
  assert.equal(r.exam.passed, r.correctStrokes >= 1750);
  assert.equal(r.exam.working.at(-1), 'No error limit: mistakes count only as the key depressions they cost');
  assert.equal(X.goalText('capf-hcm', 'sc'), '1,750 correct key depressions in 10 minutes');
  assert.equal(X.usesCategory('capf-hcm'), false);
  const short = X.score('capf-hcm', 's2', words.slice(0, 200).join(' '), 600);
  assert.match(X.verdict(short).text, /^\d[\d,]* correct key depressions of the 1,750 needed\.$/);
  const clean = X.score('capf-hcm', 's2', words.join(' '), 600);
  assert.match(X.verdict(clean).text, /^You met the goal: [\d,]+ correct key depressions \([\d,]+ an hour\)\.$/);
});

test('passages come from the server: a test\'s set, with counts; the old public file is gone', async () => {
  const anyone = K.client();
  let r = await anyone('GET', '/api/exams/passages?mode=ssc-dest');
  assert.equal(r.status, 200); assert.equal(r.headers.get('cache-control'), 'no-store');
  assert.equal(r.body.passages.length, X.passages('ssc-dest').length);
  const d5 = r.body.passages.find((p) => p.id === 'd5');
  assert.equal(d5.text, X.passage('ssc-dest', 'd5').text); assert.equal(d5.kd, d5.text.length); assert.equal(d5.sample, false);
  assert.ok(r.body.passages.find((p) => p.id === 'd1').sample);
  r = await anyone('GET', '/api/exams/passages?mode=drill');
  assert.equal(r.status, 200); assert.ok(r.body.passages.every((p) => p.trains));
  assert.equal((await anyone('GET', '/api/exams/passages?mode=nope')).status, 404);
  assert.equal((await anyone('GET', '/api/exams/passages')).status, 404);
  assert.equal((await anyone('GET', '/shared/exam-passages.js')).status, 404);
  // a result is marked against the server's copy: a new passage with paragraphs, typed with Tab, is clean
  const p = X.passage('ssc-typing', 's7');
  const body = attempt('ssc-typing', 's7', '\t' + p.text.split('\n').join('\n\t'), 560);
  r = await save(asha.learner, body);
  assert.equal(r.status, 201, JSON.stringify(r.body)); assert.equal(r.body.result.full + r.body.result.half, 0); assert.equal(r.body.result.passed, true);
  await K.run('DELETE FROM exam_results WHERE id = ?1', body.id);
});

/* ---------------- saving ---------------- */
test('saving results: signed in, marked by the Worker, once per id, a daily limit', async () => {
  assert.equal((await save(K.client(), attempt('ssc-typing', 's1', 'The town', 10))).status, 401);
  const body = attempt('ssc-typing', 's1', text('ssc-typing', 's1'), 560);
  let r = await save(asha.learner, body);
  assert.equal(r.status, 201, JSON.stringify(r.body));
  assert.equal(r.body.result.passed, true); assert.equal(r.body.result.full, 0); assert.equal(r.body.verdict.passed, true);
  const row = await K.one('SELECT * FROM exam_results WHERE id = ?1', body.id);
  assert.equal(row.user_id, asha.id); assert.equal(row.strokes, text('ssc-typing', 's1').length);
  assert.ok(!Object.keys(row).some((k) => /typed|text/.test(k)), 'the typed text is never stored');
  // the same id again: kept once
  r = await save(asha.learner, body);
  assert.equal(r.status, 200); assert.equal(r.body.duplicate, true);
  // the same id from someone else
  assert.equal((await save(ravi.learner, body)).status, 409);
  // a wrong path: the Worker marks it itself, and the mistakes still count
  const w = W('ssc-typing', 's3'); const t = w.slice(0, 80); t[10] = 'zzz'; t.splice(40, 1);
  r = await save(asha.learner, { ...attempt('ssc-typing', 's3', t.join(' '), 150), path: 'M'.repeat(80) });
  assert.equal(r.status, 201); assert.equal(r.body.result.full, 2);
  // impossible speeds
  r = await save(asha.learner, attempt('ssc-typing', 's2', text('ssc-typing', 's2'), 30));
  assert.equal(r.status, 400); assert.equal(r.body.error.code, 'implausible');
  r = await save(asha.learner, attempt('ssc-typing', 's2', 'The', 900));
  assert.equal(r.status, 400); assert.ok(r.body.error.fields.seconds);
  r = await save(asha.learner, { ...attempt('ssc-typing', 's2', 'The', 10), id: 'bad id' });
  assert.equal(r.status, 400);
  // the daily limit
  const today = new Date().toISOString().slice(0, 10);
  for (let i = 0; i < 20; i++) {
    await K.run(`INSERT INTO exam_results (id, user_id, mode, passage_id, seconds, strokes, correct_strokes, words, full_mistakes, half_mistakes, gross_wpm, net_wpm, kdph, mistakes_pct, passed, day, created_at)
                 VALUES (?1, ?2, 'cpct', 'c1', 900, 100, 100, 20, 0, 0, 10, 10, 400, 0, 0, ?3, ?4)`, `ex-fill-${String(i).padStart(4, '0')}`, ravi.id, today, new Date().toISOString());
  }
  r = await save(ravi.learner, attempt('cpct', 'c1', 'The town library', 20));
  assert.equal(r.status, 429); assert.equal(r.body.error.code, 'daily_limit');
  await K.run('DELETE FROM exam_results WHERE user_id = ?1', ravi.id);
});

test('your attempts: newest first, best per test, certificate codes', async () => {
  const r = await asha.learner('GET', '/api/exams/results');
  assert.equal(r.status, 200);
  assert.equal(r.body.results.length, 2);
  assert.equal(r.body.results[0].mode, 'ssc-typing'); assert.equal(r.body.best['ssc-typing'].attempts, 2); assert.equal(r.body.best['ssc-typing'].passed, 1);
  assert.equal((await ravi.learner('GET', '/api/exams/results')).body.results.length, 0, 'only your own');
});

/* ---------------- certificates ---------------- */
test('certificates: a code for a passed test, codes for course certificates, sharing, checking', async () => {
  const mine = (await asha.learner('GET', '/api/exams/results')).body.results;
  const passed = mine.find((x) => x.passed), failed = mine.find((x) => !x.passed);
  assert.equal((await asha.learner('POST', `/api/exams/results/${failed.id}/certificate`, {})).status, 409);
  assert.equal((await ravi.learner('POST', `/api/exams/results/${passed.id}/certificate`, {})).status, 404, "not someone else's");
  let r = await asha.learner('POST', `/api/exams/results/${passed.id}/certificate`, {});
  assert.equal(r.status, 200); assert.match(r.body.code, /^[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/);
  const examCode = r.body.code;
  assert.equal((await asha.learner('POST', `/api/exams/results/${passed.id}/certificate`, {})).body.code, examCode, 'the same code every time');
  // a speed certificate from the course gets its code when the list is opened
  await K.run(`INSERT INTO certificates (user_id, level, wpm, accuracy, seconds, at) VALUES (?1, 30, 33.4, 97.2, 120, ?2)`, asha.id, new Date().toISOString());
  r = await asha.learner('GET', '/api/me/certificates');
  assert.equal(r.status, 200); assert.equal(r.body.ready, true);
  const level = r.body.certificates.find((c) => c.kind === 'level'), exam = r.body.certificates.find((c) => c.kind === 'exam');
  assert.equal(level.wpm, 33); assert.equal(level.test, 'a 2-minute timed test in the TypeCraft course (the 30 wpm certificate)'); assert.ok(level.code);
  assert.equal(exam.code, examCode); assert.equal(exam.test, '10-minute typing test with a set passage'); assert.ok(!/SSC|CPCT/.test(JSON.stringify(exam)), 'no exam body named');
  assert.equal((await asha.learner('GET', '/api/me/certificates')).body.certificates.find((c) => c.kind === 'level').code, level.code, 'made once');
  // anyone can check a code, typed any way
  const anyone = K.client();
  r = await anyone('GET', `/api/certificates/${examCode.toLowerCase().replace(/-/g, '')}`);
  assert.equal(r.status, 200, JSON.stringify(r.body));
  assert.equal(r.body.certificate.holder, 'Asha Verma'); assert.equal(r.body.certificate.kind, 'exam'); assert.equal(r.body.certificate.code, examCode);
  assert.ok(!/asha\.exam@|user_id|userId/.test(r.text), 'no email or account id');
  assert.equal(r.headers.get('x-robots-tag'), 'noindex');
  r = await anyone('GET', `/api/certificates/${level.code}`);
  assert.equal(r.body.certificate.title, '33 words a minute');
  assert.equal((await anyone('GET', '/api/certificates/AAAA-BBBB-CCCC')).status, 404);
  assert.equal((await anyone('GET', '/api/certificates/not-a-code-at')).status, 404);
  // the holder stops sharing it, then shares it again
  assert.equal((await ravi.learner('PUT', `/api/me/certificates/${examCode}`, { shared: false })).status, 404, "not someone else's");
  r = await asha.learner('PUT', `/api/me/certificates/${examCode}`, { shared: false });
  assert.equal(r.status, 200); assert.equal(r.body.shared, false);
  r = await anyone('GET', `/api/certificates/${examCode}`);
  assert.equal(r.status, 404); assert.match(r.body.error.message, /stopped sharing/);
  await asha.learner('PUT', `/api/me/certificates/${examCode}`, { shared: true });
  assert.equal((await anyone('GET', `/api/certificates/${examCode}`)).status, 200);
  // a disabled account's certificates can't be checked
  await K.run("UPDATE users SET account_status = 'disabled' WHERE id = ?1", asha.id);
  assert.equal((await anyone('GET', `/api/certificates/${examCode}`)).status, 404);
  await K.run("UPDATE users SET account_status = 'active' WHERE id = ?1", asha.id);
});

test('a category sets the learner\'s own pass line; the general pass is kept apart, and the category is never stored', async () => {
  const typed = X.words(text('ssc-typing', 's4')).map((x, i) => (i % 13 === 0 ? x + 'q' : x)).join(' ');
  assert.equal((await save(ravi.learner, attempt('ssc-typing', 's4', typed, 590, { category: 'other' }))).body.error.fields.category, 'Choose a category from the list.');
  const body = attempt('ssc-typing', 's4', typed, 590, { category: 'obc' });
  let r = await save(ravi.learner, body);
  assert.equal(r.status, 201, JSON.stringify(r.body));
  assert.equal(r.body.result.passed, true); assert.equal(r.body.result.passedGeneral, false); assert.equal(r.body.categoryIgnored, undefined);
  assert.match(r.body.verdict.text, /the limit for OBC candidates is 10%/);
  assert.equal(r.body.result.figure.label, 'Key depressions'); assert.match(r.body.result.figure.text, /^1,\d{3} key depressions$/);
  const row = await K.one('SELECT * FROM exam_results WHERE id = ?1', body.id);
  assert.equal(row.passed, 0, 'exam_results.passed is the pass at the general limit');
  assert.equal((await K.one('SELECT passed_own FROM exam_result_marks WHERE result_id = ?1', body.id)).passed_own, 1);
  const stored = JSON.stringify([row, await K.many('SELECT * FROM exam_result_marks')]);
  assert.ok(!/obc/i.test(stored), 'the category is not stored');
  // the learner's own list and certificate use their own pass
  const mine = (await ravi.learner('GET', '/api/exams/results')).body;
  const saved = mine.results.find((x) => x.id === body.id);
  assert.equal(saved.passed, true); assert.equal(saved.passedGeneral, false); assert.equal(mine.best['ssc-typing'].passed, 1);
  r = await ravi.learner('POST', `/api/exams/results/${body.id}/certificate`, {});
  assert.equal(r.status, 200);
  const check = await K.client()('GET', `/api/certificates/${r.body.code}`);
  assert.equal(check.status, 200); assert.ok(!/obc|categor/i.test(check.text), 'a certificate never shows a category');
  // in the data export
  assert.equal((await ravi.learner('GET', '/api/user/export')).body.exam_result_marks.length, 1);
  await K.run('DELETE FROM certificate_codes WHERE user_id = ?1', ravi.id);
  await K.run('DELETE FROM exam_results WHERE user_id = ?1', ravi.id);
  assert.equal((await K.one('SELECT COUNT(*) AS n FROM exam_result_marks WHERE result_id = ?1', body.id)).n, 0, 'removed with the result');
});

test('before migration 0018: results are marked at the general limit, and the page is told the category was not used', async () => {
  const env = makeEnv({ OWNER_EMAILS: OWNER, SITE_URL: 'https://typecraft.test' });
  const S2 = { env, srv: await startServer(env, 8787) }; S2.base = `http://localhost:${S2.srv.port}`;
  await env.DB.prepare('DROP TABLE exam_result_marks').run();
  const K2 = kit(S2, { ipPrefix: '10.72.2.' });
  const who = await K2.account({ email: 'no.marks@example.com', name: 'No Marks' });
  const typed = X.words(text('ssc-typing', 's3')).map((x, i) => (i % 13 === 0 ? x + 'q' : x)).join(' ');
  const body = attempt('ssc-typing', 's3', typed, 590, { category: 'sc' });
  let r = await who.learner('POST', '/api/exams/results', body);
  assert.equal(r.status, 201, JSON.stringify(r.body));
  assert.equal(r.body.result.passed, false); assert.equal(r.body.categoryIgnored, true);
  assert.match(r.body.verdict.text, /The limit for UR candidates is 7%/);
  r = await who.learner('GET', '/api/exams/results');
  assert.equal(r.status, 200); assert.equal(r.body.results[0].passed, false);
  assert.equal((await who.learner('POST', `/api/exams/results/${body.id}/certificate`, {})).status, 409);
  const ok = await who.learner('POST', '/api/exams/results', attempt('ssc-typing', 's1', text('ssc-typing', 's1'), 560));
  const code = (await who.learner('POST', `/api/exams/results/${ok.body.result.id}/certificate`, {})).body.code;
  assert.equal((await K2.client()('GET', `/api/certificates/${code}`)).status, 200);
  assert.equal((await who.learner('GET', '/api/user/export')).status, 200);
  S2.srv.server.close();
});

test('checking is rate limited per address', async () => {
  const c = K.client();
  let last = null;
  for (let i = 0; i < 61; i++) last = await c('GET', '/api/certificates/AAAA-BBBB-CCCC');
  assert.equal(last.status, 429);
});

test('resetting progress removes course certificate codes; exam results and their codes stay', async () => {
  const before = await K.many('SELECT kind FROM certificate_codes WHERE user_id = ?1 ORDER BY kind', asha.id);
  assert.deepEqual(before.map((r) => r.kind), ['exam', 'level']);
  const r = await asha.learner('POST', '/api/user/reset', { confirm: 'RESET' });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  const left = await K.many('SELECT kind FROM certificate_codes WHERE user_id = ?1', asha.id);
  assert.deepEqual(left.map((x) => x.kind), ['exam']);
  assert.ok((await K.one('SELECT COUNT(*) AS n FROM exam_results WHERE user_id = ?1', asha.id)).n >= 2);
  const exp = await asha.learner('GET', '/api/user/export');
  assert.ok(Array.isArray(exp.body.exam_results) && exp.body.exam_results.length >= 2, 'in the data export');
  assert.ok(exp.body.certificate_codes.length === 1);
});

test('before migration 0008: tests still mark in the browser, saving and checking say they are not switched on', async () => {
  const env = makeEnv({ OWNER_EMAILS: OWNER, SITE_URL: 'https://typecraft.test' });
  const S2 = { env, srv: await startServer(env, 8786) }; S2.base = `http://localhost:${S2.srv.port}`;
  await env.DB.prepare('DROP TABLE exam_result_marks').run();
  await env.DB.prepare('DROP TABLE certificate_codes').run(); await env.DB.prepare('DROP TABLE exam_results').run();
  const K2 = kit(S2, { ipPrefix: '10.72.1.' });
  const who = await K2.account({ email: 'old.db@example.com', name: 'Old Database' });
  await K2.run(`INSERT INTO certificates (user_id, level, wpm, accuracy, seconds, at) VALUES (?1, 20, 24, 96, 60, ?2)`, who.id, new Date().toISOString());
  let r = await who.learner('POST', '/api/exams/results', attempt('ssc-typing', 's1', 'The town library', 20));
  assert.equal(r.status, 503); assert.equal(r.body.error.code, 'exams_not_ready');
  r = await who.learner('GET', '/api/me/certificates');
  assert.equal(r.status, 200); assert.equal(r.body.ready, false); assert.equal(r.body.certificates[0].code, null);
  r = await K2.client()('GET', '/api/certificates/AAAA-BBBB-CCCC');
  assert.equal(r.status, 503);
  assert.equal((await who.learner('POST', '/api/user/reset', { confirm: 'RESET' })).status, 200, 'reset still works');
  assert.equal((await who.learner('GET', '/api/user/export')).status, 200, 'export still works');
  S2.srv.server.close();
});

/* ---------------- pages ---------------- */
test('pages: exam practice, verify (not indexed), your certificates', async () => {
  const anyone = K.client();
  let r = await anyone('GET', '/exam-practice');
  assert.equal(r.status, 200);
  for (const m of X.ORDER) assert.ok(r.text.includes(`data-start="${m}"`), m);
  for (const s of ['/shared/exam-rules.js', '/site/js/exam-practice.js', '/js/rewards-ui.js']) assert.ok(r.text.includes(`src="${s}`), s);
  assert.ok(!r.text.includes('exam-passages'), 'the passages are not a public file any more');
  assert.match(r.text, /not the exams' own software/);
  // the category for the pass line, every one of them, and the working under a result
  for (const c of X.CATEGORIES) assert.ok(r.text.includes(`<option value="${c.id}">`), c.id);
  assert.match(r.text, /TypeCraft never stores it/); assert.ok(r.text.includes('id="exWorking"'));
  for (const d of X.passages('drill')) assert.ok(r.text.includes(`data-start="drill" data-passage="${d.id}"`), d.id);
  assert.ok(r.text.includes('id="exTabNote"'));
  r = await anyone('GET', '/verify');
  assert.equal(r.status, 200); assert.match(r.text, /<meta name="robots" content="noindex/);
  r = await anyone('GET', '/verify/ABCD-EFGH-JKLM');
  assert.equal(r.status, 200); assert.match(r.text, /noindex/); assert.ok(r.text.includes('id="verifyForm"'));
  const map = await anyone('GET', '/sitemap.xml');
  assert.match(map.text, /\/exam-practice</); assert.ok(!/\/verify/.test(map.text));
  r = await anyone('GET', '/account/certificates');
  assert.equal(r.status, 302);
  r = await asha.learner('GET', '/account/certificates');
  assert.equal(r.status, 200); assert.ok(r.text.includes('id="cert-list"'));
  assert.ok(r.text.includes('href="/account/certificates"'), 'in the account menu');
  assert.ok((await anyone('GET', '/')).text.includes('href="/exam-practice"'), 'in the site menu');
});
