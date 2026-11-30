// /rrb-ntpc-typing-test — the RRB NTPC typing skill test (CBTST) for posts that need typing.
// Sources (checked 30 Nov 2026): RRB Chennai's NTPC CBTST special instructions (CEN 05/2024) and its revised CBTST
// instructions with the speed formula: 10 minutes after a practice round and a break; 30 wpm English or 25 wpm
// Hindi (at least 300 or 250 words); mistakes as SSC's list, 5% of the words typed forgiven, then each mistake
// left costs 10 words, speed = (words typed - mistakes left x 10) / 10, RRB's own example 400 words with 10 left =
// 30 wpm; editing tools not permitted (practice sites read this as no Backspace: unofficial); the whole passage
// typed at least once, then it may be started again and those words count; Krutidev or Mangal for Hindi.
// The practice test is shared/exam-rules.js 'rrb-ntpc'.
import { examPage, working } from './exam-page-kit.js';

export const meta = {
  path: '/rrb-ntpc-typing-test',
  title: 'RRB NTPC typing test: rules and practice',
  ogTitle: 'RRB NTPC typing test: rules, marking and practice · TypeCraft',
  description: "The RRB NTPC typing skill test: 30 wpm in English in 10 minutes, 5% of words forgiven, then 10 words off for each mistake. RRB's formula, and practice.",
  crumb: 'RRB NTPC typing test',
  changefreq: 'monthly',
  priority: '0.8',
};

export const faq = [
  ['What speed do I need in the RRB NTPC typing test?',
    '30 words a minute in English or 25 in Hindi, over the 10 minutes, worked out after mistakes. That is at least 300 words in English or 250 in Hindi.'],
  ['How are mistakes counted in the RRB typing test?',
    'Mistakes are full and half, as in the list SSC publishes. 5% of the words you type are forgiven; each mistake left after that takes 10 words off. With 400 words and 10 mistakes left, the speed is (400 − 100) ÷ 10 = 30 words a minute.'],
  ['Is Backspace allowed in the RRB NTPC typing test?',
    "RRB's instructions say editing tools aren't permitted. Practice sites read that as Backspace switched off. Follow the instructions on screen on the day; our practice test keeps Backspace off."],
  ['What happens if I finish the passage before 10 minutes?',
    'You may start the passage again from the beginning, and the words you type the second time count too. You have to type the whole passage at least once first.'],
  ['Which fonts are used for Hindi?',
    "Krutidev or Mangal. TypeCraft doesn't teach Hindi typing yet, so our practice test is in English."],
  ['Is this the RRB\'s own software?',
    "No. It is a practice test made by TypeCraft in the style of the RRB typing test, with passages we wrote. Dates, rules and call letters are on the website of the RRB you applied to."],
];

export default examPage({
  meta, mode: 'rrb-ntpc', h1: 'RRB NTPC typing test', faq, faqTitle: 'RRB NTPC typing test: questions',
  lede: "The Railway Recruitment Boards give a computer-based typing skill test (CBTST) to NTPC candidates for posts that need typing, such as the clerk cum typist posts. It lasts 10 minutes, and you need 30 words a minute in English, worked out RRB's own way: some mistakes are forgiven, and each one after that costs 10 words.",
  actions: [['/guides/ssc-typing-test-marking', 'Full and half mistakes']],
  glance: [
    ['Time', '10 minutes, after a short practice round and a break.'],
    ['Speed', '30 words a minute in English, 25 in Hindi: at least 300 or 250 words in the 10 minutes.'],
    ['Mistakes', 'Full and half, as in SSC\'s list. 5% of the words you type are forgiven; each mistake left takes 10 words off.'],
    ['Editing', "Editing tools aren't permitted. Practice sites take this to mean no Backspace."],
    ['The passage', 'Type it all at least once. If you finish early you may start it again, and those words count too.'],
    ['Hindi', 'Krutidev or Mangal.'],
  ],
  notice: 'Dates, rules and call letters are on the website of the RRB you applied to.',
  marking: {
    heading: "How RRB works out your speed",
    html: `<p>RRB counts words from key depressions, five to a word, and marks mistakes with the full and half list most Indian typing tests use. Then:</p>
      ${working(['Words typed = key depressions ÷ 5', 'Mistakes = full mistakes + half mistakes ÷ 2', 'Forgiven = 5% of the words typed',
        'Mistakes left = mistakes − forgiven', 'Speed = (words typed − mistakes left × 10) ÷ 10 minutes'])}
      <p>RRB's own example: 400 words typed with 10 mistakes left gives (400 − 10 × 10) ÷ 10 = <b>30 words a minute</b>, just a pass. One more mistake and it is 29.</p>
      <p>So past the forgiven 5%, every mistake costs you a word a minute. Accuracy is worth more than a burst of speed.</p>`,
  },
  extra: [['info', "Backspace is off because RRB doesn't permit editing tools. If your instructions on the day allow it, you'll find the test a little easier."]],
  ready: [
    ['Practise without Backspace.', 'If you rely on it, the real test will throw you. Our RRB practice keeps it off.'],
    ['Keep your mistakes under 5%.', 'Below that, mistakes cost nothing; above it, each one takes 10 words off.'],
    ['Know what to do at the end.', 'If you finish early, start the passage again: those words count, and stopping wastes the time you have left.'],
    ['Type for the full 10 minutes.', 'The speed divides by 10 minutes whatever you do, so submitting early only lowers it.'],
  ],
});
