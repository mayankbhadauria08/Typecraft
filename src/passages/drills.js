// Exam practice passages (docs/EXAM-MODES.md §9). Written for TypeCraft; the places, offices, people and
// figures are made up. Plain ASCII only, so every character can be typed on an English (US) keyboard. A new
// line starts a paragraph (begun with the Tab key where a test marks paragraphs). Private to the Worker: the
// page gets a test's passages from GET /api/exams/passages. Don't change a passage once it is in use without a
// good reason: saved results keep only the numbers, but scheduled tests name a passage by its id.
// The drills: short passages, each training one rule that costs mistakes (3 minutes, never saved, free).
export default [
  { id: 'dr1', title: 'One space after each mark', trains: 'a single space after every comma, full stop, semicolon, colon and question mark', text:
        'The meeting began at ten. The chairman, who had arrived early, read the agenda aloud; nobody raised an objection. ' +
        'Three points were taken first: the budget, the new rules for leave, and the repair of the record room. Each member ' +
        'spoke in turn. Was there enough money? The treasurer said yes, but only just. The rules for leave were passed ' +
        'without a vote. The record room, however, needs a new roof, new shelves and better locks. Work will start in May, ' +
        'and it should end by July.' },
  { id: 'dr2', title: 'Capitals for names', trains: 'capital letters on the names of offices, people, places and festivals', text:
        'The Ministry of Labour and Employment has asked every State Government to send its report by the end of March. ' +
        'Officers from Uttar Pradesh, Bihar and Odisha met in Lucknow on Monday to compare their figures. The Joint ' +
        'Secretary, Mrs. Anita Rao, said that the returns from Kanpur and Patna would be checked first. A second meeting will ' +
        'be held at the Regional Office, New Delhi, in the first week of April, after the Holi holidays.' },
  { id: 'dr3', title: 'Figures, dates and amounts', trains: 'figures, dates, sums of money and file numbers typed exactly as printed', text:
        'The district office received 1,284 applications between 1 April 2025 and 31 March 2026. Of these, 963 were cleared, ' +
        '211 are still under review and 110 were sent back for missing papers. The cost of the scheme for 2025-26 was Rs. ' +
        '4,37,50,000, which is 12.5 per cent more than in 2024-25. File No. 17/3/2025-Estt. records that payments above Rs. ' +
        '25,000 need two signatures. The next review is fixed for 15 June 2026 at 11.30 a.m. in Room 204.' },
  { id: 'dr4', title: 'Paragraphs with the Tab key', trains: 'each paragraph begun on a new line with the Tab key, the first one too', text:
        'Every office keeps a register of the letters it receives. Each letter is given a number, a date and the name of the ' +
        'section that will deal with it.\n' +
        'When a reply is sent, the same number is written on the copy kept in the file. This makes it easy to trace a letter ' +
        'months later.\n' +
        'Once a year the registers are checked against the files. Any letter that has no reply is listed, and the section ' +
        'concerned is asked to explain the delay.' },
  { id: 'dr5', title: 'Brackets, quotes and hyphens', trains: 'brackets, quotation marks, apostrophes and hyphens, with no space inside them', text:
        'The notice (dated 4 March) asked all staff to "report any fault at once". A well-known example is the lift on the ' +
        'east side, which has broken down twice this year. The engineer\'s note says the parts are "old but not unsafe"; the ' +
        'staff don\'t agree. A three-member team (one engineer, one clerk and one guard) will inspect it on a day-to-day basis ' +
        'until the new lift is fitted.' },
  { id: 'dr6', title: 'Long words, spelt right', trains: 'long official words: one wrong letter is a full mistake', text:
        'The Commissioner\'s recommendation on accommodation for trainee officers was accepted after a lengthy discussion. ' +
        'Maintenance of the existing hostels had been neglected, and the occurrence of leaks in the monsoon was a recurring ' +
        'embarrassment. The committee acknowledged that an immediate allocation of funds was necessary, and that the approval ' +
        'of the Finance Department would be required before any construction could begin. Correspondence with the contractors ' +
        'will be handled by the establishment section.' },
  { id: 'dr7', title: 'Every word, in order', trains: 'keeping your place when lines look alike: a skipped or swapped word costs a mistake', text:
        'The clerk shall enter the date, the clerk shall enter the amount, and the clerk shall enter the name of the person ' +
        'who paid. The cashier shall check the date, the cashier shall check the amount, and the cashier shall sign the ' +
        'entry. If the date is wrong, the entry is returned; if the amount is wrong, the entry is returned; and if the name ' +
        'is missing, the entry is returned to the clerk with a note.' },
];
