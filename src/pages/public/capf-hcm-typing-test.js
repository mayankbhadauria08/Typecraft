// /capf-hcm-typing-test — the typing test for Head Constable (Ministerial) in CRPF, BSF and CISF.
// Sources (checked 30 Nov 2026): the CRPF HCM advertisement (typing on computer, 35 wpm English or 30 wpm Hindi,
// given as 10,500 and 9,000 key depressions an hour, 10 minutes, qualifying); coaching sites for CISF's key
// depressions and CRPF's Remington (GAIL) keyboard with the Mangal font (unofficial). No error limit or formula was
// found in a notice, and the page says so. The practice test is shared/exam-rules.js 'capf-hcm'.
import { examPage, working } from './exam-page-kit.js';

export const meta = {
  path: '/capf-hcm-typing-test',
  title: 'CAPF HCM typing test: CRPF, BSF, CISF rules',
  ogTitle: 'CAPF Head Constable (Ministerial) typing test · TypeCraft',
  description: 'Head Constable (Ministerial) typing test in CRPF, BSF and CISF: 35 wpm in English (10,500 key depressions an hour) in 10 minutes. Rules and practice.',
  crumb: 'CAPF HCM typing test',
  changefreq: 'monthly',
  priority: '0.7',
};

export const faq = [
  ['What typing speed does the CAPF HCM test need?',
    '35 words a minute in English or 30 in Hindi, on a computer. The forces give it as key depressions an hour: 10,500 for English and 9,000 for Hindi.'],
  ['How many key depressions is that in 10 minutes?',
    '10,500 an hour is 1,750 in 10 minutes: 175 a minute, or 35 words of five key depressions each.'],
  ['Is there a limit on mistakes?',
    "The notices we read give the speed but no error limit or formula. In a key depressions test only what you type correctly counts, so a wrong word costs you its key depressions. Our practice counts it that way."],
  ['Is the CAPF typing test qualifying?',
    'Yes. You need the speed to go on, but it adds no marks.'],
  ['Which Hindi keyboard is used?',
    "Coaching sites report Remington (GAIL) with the Mangal font for CRPF. Check your notice. TypeCraft doesn't teach Hindi typing yet."],
  ['Is this the forces\' own software?',
    "No. It is a practice test made by TypeCraft in the style of the test, with passages we wrote. The notice for your recruitment has the final word."],
];

export default examPage({
  meta, mode: 'capf-hcm', h1: 'CAPF Head Constable (Ministerial) typing test', faq, faqTitle: 'CAPF HCM typing test: questions',
  lede: 'Head Constable (Ministerial) posts in the Central Armed Police Forces, such as CRPF, BSF and CISF, need a typing test on a computer: 35 words a minute in English or 30 in Hindi. The forces state the speed as key depressions an hour, and the test is qualifying.',
  actions: [['/guides/key-depressions-per-hour', 'Key depressions, explained']],
  glance: [
    ['Speed', '35 words a minute in English (10,500 key depressions an hour) or 30 in Hindi (9,000 an hour).'],
    ['Time', '10 minutes, on a computer.'],
    ['Result', 'Qualifying: pass or fail. It adds no marks.'],
    ['Mistakes', "The notices we read don't give an error limit or a formula."],
    ['Hindi', 'Coaching sites report Remington (GAIL) with the Mangal font for CRPF.'],
  ],
  notice: 'The notice for your recruitment, on the force\'s own website, has the final word on its rules.',
  marking: {
    heading: 'What 10,500 key depressions an hour means',
    html: `<p>A key depression is one character typed: a letter, a figure, a punctuation mark or a space. Speeds in key depressions an hour turn into words a minute like this:</p>
      ${working(['10,500 an hour ÷ 60 = 175 a minute', '175 ÷ 5 key depressions a word = 35 words a minute', 'Over the 10 minutes: 1,750 key depressions'])}
      <p>In tests measured this way only what you type correctly counts towards the speed. A wrong word adds nothing, so a mistake costs you the key depressions of the whole word.</p>`,
  },
  extra: [['info', 'With no error limit in the notices, our practice counts only the key depressions of words typed exactly right, and sets no limit on mistakes.']],
  ready: [
    ['Aim above 35.', 'Nerves and an unfamiliar keyboard cost speed on the day. Practise until 40 words a minute is comfortable.'],
    ['Be accurate.', 'A wrong word adds nothing to your key depressions, so careless speed is wasted.'],
    ['Type for the full 10 minutes.', 'Build your stamina: our practice runs the full time.'],
    ['Type without looking.', 'The <a href="/app">TypeCraft course</a> teaches every key by touch.'],
  ],
});
