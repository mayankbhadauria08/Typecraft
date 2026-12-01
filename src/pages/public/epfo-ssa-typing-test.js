// /epfo-ssa-typing-test — the computer typing test for Social Security Assistant in the EPFO.
// Sources (checked 30 Nov 2026): EPFO's SSA typing test instructions (2 November 2023): 10 minutes (15 for
// candidates with a scribe), 35 wpm English or 30 wpm Hindi, the Mangal font for Hindi, Backspace and corrections
// allowed at any time while the clock runs. The instructions don't say how mistakes count: our practice uses net
// speed and says so. The practice test is shared/exam-rules.js 'epfo-ssa'.
import { examPage, working } from './exam-page-kit.js';

export const meta = {
  path: '/epfo-ssa-typing-test',
  title: 'EPFO SSA typing test: rules and free practice',
  ogTitle: 'EPFO SSA typing test: rules and practice · TypeCraft',
  description: 'The EPFO Social Security Assistant typing test: 35 wpm in English or 30 in Hindi, 10 minutes on a computer, corrections allowed. Rules and a practice test.',
  crumb: 'EPFO SSA typing test',
  changefreq: 'monthly',
  priority: '0.7',
};

export const faq = [
  ['What speed does the EPFO SSA typing test need?',
    '35 words a minute in English or 30 in Hindi, on a computer.'],
  ['How long is the EPFO typing test?',
    '10 minutes. Candidates allowed a scribe get 15.'],
  ['Can I correct mistakes?',
    'Yes. Backspace works and you can correct words at any time, but the clock keeps running while you do.'],
  ['How are mistakes counted?',
    "EPFO's instructions don't say. Our practice takes them off your speed, as net speed does: one word a minute for each mistake. <a href=\"/guides/gross-and-net-typing-speed\">Gross and net speed, explained</a>."],
  ['Which Hindi font is used?',
    "Mangal. TypeCraft doesn't teach Hindi typing yet."],
  ['Is this EPFO\'s own software?',
    'No. It is a practice test made by TypeCraft in the style of the test, with passages we wrote. The notice for your recruitment has the final word.'],
];

export default examPage({
  meta, mode: 'epfo-ssa', h1: 'EPFO SSA typing test', faq, faqTitle: 'EPFO SSA typing test: questions',
  lede: "Social Security Assistants in the Employees' Provident Fund Organisation (EPFO) take a typing test on a computer: 35 words a minute in English or 30 in Hindi, in 10 minutes. You can correct mistakes as you go, but the clock doesn't stop for it.",
  actions: [['/guides/gross-and-net-typing-speed', 'Gross and net speed']],
  glance: [
    ['Time', '10 minutes; 15 for candidates allowed a scribe.'],
    ['Speed', '35 words a minute in English, 30 in Hindi.'],
    ['Corrections', 'Backspace works, and you can correct words at any time. The clock keeps running.'],
    ['Mistakes', "The instructions we read don't say how mistakes count."],
    ['Hindi', 'The Mangal font.'],
  ],
  notice: 'The notice for your recruitment on <a href="https://www.epfindia.gov.in" rel="noopener">epfindia.gov.in</a> has the final word on its rules.',
  marking: {
    heading: 'How our practice works out your speed',
    html: `<p>EPFO gives the speed, not the formula. Our practice uses net speed, the method many Indian typing tests publish:</p>
      ${working(['Gross speed = key depressions ÷ 5 ÷ minutes', 'Mistakes = full mistakes + half mistakes ÷ 2', 'Net speed = gross speed − mistakes ÷ minutes'])}
      <p>For example, 1,900 key depressions in 10 minutes is 38 words a minute gross; with 20 mistakes, that is 38 − 2 = <b>36 net</b>, a pass at 35.</p>
      <p>Because you can correct mistakes in the real test, the time you spend fixing them is the real cost. Practise catching a slip at once rather than going back later.</p>`,
  },
  ready: [
    ['Fix slips at once.', 'Going back over earlier lines eats time; a quick Backspace on the word you just typed is cheaper.'],
    ['Aim above 35.', 'Give yourself a margin of five words a minute for the nerves of the day.'],
    ['Type for the full 10 minutes.', 'Practise the full length so your speed holds to the end.'],
    ['Type without looking.', 'The <a href="/app">TypeCraft course</a> teaches every key by touch.'],
  ],
});
