// The exam pages added with the twelve practice tests (docs/EXAM-MODES.md §11) share one shape: the test at a
// glance, how it is marked, our practice test next to the real one, getting ready, questions. What a page says
// about our practice test is worked out from shared/exam-rules.js and the passages, so the two can't drift apart.
import { icon, esc } from '../../layout.js';
import { builtIn } from '../../passages/index.js';
import { factsTable, faqSection, practiceNote, related } from './exam-seo.js';

const X = globalThis.TC_EXAMS;
const fmt = (n) => Number(n).toLocaleString('en-IN');

/** Our practice test in a few lines, from its rules: [icon, trusted HTML]. */
export function practiceLines(mode) {
  const M = X.MODES[mode], list = builtIn(mode);
  const least = Math.min(...list.map((p) => p.text.length));
  const size = `about ${fmt(Math.round(least / 50) * 50)} key depressions`;
  return [
    ['check', `${M.minutes} minutes` + (M.trial ? `, after a ${M.trial}-minute trial round if you want one, as in the exam` : '') + '.'],
    ['check', M.paper ? `A passage of ${size}, set apart like a printed sheet, and you can print it to type from paper.` : `A passage of ${size} on screen.`],
    ['check', (M.backspace ? 'Backspace works.' : 'Backspace is switched off, so mistakes stay.') + (M.wordLimit ? " You can't type more words than the passage has."
      : M.restart ? ' When you reach the end, you start the passage again, and every word counts.' : '')],
    ['check', `It passes you at ${esc(M.goal)}.`],
    ['info', `On your own computer and keyboard, with ${list.length} passages written by TypeCraft. English only: TypeCraft doesn't teach Hindi typing yet.`],
  ];
}

/**
 * An exam page. s: { meta, mode, h1, lede, actions?: [[href, label]], glance: [[label, trusted HTML]], notice (trusted HTML),
 *   marking: { heading, html }, extra?: [[icon, trusted HTML]] (more lines for the practice card), ready: [[bold, trusted HTML]], faqTitle, faq }
 */
export function examPage(s) {
  const start = `/exam-practice?test=${s.mode}`;
  return `
<div class="container">
  <header class="page-head">
    <span class="eyebrow">Exam practice</span>
    <h1>${esc(s.h1)}</h1>
    <p class="lede">${s.lede}</p>
    <div class="actions"><a class="btn btn-primary" href="${start}">${icon('play')} Start the practice test</a>${(s.actions || []).map(([href, label]) => `<a class="btn btn-ghost" href="${href}">${esc(label)}</a>`).join('')}</div>
  </header>
</div>

<section class="section" style="padding-top:0" aria-labelledby="rules-h">
  <div class="container"><div style="max-width:760px">
    <h2 id="rules-h" class="section-title">The test at a glance</h2>
    ${factsTable(`${s.h1} at a glance`, s.glance)}
    <div style="margin-top:16px">${practiceNote(s.notice)}</div>
  </div></div>
</section>

<section class="section" aria-labelledby="marking-h">
  <div class="container split" style="align-items:start">
    <div class="prose">
      <h2 id="marking-h" style="margin-top:0">${esc(s.marking.heading)}</h2>
      ${s.marking.html}
    </div>
    <div class="card">
      <h3>Our practice test, next to the real one</h3>
      <ul class="ticks" style="font-size:15px">
        ${practiceLines(s.mode).concat(s.extra || []).map(([ic, html]) => `<li>${icon(ic)}<span>${html}</span></li>`).join('\n        ')}
      </ul>
      <div class="actions" style="margin-top:16px"><a class="btn btn-primary btn-sm" href="${start}">${icon('play')} Start the practice test</a></div>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="ready-h">
  <div class="container"><div class="prose">
    <h2 id="ready-h" style="margin-top:0">Getting ready</h2>
    <ul>
      ${s.ready.map(([b, html]) => `<li><b>${esc(b)}</b> ${html}</li>`).join('\n      ')}
    </ul>
  </div></div>
</section>

${faqSection(s.faq, s.faqTitle)}
${related(s.meta.path)}
`;
}

/** The working of a worked example, as an ordered list: [trusted HTML]. */
export const working = (lines) => `<ol class="ex-working">${lines.map((l) => `<li>${l}</li>`).join('')}</ol>`;
