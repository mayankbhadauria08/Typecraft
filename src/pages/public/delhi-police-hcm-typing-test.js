// /delhi-police-hcm-typing-test — the typing test for Head Constable (Ministerial) in Delhi Police.
// Sources (checked 30 Nov 2026): the Delhi Police HCM typing test addendum (copy hosted by TypingMitra): typing on
// computer from a printed passage of at least 400 words (2,000 strokes) in English or 350 words (1,750) in Hindi,
// 10 minutes, typing stops at the time; 30 wpm English or 25 wpm Hindi; each mistake takes 1 wpm off (10 words over
// 10 minutes), speed = (strokes / 5 - mistakes x 10) / 10, its example 2,000 strokes and 10 mistakes = 30 wpm; marks
// out of 25 by speed band. The addendum doesn't cover Backspace: our practice leaves it on, and says so.
// The practice test is shared/exam-rules.js 'delhi-police-hcm'.
import { dataTable } from './exam-seo.js';
import { examPage, working } from './exam-page-kit.js';

export const meta = {
  path: '/delhi-police-hcm-typing-test',
  title: 'Delhi Police HCM typing test: marks and rules',
  ogTitle: 'Delhi Police Head Constable (Ministerial) typing test · TypeCraft',
  description: 'Delhi Police HCM typing test: 10 minutes from a printed passage, 30 wpm in English after 10 words off per mistake, and up to 25 marks. Rules and practice.',
  crumb: 'Delhi Police HCM typing test',
  changefreq: 'monthly',
  priority: '0.7',
};

export const faq = [
  ['What speed does the Delhi Police HCM typing test need?',
    '30 words a minute in English or 25 in Hindi, after mistakes are taken off. Below that you are out.'],
  ['Does the typing test add marks?',
    'Yes, unlike most typing tests. From 30 words a minute in English (25 in Hindi) you score 10 marks, rising by speed band to 25 above 50 words a minute (45 in Hindi).'],
  ['How are mistakes counted?',
    'Each mistake takes 10 words off, which over 10 minutes is one word a minute. 2,000 strokes are 400 words, 40 a minute; with 10 mistakes that is 40 − 10 = 30 words a minute.'],
  ['Is the passage on screen?',
    "No. It is printed on paper, and you type it on the computer. Our practice sets the passage apart like a sheet, and you can print it to type from paper."],
  ['Can I use Backspace?',
    "The addendum we read doesn't say. Follow the instructions on the day; our practice leaves Backspace on."],
  ['Is this Delhi Police\'s own software?',
    'No. It is a practice test made by TypeCraft in the style of the test, with passages we wrote. The notice for your recruitment has the final word.'],
];

export default examPage({
  meta, mode: 'delhi-police-hcm', h1: 'Delhi Police HCM typing test', faq, faqTitle: 'Delhi Police HCM typing test: questions',
  lede: 'Head Constables (Ministerial) in Delhi Police take a 10-minute typing test on a computer, copying a passage printed on paper. Each mistake takes 10 words off, and unlike most typing tests it adds marks: from 30 words a minute in English you score 10, up to 25.',
  actions: [['/guides/ssc-typing-test-marking', 'Full and half mistakes']],
  glance: [
    ['Time', '10 minutes. Typing stops when the time is up.'],
    ['The passage', 'Printed on paper: at least 400 words (2,000 strokes) in English, or 350 words (1,750 strokes) in Hindi.'],
    ['Speed', '30 words a minute in English or 25 in Hindi, after mistakes.'],
    ['Mistakes', 'Each takes 10 words off: one word a minute over the 10 minutes.'],
    ['Marks', '10 to 25 marks by speed, added to your result. Below 30 words a minute (25 in Hindi) you are out.'],
  ],
  notice: 'The notice for your recruitment has the final word on its rules.',
  marking: {
    heading: 'Speed, then marks',
    html: `<p>Speed is worked out from strokes (key depressions), five to a word, with 10 words off for each mistake:</p>
      ${working(['Words = strokes ÷ 5', 'Mistakes = full mistakes + half mistakes ÷ 2', 'Speed = (words − mistakes × 10) ÷ 10 minutes'])}
      <p>For example, 2,000 strokes and 10 mistakes give (400 − 100) ÷ 10 = <b>30 words a minute</b>: just in, for 10 marks.</p>
      ${dataTable('Delhi Police HCM typing marks', ['Marks', 'English, wpm', 'Hindi, wpm'], [
        ['Out', 'below 30', 'below 25'], ['10', '30', '25'], ['12', '31 to 35', '26 to 30'], ['15', '36 to 40', '31 to 35'],
        ['18', '41 to 45', '36 to 40'], ['21', '46 to 50', '41 to 45'], ['25', 'above 50', 'above 45'],
      ], [1, 2])}`,
  },
  extra: [['info', "The addendum doesn't cover Backspace, so our practice leaves it on. Our result shows the marks the speed would earn in English."]],
  ready: [
    ['Practise from paper.', 'Print a passage and type from the sheet: your eyes have to move between paper and screen, and that costs speed until you are used to it.'],
    ['Every mistake is a word a minute.', 'Ten careless slips undo ten words a minute of speed. Accuracy is worth marks.'],
    ['Speed earns marks.', 'Each band above 30 words a minute adds marks, so it pays to keep building speed once you are accurate.'],
    ['Keep your place.', 'On paper nothing shows where you are. Practise finding your line again quickly after a glance at the screen.'],
  ],
});
