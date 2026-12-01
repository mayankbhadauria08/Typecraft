// /dda-jsa-typing-test — the typing test for Junior Secretariat Assistant at the Delhi Development Authority.
// Sources (checked 30 Nov 2026): DDA's corrected instructions for the JSA typing test (2021): a 2-minute trial, then
// 10 minutes on computer; 35 wpm English or 30 wpm Hindi; each mistake costs 10 words, speed = (key depressions / 5
// - mistakes x 10) / 10, its example 1,850 key depressions and 5 mistakes = 32 wpm, a fail; Remington (GAIL) with
// the Mangal font for Hindi, Times New Roman for English; after submitting, don't press keys while the summary shows.
// The practice test is shared/exam-rules.js 'dda-jsa'.
import { examPage, working } from './exam-page-kit.js';

export const meta = {
  path: '/dda-jsa-typing-test',
  title: 'DDA JSA typing test: rules and practice',
  ogTitle: 'DDA JSA typing test: rules, marking and practice · TypeCraft',
  description: 'DDA Junior Secretariat Assistant typing test: a 2-minute trial, then 10 minutes at 35 wpm in English, 10 words off per mistake. The formula, and practice.',
  crumb: 'DDA JSA typing test',
  changefreq: 'monthly',
  priority: '0.7',
};

export const faq = [
  ['What speed does the DDA JSA typing test need?',
    '35 words a minute in English or 30 in Hindi, over 10 minutes, after mistakes are taken off.'],
  ['How are mistakes counted?',
    "Each mistake takes 10 words off. DDA's own example: 1,850 key depressions are 370 words; with 5 mistakes that is (370 − 50) ÷ 10 = 32 words a minute, a fail at 35."],
  ['Is there a trial round?',
    'Yes: 2 minutes to try the keyboard and the screen before the 10-minute test. Our practice has one too.'],
  ['Which keyboard and font are used?',
    "Remington (GAIL) with the Mangal font for Hindi; English passages are in Times New Roman. TypeCraft doesn't teach Hindi typing yet."],
  ['What should I do after submitting?',
    "DDA's instructions warn that pressing keys while the summary is on screen can cause trouble. Submit, then leave the keyboard alone."],
  ['Is this DDA\'s own software?',
    'No. It is a practice test made by TypeCraft in the style of the test, with passages we wrote. The notice on <a href="https://dda.gov.in" rel="noopener">dda.gov.in</a> has the final word.'],
];

export default examPage({
  meta, mode: 'dda-jsa', h1: 'DDA JSA typing test', faq, faqTitle: 'DDA JSA typing test: questions',
  lede: "Junior Secretariat Assistants at the Delhi Development Authority (DDA) take a typing test on a computer: a 2-minute trial, then 10 minutes at 35 words a minute in English or 30 in Hindi. Nothing is forgiven: each mistake takes 10 words off.",
  actions: [['/guides/ssc-typing-test-marking', 'Full and half mistakes']],
  glance: [
    ['Time', 'A 2-minute trial, then the 10-minute test.'],
    ['Speed', '35 words a minute in English, 30 in Hindi, after mistakes.'],
    ['Mistakes', 'Each takes 10 words off: one word a minute over the 10 minutes.'],
    ['Keyboard', 'Remington (GAIL) with the Mangal font for Hindi. English passages are in Times New Roman.'],
    ['After you submit', "Don't press keys while the summary is on screen."],
  ],
  notice: 'The notice for your recruitment on <a href="https://dda.gov.in" rel="noopener">dda.gov.in</a> has the final word on its rules.',
  marking: {
    heading: "How DDA works out your speed",
    html: `<p>DDA counts words from key depressions, five to a word, and takes 10 words off for every mistake:</p>
      ${working(['Words = key depressions ÷ 5', 'Mistakes = full mistakes + half mistakes ÷ 2', 'Speed = (words − mistakes × 10) ÷ 10 minutes'])}
      <p>DDA's own example: 1,850 key depressions are 370 words. With 5 mistakes, (370 − 50) ÷ 10 = <b>32 words a minute</b>: a fail, though the typing itself was 37.</p>
      <p>So at 37 words a minute you can afford two mistakes; to allow for ten, you need 45. Accuracy decides this test.</p>`,
  },
  ready: [
    ['Use the trial.', 'Two minutes is enough to feel the keyboard and settle. Our practice offers the same trial round.'],
    ['Count your mistakes, not your speed.', 'Each one costs a word a minute: five slips turn 37 into 32.'],
    ['Type for the full 10 minutes.', 'The speed divides by 10 minutes, so stopping early only lowers it.'],
    ['Type without looking.', 'The <a href="/app">TypeCraft course</a> teaches every key by touch.'],
  ],
});
