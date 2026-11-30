// /dsssb-typing-test — the typing test for Lower Division Clerk (and Junior Judicial Assistant) with the DSSSB.
// Sources (checked 30 Nov 2026): DSSSB's posts ask for 35 wpm English or 30 wpm Hindi in 10 minutes for LDC, 40 wpm
// English for JJA. How mistakes count wasn't found in an official notice; practice sites describe the passage on
// top, the typing box below and no highlighting, with Krutidev or Mangal for Hindi (all unofficial). Our practice
// uses net speed and says so. The practice test is shared/exam-rules.js 'dsssb-ldc'.
import { examPage, working } from './exam-page-kit.js';

export const meta = {
  path: '/dsssb-typing-test',
  title: 'DSSSB LDC typing test: rules and free practice',
  ogTitle: 'DSSSB LDC typing test: rules and practice · TypeCraft',
  description: 'The DSSSB typing test for Lower Division Clerk: 35 wpm in English or 30 in Hindi in 10 minutes (40 in English for JJA). What is known, and a practice test.',
  crumb: 'DSSSB LDC typing test',
  changefreq: 'monthly',
  priority: '0.7',
};

export const faq = [
  ['What speed does the DSSSB LDC typing test need?',
    '35 words a minute in English or 30 in Hindi, in 10 minutes. Junior Judicial Assistant posts ask for 40 in English.'],
  ['How are mistakes counted in the DSSSB typing test?',
    "We couldn't find it in an official DSSSB notice. Our practice takes mistakes off your speed, as net speed does: one word a minute for each. <a href=\"/guides/gross-and-net-typing-speed\">Gross and net speed, explained</a>."],
  ['What does the screen look like?',
    'Practice sites describe the passage at the top and the typing box below, with no highlighting of the word you are on. Our practice works the same way.'],
  ['Which Hindi fonts are used?',
    "Practice sites say Krutidev or Mangal. TypeCraft doesn't teach Hindi typing yet."],
  ['Is this DSSSB\'s own software?',
    'No. It is a practice test made by TypeCraft in the style of the test, with passages we wrote. The notice for your post on <a href="https://dsssb.delhi.gov.in" rel="noopener">dsssb.delhi.gov.in</a> has the final word.'],
];

export default examPage({
  meta, mode: 'dsssb-ldc', h1: 'DSSSB LDC typing test', faq, faqTitle: 'DSSSB typing test: questions',
  lede: 'Lower Division Clerks hired by the Delhi Subordinate Services Selection Board (DSSSB) take a typing test: 35 words a minute in English or 30 in Hindi, in 10 minutes. Junior Judicial Assistant posts ask for 40 in English. DSSSB says less about the marking than most boards, so this page says what is known and what isn\'t.',
  actions: [['/guides/gross-and-net-typing-speed', 'Gross and net speed']],
  glance: [
    ['Speed', '35 words a minute in English or 30 in Hindi for LDC; 40 in English for Junior Judicial Assistant.'],
    ['Time', '10 minutes.'],
    ['Mistakes', "Not found in an official DSSSB notice."],
    ['Screen', 'Practice sites describe the passage on top, the typing box below and no highlighting.'],
    ['Hindi', 'Practice sites say Krutidev or Mangal.'],
  ],
  notice: 'The notice for your post on <a href="https://dsssb.delhi.gov.in" rel="noopener">dsssb.delhi.gov.in</a> has the final word on its rules.',
  marking: {
    heading: 'How our practice works out your speed',
    html: `<p>Without an official formula, our practice uses net speed, the method many Indian typing tests publish:</p>
      ${working(['Gross speed = key depressions ÷ 5 ÷ minutes', 'Mistakes = full mistakes + half mistakes ÷ 2', 'Net speed = gross speed − mistakes ÷ minutes'])}
      <p>For example, 1,850 key depressions in 10 minutes is 37 words a minute gross; with 15 mistakes, that is 37 − 1.5 = <b>35.5 net</b>, just a pass.</p>
      <p>If DSSSB marks more strictly on the day, the habits that pass this test still serve you: steady speed and few mistakes.</p>`,
  },
  ready: [
    ['Aim above 35.', 'With the marking unclear, a margin is your best protection. Practise until 40 is comfortable.'],
    ['Keep mistakes rare.', 'Whatever the formula, mistakes cost. Our <a href="/exam-practice">drills</a> train the half mistakes one rule at a time.'],
    ['Type for the full 10 minutes.', 'Build your stamina at the length of the real test.'],
    ['Type without looking.', 'The <a href="/app">TypeCraft course</a> teaches every key by touch.'],
  ],
});
