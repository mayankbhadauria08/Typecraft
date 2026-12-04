// /exam-practice — practice tests in the style of Indian government typing tests (docs/EXAM-MODES.md).
// The tests, passages and marking are shared/exam-rules.js; the page script is site/js/exam-practice.js.
import { icon, esc } from '../../layout.js';
import { linkCards, EXAM_PAGES, GUIDES, NOT_AFFILIATED } from './exam-seo.js';
import '../../passages/index.js';

const X = globalThis.TC_EXAMS;

export const meta = {
  needsKeyboard: true,   // phones see a note offering to send the link to a computer
  path: '/exam-practice',
  // Google shows about 60 characters of a title and 155 of a description (problem log #8)
  title: 'Typing exam practice: SSC, RRB, CPCT and more',
  ogTitle: 'Typing exam practice · TypeCraft',
  description: 'Practice for 12 government typing tests: SSC, RRB NTPC, CPCT, Delhi Police, DDA, UPSSSC and more, each marked the way its exam marks it.',
  changefreq: 'monthly',
};

const fmt = (n) => Number(n).toLocaleString('en-IN');
function card(m) {
  const passages = X.passages(m.id);
  const strokes = Math.min(...passages.map((p) => p.text.length));
  const rows = [
    ['Time', `${m.minutes} minutes` + (m.trial ? `, after a ${m.trial}-minute trial round if you like` : '')],
    ['Passage', `about ${fmt(Math.round(strokes / 50) * 50)} key depressions, ` + (m.paper ? 'printed in the exam: print it, or type from it as from a sheet' : 'on screen')],
    ['Backspace', m.backspace ? 'works, to correct mistakes' : 'turned off: mistakes stay'],
    ['Words', m.wordLimit ? 'only as many as the passage has' : m.restart ? 'at the end, start the passage again: every word counts' : 'no limit'],
    ['Goal', m.goal],
  ];
  return `<article class="card ex-card" aria-labelledby="ex-${m.id}">
    <div class="card-head"><div><h3 id="ex-${m.id}">${esc(m.name)}</h3><p class="muted ex-for">For ${esc(m.posts)}${m.page ? ` · <a href="${m.page}">Rules and FAQ</a>` : ''}</p></div></div>
    <dl class="ex-facts">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    ${m.note ? `<p class="muted ex-card-note">${icon('info')}<span>${esc(m.note)}</span></p>` : ''}
    <div class="card-foot"><span class="muted ex-count">${passages.length} passages</span><span class="ex-card-go">${m.trial ? `<button type="button" class="btn btn-ghost btn-sm" data-start="${m.id}" data-trial="1">Trial round</button>` : ''}<button type="button" class="btn btn-primary" data-start="${m.id}">${icon('play')} Start this test</button></span></div>
  </article>`;
}
const inGroup = (g) => X.ORDER.filter((id) => X.MODES[id].group === g.id);

export default `
<div class="container">
  <header class="page-head ex-head" id="exIntro">
    <span class="eyebrow">Exam practice</span>
    <h1>Practise for government typing tests</h1>
    <p class="lede">Full-length tests in the style of the typing tests Indian recruitment exams use, each marked the way its exam marks it: full and half mistakes, words taken off for mistakes, net speed, key depressions an hour. The screen behaves like the exam's: Backspace, a word limit, a trial round or a printed passage where the exam has one.</p>
    <p class="muted ex-note">These are practice tests made by TypeCraft, not the exams' own software. ${NOT_AFFILIATED} Each exam's notice has the final word on its rules, so check yours.</p>
  </header>

  <section class="ex-batch" id="exBatch" hidden aria-live="polite" aria-label="Your batch's scheduled test"></section>

  <section id="exChoose" aria-label="Choose a test">
    <div class="ex-category">
      <label for="exCategory">Your category</label>
      <select id="exCategory">${X.CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>
      <p class="muted">SSC allows more mistakes for every category but unreserved, so your category sets your pass line. It stays in this browser, and TypeCraft never stores it.</p>
    </div>
    <nav class="ex-jump" aria-label="Tests by exam">${X.GROUPS.map((g) => `<a href="#exg-${g.id}">${esc(g.name)} <span class="muted">${inGroup(g).length}</span></a>`).join('')}</nav>
    ${X.GROUPS.map((g) => `<section class="ex-group" aria-labelledby="exg-${g.id}"><h2 class="ex-group-h" id="exg-${g.id}">${esc(g.name)}</h2>
    <div class="ex-cards">${inGroup(g).map((id) => card(X.MODES[id])).join('')}</div></section>`).join('')}
    <div class="ex-drills" aria-labelledby="ex-drills-h">
      <h2 id="ex-drills-h">Drills: the rules that cost marks</h2>
      <p class="muted">Three minutes each, on one rule at a time: the small slips that become half mistakes add up fast. Drills are free and never saved.</p>
      <div class="ex-drill-list">${X.passages('drill').map((d) => `<button type="button" class="ex-drill" data-start="drill" data-passage="${esc(d.id)}">
        <span class="ex-drill-name">${esc(d.title)}</span><span class="muted">${esc(d.trains.charAt(0).toUpperCase() + d.trains.slice(1))}</span></button>`).join('')}</div>
    </div>
  </section>

  <section class="ex-test" id="exTest" hidden aria-labelledby="exTestName">
    <div class="ex-bar">
      <div class="ex-bar-name"><h2 id="exTestName">Typing test</h2><p class="muted" id="exTestRules"></p></div>
      <div class="ex-bar-live" aria-live="off">
        <div class="ex-clock"><span class="stat-label">Time left</span><span class="mono" id="exClock"></span></div>
        <div class="ex-clock" id="exWordsWrap"><span class="stat-label">Words left</span><span class="mono" id="exWords"></span></div>
        <button type="button" class="btn btn-primary" id="exSubmit">Submit</button>
        <button type="button" class="btn btn-ghost btn-sm" id="exLeave">Choose another test</button>
      </div>
    </div>
    <div class="ex-panes">
      <div class="ex-pane">
        <div class="ex-pane-head"><span class="stat-label">Passage</span><span class="muted" id="exPassageTitle"></span><button type="button" class="btn btn-ghost btn-sm" id="exPrint" hidden>${icon('print')} Print it</button></div>
        <div class="ex-passage" id="exPassage" tabindex="0" aria-label="The passage to type"></div>
      </div>
      <div class="ex-pane">
        <div class="ex-pane-head"><label class="stat-label" for="exInput">Type here</label><span class="muted" id="exStartHint">The clock starts on your first key.</span></div>
        <textarea class="ex-input" id="exInput" rows="10" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-describedby="exTabNote"></textarea>
        <p class="muted ex-keys" id="exTabNote" hidden>Begin each paragraph, the first one too, on a new line with the Tab key, as in the exam. To leave the box with the keyboard, press Esc, then Tab.</p>
        <p class="muted ex-keys" id="exKeysNote" aria-live="polite"></p>
      </div>
    </div>
  </section>

  <section class="card ex-result" id="exResult" hidden tabindex="-1" aria-labelledby="exResultH">
    <div class="card-head"><div><span class="eyebrow">Result</span><h2 id="exResultH">Your result</h2></div><span class="badge" id="exBadge"></span></div>
    <div class="alert" id="exVerdict"></div>
    <div class="ex-stats" id="exStats"></div>
    <details class="ex-working-wrap" id="exWorkingWrap" open hidden><summary>How this was worked out</summary><div id="exWorking"></div></details>
    <div id="exSave" aria-live="polite"></div>
    <div id="exCert"></div>
    <details class="ex-mistakes" id="exMistakesWrap"><summary id="exMistakesSum">Mistakes</summary><div id="exMistakes"></div></details>
    <div class="actions"><button type="button" class="btn btn-primary" id="exAgain">${icon('refresh')} Take it again</button><button type="button" class="btn btn-ghost" id="exOther">Choose another test</button></div>
  </section>

  <section class="section ex-history" id="exHistory" hidden aria-labelledby="exHistoryH">
    <h2 id="exHistoryH">Your recent attempts</h2>
    <div id="exHistoryBody"></div>
  </section>
</div>

<section class="section" aria-labelledby="ex-how-h">
  <div class="container split ex-how">
    <div class="prose">
      <h2 id="ex-how-h">How the marks are worked out</h2>
      <p><b>Full mistake:</b> a word left out, a wrong or misspelt word, or an extra word. A word counts one full mistake at most.</p>
      <p><b>Half mistake:</b> the right word with wrong capitals or punctuation, two words run together without a space, a space inside a word, two words typed the wrong way round, or a paragraph not begun on a new line with the Tab key.</p>
      <p><b>Gross speed</b> is every key depression typed, divided by five, per minute. <b>Net speed</b> takes away one word a minute for each mistake. <b>Correct key depressions</b> are the letters and spaces of the words typed exactly right.</p>
      <p><b>Passing</b> follows each exam's own rule. The SSC tests need enough key depressions in the time, with mistakes as a share of the words within a limit: for CHSL 2025 that was 7% for unreserved candidates and 10% for every other category in the typing test, and 5% and 7% in the data entry tests. RRB forgives 5% of the words typed, then takes 10 words off for each mistake; DDA and Delhi Police take 10 words off for every mistake; the Supreme Court takes one word off each and allows mistakes up to 3%. CPCT needs 30 net words a minute over the full 15 minutes. Every result shows how it was worked out.</p>
      <p>Your typing is lined up with the passage first, so one skipped word does not make every word after it wrong. What is left of the passage when time runs out does not count against you.</p>
    </div>
    <div class="card">
      <h3>Certificates you can check</h3>
      <p>Meet a test's goal with a free account and you can get a certificate with a code. Anyone you give the code to can check it on the <a href="/verify">verify page</a>: it shows your name, the result and the date.</p>
      <p class="muted">The tests are taken online without supervision, and the certificate says so.</p>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="ex-more-h">
  <div class="container">
    <h2 id="ex-more-h" class="section-title">Rules for each exam, and guides</h2>
    ${linkCards(EXAM_PAGES)}
    <div style="margin-top:16px">${linkCards(GUIDES)}</div>
  </div>
</section>
`;
