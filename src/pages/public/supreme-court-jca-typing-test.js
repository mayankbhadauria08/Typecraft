// /supreme-court-jca-typing-test — the typing test for Junior Court Assistant at the Supreme Court of India.
// Sources (checked 30 Nov 2026): the Supreme Court's JCA notice (typing on computer in English, 10 minutes, 35 wpm
// after deducting mistakes, mistakes allowed up to 3%); the Orissa High Court's notice (the same rule). Neither
// prints the formula: our practice takes one word off for each mistake, and says so.
// The practice test is shared/exam-rules.js 'sc-jca'.
import { examPage, working } from './exam-page-kit.js';

export const meta = {
  path: '/supreme-court-jca-typing-test',
  title: 'Supreme Court JCA typing test and practice',
  ogTitle: 'Supreme Court JCA typing test: rules and practice · TypeCraft',
  description: 'The Supreme Court Junior Court Assistant typing test: 35 wpm in English in 10 minutes after mistakes, with mistakes allowed up to 3%. Rules and practice.',
  crumb: 'Supreme Court JCA typing test',
  changefreq: 'monthly',
  priority: '0.7',
};

export const faq = [
  ['What speed does the Supreme Court JCA typing test need?',
    '35 words a minute in English, on a computer, after mistakes are deducted.'],
  ['How many mistakes are allowed?',
    'Up to 3% of the words. Over that you fail, however fast you type.'],
  ['How are mistakes deducted?',
    "The notice doesn't print a formula. Our practice takes one word off for each mistake, the usual net speed method, and checks the 3% limit as well."],
  ['Is the test in Hindi too?',
    'No. The JCA typing test is in English only.'],
  ['Does any other court use the same rule?',
    "The Orissa High Court's notice sets the same: 35 words a minute after mistakes, with mistakes up to 3%. Check the notice for the post you are applying for."],
  ['Is this the court\'s own software?',
    'No. It is a practice test made by TypeCraft in the style of the test, with passages we wrote. The notice on <a href="https://www.sci.gov.in" rel="noopener">sci.gov.in</a> has the final word.'],
];

export default examPage({
  meta, mode: 'sc-jca', h1: 'Supreme Court JCA typing test', faq, faqTitle: 'Supreme Court JCA typing test: questions',
  lede: 'Junior Court Assistants at the Supreme Court of India take a typing test on a computer, in English only: 35 words a minute over 10 minutes after mistakes are deducted, with mistakes allowed up to 3% of the words. Both have to be met.',
  actions: [['/guides/gross-and-net-typing-speed', 'Gross and net speed']],
  glance: [
    ['Time', '10 minutes, on a computer.'],
    ['Language', 'English only.'],
    ['Speed', '35 words a minute, after mistakes are deducted.'],
    ['Mistakes', 'Allowed up to 3% of the words.'],
    ['Elsewhere', 'The Orissa High Court sets the same rule.'],
  ],
  notice: 'The notice for your recruitment on <a href="https://www.sci.gov.in" rel="noopener">sci.gov.in</a> has the final word on its rules.',
  marking: {
    heading: 'Two conditions, both to meet',
    html: `<p>The notice asks for a speed after mistakes and a limit on mistakes. It doesn't print the formula, so our practice uses the usual net speed method, one word off for each mistake:</p>
      ${working(['Words typed = key depressions ÷ 5', 'Mistakes = full mistakes + half mistakes ÷ 2', 'Speed = (words typed − mistakes) ÷ 10 minutes: at least 35', 'Mistakes % = mistakes × 100 ÷ words: 3% or less'])}
      <p>For example, 1,900 key depressions are 380 words. With 8 mistakes the speed is (380 − 8) ÷ 10 = 37.2 words a minute, and 8 mistakes are 2.1% of the words: a pass. With 14 mistakes the speed is still 36.6, but 14 mistakes are 3.7%: a fail.</p>`,
  },
  ready: [
    ['Watch the 3%.', 'On a 10-minute passage of about 360 words, 3% is about 10 mistakes, half mistakes counting as half.'],
    ['Mind the small things.', 'Capitals, punctuation and spaces are half mistakes, and they add up fast. Our <a href="/exam-practice">drills</a> train them one at a time.'],
    ['Aim above 35.', 'Give yourself a margin for the nerves of the day.'],
    ['Type without looking.', 'The <a href="/app">TypeCraft course</a> teaches every key by touch.'],
  ],
});
