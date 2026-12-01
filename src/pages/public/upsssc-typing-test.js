// /upsssc-typing-test — the UPSSSC typing test for Junior Assistant and similar posts.
// Sources (checked 30 Nov 2026): PW's report of UPSSSC's 2026 Junior Assistant typing test notice and IndiaTyping's
// UPSSSC page (coaching sites: unofficial): 5 minutes in English and 5 in Hindi, both compulsory; 30 wpm English and
// 25 wpm Hindi; the first 5 mistakes free, then 5 words off each, speed = (key depressions / 5 - (mistakes - 5) x 5)
// / 5, the example 825 key depressions and 11 mistakes = 27 wpm; Mangal (Inscript) or Kruti Dev 010 (Remington);
// no retyping after finishing. UPSSSC's own typing instructions weren't found, and the page says so.
// The practice test is shared/exam-rules.js 'upsssc-english'.
import { examPage, working } from './exam-page-kit.js';

export const meta = {
  path: '/upsssc-typing-test',
  title: 'UPSSSC Junior Assistant typing test',
  ogTitle: 'UPSSSC Junior Assistant typing test · TypeCraft',
  description: 'The UPSSSC Junior Assistant typing test: 5 minutes each in English (30 wpm) and Hindi (25 wpm), both compulsory. How it is marked, and English practice.',
  crumb: 'UPSSSC typing test',
  changefreq: 'monthly',
  priority: '0.7',
};

export const faq = [
  ['What speed does the UPSSSC typing test need?',
    '30 words a minute in English and 25 in Hindi. Both tests are compulsory, so you need both speeds.'],
  ['How long is the UPSSSC typing test?',
    '5 minutes in English and 5 minutes in Hindi.'],
  ['How are mistakes counted?',
    "Coaching sites report that the first 5 mistakes are free and each one after that takes 5 words off. 825 key depressions are 165 words; with 11 mistakes, 6 count, so (165 − 30) ÷ 5 = 27 words a minute: a fail. UPSSSC's own instructions weren't found, so check your notice."],
  ['Which Hindi keyboards can I use?',
    "Coaching sites report Mangal (Inscript) or Kruti Dev 010 (Remington). TypeCraft doesn't teach Hindi typing yet, so our practice covers the English test."],
  ['Can I type the passage again if I finish early?',
    "Coaching sites say no: once you finish, that's it. Our practice doesn't restart the passage either."],
  ['Is this UPSSSC\'s own software?',
    'No. It is a practice test made by TypeCraft in the style of the English test, with passages we wrote. The notice on <a href="https://upsssc.gov.in" rel="noopener">upsssc.gov.in</a> has the final word.'],
];

export default examPage({
  meta, mode: 'upsssc-english', h1: 'UPSSSC typing test', faq, faqTitle: 'UPSSSC typing test: questions',
  lede: 'Junior Assistant and similar posts with the Uttar Pradesh Subordinate Services Selection Commission (UPSSSC) need typing in both languages: 5 minutes in English at 30 words a minute, and 5 in Hindi at 25. Both are compulsory, so an English-only typist can\'t clear it.',
  actions: [['/guides/ssc-typing-test-marking', 'Full and half mistakes']],
  glance: [
    ['Tests', 'English and Hindi, 5 minutes each. Both are compulsory.'],
    ['Speed', '30 words a minute in English, 25 in Hindi.'],
    ['Mistakes', 'Reported by coaching sites: the first 5 free, then 5 words off each.'],
    ['Hindi', 'Reported: Mangal (Inscript) or Kruti Dev 010 (Remington).'],
    ['The passage', 'Reported: no typing it again after you finish.'],
  ],
  notice: "UPSSSC's own typing instructions weren't found: the marking here comes from coaching sites. The notice on <a href=\"https://upsssc.gov.in\" rel=\"noopener\">upsssc.gov.in</a> has the final word.",
  marking: {
    heading: 'How the speed is reported to be worked out',
    html: `<p>Coaching sites describe this formula; UPSSSC's own instructions weren't found:</p>
      ${working(['Words = key depressions ÷ 5', 'Mistakes = full mistakes + half mistakes ÷ 2', 'Words off = (mistakes − 5) × 5, when there are more than 5', 'Speed = (words − words off) ÷ 5 minutes'])}
      <p>For example, 825 key depressions are 165 words. With 11 mistakes, 6 count: 30 words off, so (165 − 30) ÷ 5 = <b>27 words a minute</b>, a fail at 30.</p>
      <p>In a test this short, each mistake after the fifth costs a whole word a minute.</p>`,
  },
  extra: [['info', 'The Hindi test is compulsory too: practise it with a Hindi typing tutor until TypeCraft teaches it.']],
  ready: [
    ['Start fast.', 'Five minutes leaves no time to warm up. Practise short, full-speed runs.'],
    ['Keep to five mistakes.', 'Up to five cost nothing; every one after that costs a word a minute.'],
    ['Practise both languages.', "The Hindi test is compulsory. Our practice covers English only for now."],
    ['Type without looking.', 'The <a href="/app">TypeCraft course</a> teaches every key by touch.'],
  ],
});
