// Exam practice passages (docs/EXAM-MODES.md §9). Written for TypeCraft; the places, offices, people and
// figures are made up. Plain ASCII only, so every character can be typed on an English (US) keyboard. A new
// line starts a paragraph (begun with the Tab key where a test marks paragraphs). Private to the Worker: the
// page gets a test's passages from GET /api/exams/passages. Don't change a passage once it is in use without a
// good reason: saved results keep only the numbers, but scheduled tests name a passage by its id.
// About 2,250 key depressions each (2,180 to 2,350): the 15-minute data entry tests (DEST, DEO: 2,000 to 2,200).
// d1 to d3 have no paragraphs. `sample`: free on every plan (docs/EXAM-MODES.md §12).
export default [
  { id: 'd1', title: 'A health camp', sample: true, text:
        'The district health office held a free health camp at the Government Higher Secondary School, Ward No. 7, on Sunday, ' +
        '9 February. The camp ran from 8 a.m. to 5 p.m. and was attended by 1,346 people from the town and eleven nearby ' +
        'villages. Twenty-two doctors, thirty-five nurses and forty volunteers took part. Registration counters were set up ' +
        'at the main gate, and each visitor received a card with a serial number, the time of arrival and the counters to ' +
        'visit. Blood pressure was checked for 1,108 adults; 214 of them had readings above the normal range and were advised ' +
        'to see a doctor within a week. Blood sugar tests were done for 962 people, and 131 new cases needing follow-up were ' +
        'found. The eye counter examined 587 people, gave reading glasses to 203 and referred 46 for cataract surgery at the ' +
        'district hospital. Dental check-ups were given to 318 children and 156 adults. A separate counter for women and ' +
        'children provided check-ups for 274 mothers and 391 children under the age of five, and 88 children received pending ' +
        'vaccinations. Medicines worth Rs. 1,42,500 were given free of cost. The organisers noted that the busiest hours were ' +
        'between 10 a.m. and 1 p.m., when waiting times at some counters went beyond forty minutes. For the next camp they ' +
        'suggest opening two extra registration counters, sending tokens by text message the day before, and keeping drinking ' +
        'water and seating near every queue. Feedback forms were filled in by 412 visitors. Of these, 371 rated the camp as ' +
        'good or very good, 29 as average and 12 as poor. The most common complaints were the long wait at the eye counter ' +
        'and the lack of shade in the school yard after noon. Several visitors asked for a counter for hearing tests and for ' +
        'advice on diet for people with diabetes, and both have been added to the plan for the next camp. The school ' +
        'management committee has agreed to lend its building again, free of charge, on the second Sunday of June. A ' +
        'follow-up visit to the eleven villages has been planned for March. Health workers will visit every person who was ' +
        'referred, check whether treatment has begun and record the result in the camp register. The register, with names ' +
        'removed, will be shared with the block office by 31 March.' },
  { id: 'd2', title: 'Simple accounts for a small shop', sample: true, text:
        'A small shop does not need complicated software to keep its accounts in order, but it does need a habit. The ' +
        'simplest method is a daily cash book with four columns: the date, what the money was for, the amount received and ' +
        'the amount paid. At the end of each day the shopkeeper adds both columns, counts the cash in the drawer and writes ' +
        'down the balance. If the cash and the book do not agree, the difference should be found the same evening, while the ' +
        'day is still fresh in memory. Payments received by phone or bank transfer should be entered as well, with the ' +
        'reference number, so that the book shows every rupee that came in, not only the notes and coins. A second book can ' +
        'record purchases from suppliers: the bill number, the supplier, the items, the amount and the date of payment. ' +
        'Keeping bills in a box file, one month to a folder, saves hours when a supplier asks for proof of payment or when ' +
        'the accounts are checked at the end of the year. A shop that sells on credit should keep a separate page for each ' +
        'regular customer and write down every amount given and every amount repaid. Many disputes begin because a promise to ' +
        'pay was never written down. Once a month, the shopkeeper should total sales, purchases and expenses such as rent, ' +
        'electricity, transport and wages. A simple table for the year, with one row for each month, quickly shows which ' +
        'months are busy and which are slow, and helps in planning stock for festivals. For example, a shop that sold goods ' +
        'worth Rs. 3,85,000 in October and Rs. 2,10,000 in July will know to buy early for the festive season. The same table ' +
        'can be used to compare this year with the last. If sales have grown by 12 per cent but expenses have grown by 20 per ' +
        'cent, the shop is busier but not necessarily better off, and prices or costs may need attention. Stock should be ' +
        'counted at least twice a year, item by item, and the value written down at the price paid. Goods that have not sold ' +
        'for six months are tying up money that could be used elsewhere, and a small discount to clear them is often the ' +
        'wiser choice. Damaged goods should be listed separately and written off with a note of the reason. Above all, ' +
        'personal spending should never be paid from the shop drawer without a note. Clear records protect the shop.' },
  { id: 'd3', title: 'Changes at the railway station', text:
        'The divisional office has announced a number of changes at the city railway station, which handles about 48,000 ' +
        'passengers a day. The work will be carried out in three phases between April and December, and every effort will be ' +
        'made to keep trains running on time. In the first phase, the booking hall on Platform 1 will be rebuilt and the ' +
        'number of ticket windows will rise from 8 to 14, including two windows for senior citizens and persons with ' +
        'disabilities. Automatic ticket machines will be placed near both entrances, and staff will be on hand to help ' +
        'first-time users. In the second phase, the foot overbridge will be widened to 6 metres, and lifts will be added on ' +
        'Platforms 1, 3 and 5. Ramps at the north entrance will be repaired, and tactile paths will be laid from the gate to ' +
        'the enquiry counter. The third phase covers the waiting halls, drinking water points and toilets. Each waiting hall ' +
        'will have charging points, clear display boards and announcements in three languages. Passengers are requested to ' +
        'follow the temporary signs during the work and to allow an extra 15 minutes to reach their trains. Parcel booking ' +
        'will move to a temporary office near Gate 2 from 15 April. Taxi and auto-rickshaw stands will remain at their ' +
        'present places, but the drop-off lane will be shifted 50 metres to the east. Coach position boards on all platforms ' +
        'will be replaced with electronic boards that show the coach number and its class, so that passengers can wait at the ' +
        'right spot before the train arrives. Wheelchairs will be available free of charge at the enquiry counter and at Gate ' +
        '2; requests may also be made by phone up to two hours before departure. During the work on the foot overbridge, ' +
        'Platforms 4 and 5 will be reached through the subway near the parcel office, which will be lit and cleaned four ' +
        'times a day. Porters will charge the rates shown on the board. The office has thanked passengers for their patience ' +
        'and invited suggestions. Comments may be written in the register kept at the station master\'s office, or sent by ' +
        'post to the divisional office, quoting the reference DRM/CS/24/117. A public review of the first phase will be held ' +
        'in May, and the findings will be displayed on the notice board near the main entrance.' },
  { id: 'd4', title: 'The district budget at a glance', text:
        'The zila parishad of Devgarh has passed its budget for 2026-27, with a total spending of Rs. 412.6 crore, an ' +
        'increase of 8.4 per cent over the previous year. Of this, Rs. 168.3 crore will go to education, Rs. 74.9 crore to ' +
        'health, Rs. 61.2 crore to roads and buildings and Rs. 38.5 crore to drinking water. The remaining Rs. 69.7 crore ' +
        'covers agriculture, social welfare, salaries of staff and the running of offices. The budget was passed by 41 votes ' +
        'to 6.\n' +
        'The largest single item is the salaries of 6,240 teachers in 1,118 government schools. The budget also provides Rs. ' +
        '12.8 crore for new classrooms in 74 schools where the number of children has grown faster than the buildings, and ' +
        'Rs. 4.2 crore for libraries and science laboratories in 31 high schools. Midday meals for 1,46,500 children will ' +
        'cost Rs. 27.4 crore, of which the state government will pay 60 per cent.\n' +
        'In health, the main items are the upgrading of 9 primary health centres to work round the clock, at a cost of Rs. ' +
        '11.7 crore, and the purchase of 14 ambulances at Rs. 2.1 crore. Rs. 3.6 crore has been set aside for medicines, a ' +
        'rise of 22 per cent, after several centres ran out of common drugs last winter.\n' +
        'For roads, the parishad will repair 286 kilometres of village roads and build 42 kilometres of new ones to connect ' +
        '17 villages that are cut off during the rains. Drinking water schemes will reach 63 more villages, and 1,250 hand ' +
        'pumps will be repaired before the summer.\n' +
        'Agriculture gets Rs. 18.4 crore, including Rs. 6.2 crore for seed and fertiliser subsidies to 42,600 small farmers ' +
        'and Rs. 3.1 crore for 210 new check dams. Social welfare gets Rs. 21.7 crore, most of it for pensions to 38,900 old ' +
        'people, widows and persons with disabilities, who will each receive Rs. 1,200 a month from April, up from Rs. 1,000. ' +
        'A sum of Rs. 2.4 crore is kept for hostels for students from poor families, which will add 600 seats in 8 blocks.\n' +
        'The budget expects income of Rs. 405.3 crore, leaving a small gap of Rs. 7.3 crore that will be met from savings of ' +
        'earlier years. The finance committee will review spending every quarter and publish a summary on the notice board of ' +
        'every block office. Copies are free to any resident.' },
  { id: 'd5', title: 'A household survey of a town', text:
        'The results of a survey of 12,480 households in the town of Sonpur, carried out between August and October, were ' +
        'released by the municipal board on Thursday. The survey was done by 64 students of the local degree college, who ' +
        'visited every house in the town\'s 22 wards and asked the same set of 38 questions. The board will use the results to ' +
        'plan its work for the next five years.\n' +
        'The average household has 4.6 members, and 31.2 per cent of all residents are below 18 years of age. About 71 per ' +
        'cent of households own the house they live in, 24 per cent rent it and the rest live in houses given by an employer. ' +
        'Piped water reaches 82.5 per cent of households, but only 46.8 per cent get water for more than two hours a day. ' +
        'Nearly 9 per cent still depend on hand pumps or public taps.\n' +
        'Toilets are found in 94.1 per cent of houses, a big rise from 61 per cent in the last survey, done in 2019. However, ' +
        '1,215 households in the older wards still have no connection to a drain, and their waste flows into open channels. ' +
        'The board has made the laying of drains in these wards its first priority. In 3 wards, more than half the drains are ' +
        'blocked for most of the year, and residents reported 214 cases of water entering houses during the last monsoon.\n' +
        'Most households cook with gas, but 6.3 per cent still use wood or dung cakes, mostly in the wards on the edge of the ' +
        'town. Two-wheelers are owned by 58 per cent of households, cars by 11 per cent and bicycles by 39 per cent. Only 23 ' +
        'per cent of households have a member who travels more than five kilometres to work.\n' +
        'The survey also asked about work and income. In 41.7 per cent of households, the main earner works for a wage or ' +
        'salary; in 29.3 per cent, he or she runs a shop or a small business; and in 12.6 per cent, the family depends mainly ' +
        'on daily labour. The median monthly income reported was Rs. 21,400. About 1 household in 7 said that a member had ' +
        'moved to another city for work in the last five years, most often to Mumbai, Surat or Delhi.\n' +
        'The full report, with figures for each ward, can be read at the board\'s office and on its website. Residents who ' +
        'find a mistake in the figures for their ward may write to the survey cell before 31 December.' },
  { id: 'd6', title: 'Figures from a vaccination drive', text:
        'The district health department completed a ten-day vaccination drive on Sunday, during which 1,24,860 children below ' +
        'five years of age were given drops against polio. The target was 1,28,300 children, so 97.3 per cent of the target ' +
        'was met. Teams will now visit the houses of the 3,440 children who were missed, starting on Monday, and the ' +
        'department expects to reach almost all of them within a week.\n' +
        'A total of 1,612 teams took part, each made up of two health workers and one volunteer. They worked at 1,104 fixed ' +
        'booths in schools, anganwadi centres and health centres for the first two days, and then went from house to house. ' +
        'Special transit teams were placed at 28 points, including the railway station, the two bus stands, the brick kilns ' +
        'and the construction sites on the ring road, where families of migrant workers often live. Each team carried a list ' +
        'of houses, a register and enough vaccine for 120 children a day.\n' +
        'The best results were in the blocks of Rampura and Hasanpur, which covered 99.1 and 98.8 per cent of their targets. ' +
        'The weakest was the town of Devgarh itself, at 94.6 per cent, mainly because many houses were locked during the day. ' +
        'Teams there will visit again in the evenings and on Sunday mornings.\n' +
        'Along with the polio drops, health workers checked the vaccination cards of 41,350 children and found that 5,720 had ' +
        'missed one or more of their routine vaccines. These children have been listed, and their parents have been told when ' +
        'and where to bring them. Workers also gave out 18,000 packets of oral rehydration salts and taught mothers how to ' +
        'use them.\n' +
        'The drive cost the department Rs. 38.6 lakh, mostly for the travel and meals of the teams, the hire of 212 vehicles ' +
        'and the printing of 4,500 banners and 2,20,000 leaflets. Vaccines worth a further Rs. 51 lakh were supplied by the ' +
        'state. Cold boxes were checked twice a day, and 26 vials found too warm were destroyed. No case of polio has been ' +
        'reported in the district since 2009. The same lists will be used for the March drive.\n' +
        'The district health officer thanked the teams, the teachers and the village heads for their work. The next drive is ' +
        'planned for the last week of March, and the department has asked for 200 more volunteers.' },
  { id: 'd7', title: 'Monthly report of a cooperative bank', text:
        'The District Central Cooperative Bank, Nandipur, has released its report for the month of September. Deposits rose ' +
        'by Rs. 14.6 crore during the month to reach Rs. 1,186.4 crore, while loans grew by Rs. 9.2 crore to Rs. 824.7 crore. ' +
        'The bank\'s ratio of loans to deposits now stands at 69.5 per cent, against 67.8 per cent a year ago.\n' +
        'Of the total loans, Rs. 512.3 crore are crop loans to farmers, given through 214 primary agricultural credit ' +
        'societies. Another Rs. 128.6 crore has been lent for dairy, poultry and fisheries, Rs. 96.4 crore to self-help ' +
        'groups and Rs. 87.4 crore for housing, small businesses and education. The bank opened 3,862 new savings accounts in ' +
        'September, of which 2,145 were for women.\n' +
        'Repayment of crop loans was 91.2 per cent for the year ending in June, up from 87.6 per cent the year before. Loans ' +
        'that are more than 90 days overdue fell to Rs. 41.8 crore, or 5.07 per cent of all loans. The managing director said ' +
        'that the bank had settled 1,268 old cases through a one-time settlement scheme, recovering Rs. 6.3 crore that had ' +
        'been treated as lost. Recovery from the 3 hilly branches was the weakest, at 78.4 per cent, and the bank has sent a ' +
        'special team there. The number of willful defaulters has fallen from 412 to 236 in a year, and cases against 58 of ' +
        'them are being heard in court.\n' +
        'The bank has 46 branches and 18 cash machines, and it plans to add 6 branches and 10 machines by March, mostly in ' +
        'the hilly blocks where people now travel up to 30 kilometres to reach a branch. Mobile banking was used by 28,410 ' +
        'customers in September, nearly double the number of a year ago.\n' +
        'Income from interest during the six months to September was Rs. 61.8 crore, and expenses, including interest paid to ' +
        'depositors, were Rs. 54.2 crore. The bank\'s capital and reserves stand at Rs. 104.6 crore, and its capital adequacy ' +
        'ratio is 11.9 per cent, above the 9 per cent required by the regulator. Staff strength is 612, of whom 148 are ' +
        'women.\n' +
        'The board of directors has approved a dividend of 8 per cent for members for the year 2025-26. Members may collect ' +
        'it from their society or have it credited to their savings account by giving a letter to the branch before 15 ' +
        'November.' },
  { id: 'd8', title: 'Power connections in villages', text:
        'The electricity distribution company has given 18,760 new connections to households in the villages of the district ' +
        'between April and September, against a target of 20,000 for the half year. The figures were placed before the ' +
        'district electricity committee at its meeting on Wednesday. The company says that it will meet the full year\'s ' +
        'target of 40,000 connections by March.\n' +
        'Of the new connections, 11,240 were given free of charge to families below the poverty line under a state scheme, ' +
        'and 7,520 to other households, who paid a fee of Rs. 1,250 each. In 312 villages, the company had to set up new ' +
        'transformers and lay 486 kilometres of new lines before connections could be given. Work is still going on in 41 ' +
        'villages, mostly in the forest areas of Bhimpur block. The cost of this work came to Rs. 46.8 crore, of which 75 per ' +
        'cent was met by the central government. About 3,900 poles still have to be put up in the forest villages, where ' +
        'permission from the forest department is needed for each line.\n' +
        'Complaints about power supply fell by 18 per cent compared with the same months last year. The company has opened 24 ' +
        'new complaint centres in the villages, and the average time taken to restore supply after a fault has come down from ' +
        '9.4 hours to 5.1 hours. However, members of the committee pointed out that supply to some villages is still cut for ' +
        'long hours in the evening, when it is most needed.\n' +
        'The company also reported that 2,186 meters were found to have been tampered with during checks, and fines of Rs. ' +
        '74.3 lakh were collected. A further 9,480 meters that had stopped working were replaced at no cost to the consumer. ' +
        'Bills are now sent by text message to 61 per cent of rural consumers.\n' +
        'The company\'s report also gave figures for agricultural pumps. A total of 2,914 new pump connections were given in ' +
        'the half year, against 4,860 applications pending on 1 April, and 1,430 farmers have been told to wait until new ' +
        'feeders are built. Pumps receive power in two blocks of 4 hours each, one by day and one by night, changing every ' +
        'week.\n' +
        'The committee asked the company to give a list of villages where supply is less than 16 hours a day, and to present ' +
        'a plan for each of them at the next meeting, to be held on 10 January.' },
  { id: 'd9', title: 'Admissions to the polytechnic', text:
        'The government polytechnic at Rampura received 4,926 applications for 840 seats in its eight diploma courses this ' +
        'year, nearly six applications for every seat. Admissions were made on the basis of an entrance test held on 14 June, ' +
        'in which 4,312 candidates appeared. Classes began on 1 August, and all seats have now been filled. The cut-off rank ' +
        'for computer engineering was 412, and for civil engineering 2,860. A second list was published on 22 July for 64 ' +
        'seats left vacant after the first round.\n' +
        'The most popular course was computer engineering, with 1,248 applications for 120 seats, followed by electrical ' +
        'engineering with 1,036 applications for 120 seats. Mechanical engineering received 812 applications for 180 seats, ' +
        'civil engineering 694 for 180, and electronics 520 for 60. The new course in renewable energy, started this year ' +
        'with 60 seats, drew 318 applications, more than the college had expected.\n' +
        'Girls make up 27.4 per cent of the students admitted, up from 19.8 per cent four years ago. The college has added ' +
        '120 beds to its girls\' hostel to meet the demand, and runs a free bus from the town to the campus every morning and ' +
        'evening. Of the students admitted, 38 per cent come from villages and 46 per cent are the first in their families to ' +
        'study after school.\n' +
        'Fees for the three-year diploma are Rs. 9,500 a year, and students from families with an income of less than Rs. 2.5 ' +
        'lakh a year can get a full refund of their fees from the state. Last year, 612 students received this help. The ' +
        'college also has a loan scheme with a nationalised bank for books and tools.\n' +
        'The college has 112 teachers, of whom 68 have a master\'s degree in engineering and 9 a doctorate. Its workshops were ' +
        'rebuilt last year at a cost of Rs. 3.4 crore, and they now have 46 machines, including 6 that are controlled by ' +
        'computer. Students spend 18 weeks of their final year in training at factories and offices, and receive a monthly ' +
        'stipend of Rs. 5,000 during that time.\n' +
        'The principal said that 81 per cent of last year\'s final year students found jobs or places for further study within ' +
        'six months. Companies from 34 cities visited the campus to hire students. The next round of campus interviews will ' +
        'be held in February.' },
  { id: 'd10', title: 'Claims under crop insurance', text:
        'The crop insurance scheme for the kharif season has paid claims of Rs. 86.4 crore to 1,12,640 farmers in the ' +
        'district, the agriculture department said in its report for December. The claims followed heavy rain in the last ' +
        'week of September, which flattened paddy and soybean crops in 214 villages just before they were ready to be ' +
        'harvested.\n' +
        'A total of 2,48,300 farmers had insured their crops for the season, covering 3,26,400 hectares, and the premium paid ' +
        'by farmers came to Rs. 14.7 crore. The state and central governments paid a further Rs. 62.1 crore as their share of ' +
        'the premium. Claims were settled on the basis of crop cutting experiments carried out in 1,824 plots, which showed ' +
        'losses of 30 to 70 per cent in the worst affected villages.\n' +
        'The average claim was Rs. 7,670 per farmer, but the amounts varied widely. Small farmers in Hasanpur block, where ' +
        'the damage was heaviest, received up to Rs. 32,000 each, while those in the western blocks, which were hardly ' +
        'affected, received little or nothing. All payments were made directly into bank accounts, and 96.8 per cent had been ' +
        'credited by 20 December.\n' +
        'The report also lists 3,612 claims that are still pending, mostly because of errors in bank account numbers or in ' +
        'the area of land shown in the insurance form. Farmers whose claims are held up can check the status of their claim ' +
        'at the agriculture office in their block or at any common service centre, and correct the details there. Claims of ' +
        'less than Rs. 1,000 were raised to that amount, as the scheme lays down.\n' +
        'Insurance companies sent 186 teams to the affected villages within 72 hours of the rain, as the scheme requires. ' +
        'Farmers whose fields were damaged by local events, such as hail or a fire, were asked to report the loss within 72 ' +
        'hours on a toll-free number or a mobile app; 14,826 such reports were received, and 12,940 of them have been ' +
        'settled. The average time taken to pay a claim fell to 41 days from 63 days last year. Forms are available at every ' +
        'bank.\n' +
        'The department has asked banks to remind farmers that the last date to insure crops for the rabi season is 31 ' +
        'December. The premium for wheat is 1.5 per cent of the sum insured, and for mustard and gram it is the same.' },
  { id: 'd11', title: 'Changes in railway reservation', text:
        'The railway division has announced several changes in the reservation of seats on trains starting from or passing ' +
        'through its 46 stations, which will come into force from 1 March. The changes follow a review of complaints received ' +
        'over the last year, of which 6,214 concerned reservation, the largest single category.\n' +
        'Advance booking will now open 60 days before the date of the journey, not counting the day of the journey, instead ' +
        'of 120 days as at present. The division says that the long booking period led to a large number of cancellations, ' +
        'and that more than 23 per cent of tickets booked more than two months in advance were cancelled. Tickets already ' +
        'booked for journeys after 1 March will remain valid.\n' +
        'Tatkal booking for air-conditioned classes will open at 10 a.m. and for other classes at 11 a.m. on the day before ' +
        'the journey. The number of tatkal seats on 18 trains that are always full has been raised by 10 per cent. Senior ' +
        'citizens, pregnant women and passengers with disabilities will continue to get lower berths where available, and 6 ' +
        'lower berths in each sleeper coach have been kept aside for them. The waiting list for each train will be shown at ' +
        'the counter and on the website, and confirmed passengers will receive a message 4 hours before departure. Charges ' +
        'for cancelling a confirmed ticket remain unchanged.\n' +
        'Reservation counters at Devgarh, Rampura and Sonpur will remain open from 8 a.m. to 8 p.m., and counters at the ' +
        'smaller stations from 8 a.m. to 2 p.m. Refunds for cancelled tickets bought at a counter can be claimed at any ' +
        'counter in the country, on showing the ticket and a proof of identity.\n' +
        'The division has also decided to open 12 new ticket machines at its larger stations, each able to issue unreserved ' +
        'and platform tickets, and to start a counter for passengers with disabilities at Devgarh. In the year 2025-26, the ' +
        'division sold 1.86 crore reserved tickets, of which 74.3 per cent were booked online, and earned Rs. 642.8 crore ' +
        'from passenger traffic.\n' +
        'Passengers may send suggestions to the division\'s commercial office by 15 February, quoting reference number ' +
        'DRM/C/RES/2026/41. The changes will be reviewed after six months, and the results will be announced at the stations ' +
        'and in the local papers.' },
  { id: 'd12', title: 'A count of street vendors', text:
        'The municipal corporation has completed a count of street vendors in the city, the first since 2017, and has found ' +
        '9,842 of them working in its 48 wards. The count was carried out by a team of 120 surveyors between 1 and 30 ' +
        'November, and each vendor was photographed and asked to give proof of identity and the place where he or she usually ' +
        'trades.\n' +
        'Fruit and vegetable sellers make up the largest group, with 3,916 vendors, followed by sellers of cooked food and ' +
        'snacks with 2,104, and sellers of clothes, shoes and household goods with 1,872. There are 846 tea stalls, 612 ' +
        'cobblers and tailors, and 492 vendors of flowers and items used in worship. Women account for 28.6 per cent of all ' +
        'vendors, and 71 per cent of vendors have been working in the same place for more than five years.\n' +
        'The count found that 6,410 vendors work in markets and on roads that the corporation has marked as vending zones, ' +
        'while 3,432 work in places where vending is not allowed, such as near hospitals, schools and busy crossings. The ' +
        'corporation plans to move these vendors to nearby zones over the next year, after talking to them and to the ' +
        'vendors\' unions. Of the 3,432 vendors outside the zones, 1,124 trade near the 3 main hospitals and 806 near schools ' +
        'and colleges. A further 412 sell from carts on the main road, where they block the traffic at peak hours.\n' +
        'Every vendor counted will receive an identity card and a certificate of vending, which will protect him or her from ' +
        'being moved without notice. The yearly fee for the certificate will be Rs. 600 in the main markets and Rs. 300 in ' +
        'other areas. Vendors will also be able to take a loan of up to Rs. 50,000 from a bank under a government scheme.\n' +
        'The average vendor works 10.4 hours a day and 6 days a week. Most said they earn between Rs. 300 and Rs. 700 on a ' +
        'normal day, and that their income falls by about a third in the rainy months. More than 64 per cent of vendors ' +
        'borrow money to buy their stock, and 2,280 of them said they had borrowed from money lenders at rates of interest ' +
        'above 5 per cent a month.\n' +
        'Vendors who were missed during the count may apply at their ward office before 31 January with a photograph and ' +
        'proof that they have been trading in the city before 1 November.' },
  { id: 'd13', title: 'Outpatients at the district hospital', text:
        'The district hospital at Devgarh treated 4,86,240 outpatients in the year 2025-26, an average of 1,598 on each of ' +
        'the 304 working days. The figure is 11.2 per cent higher than in the previous year, and the hospital\'s annual report ' +
        'says that the rise has put heavy pressure on its doctors, its pharmacy and its waiting areas, which were built for ' +
        'about 900 patients a day.\n' +
        'General medicine saw the most patients, 1,42,800, followed by children\'s diseases with 76,420, eye diseases with ' +
        '58,310 and bone and joint problems with 51,960. The department of obstetrics and gynaecology saw 47,280 women and ' +
        'conducted 9,846 deliveries, of which 2,214 were by caesarean section. The dental clinic, opened only last year, has ' +
        'already treated 18,650 patients.\n' +
        'The busiest days are Monday and Tuesday, when patients from distant villages arrive after the weekend. On these ' +
        'days, the queue at the registration counter often begins before 7 a.m., although the counter opens at 8. To cut the ' +
        'waiting time, the hospital has opened 4 more counters and started registration by phone, which 22,480 patients used ' +
        'in the last three months of the year.\n' +
        'The pharmacy gave out free medicines to 92 per cent of patients. It stocks 412 kinds of medicines, but the report ' +
        'admits that 38 of them ran out at least once during the year, mostly in July and August, when fever cases rise ' +
        'sharply. The hospital has asked the state to supply these medicines every month instead of every quarter. A separate ' +
        'counter for patients above 60 years of age, opened in January, served 14,860 people in its first quarter. Emergency ' +
        'cases rose to 38,420, of which 9,116 were road accidents and 4,380 were cases of poisoning, snake bite or burns.\n' +
        'Laboratory tests rose to 7,64,300, and the hospital\'s new machines now give the results of most blood tests within 4 ' +
        'hours. X-rays were taken of 61,480 patients and ultrasound scans of 28,920. A second CT scanner, costing Rs. 3.8 ' +
        'crore, will be installed in April.\n' +
        'The report ends with a request for 26 more doctors and 54 more nurses, and for a new outpatient block of 3,200 ' +
        'square metres on the land beside the main gate. The proposal has been sent to the health department for approval.' },
  { id: 'd14', title: 'Revised pay for contract staff', text:
        'The state government has revised the monthly pay of staff working on contract in government offices, hospitals and ' +
        'schools, with effect from 1 April. The order covers about 1,46,000 workers across the state, including 6,812 in this ' +
        'district, and raises their pay by between 12 and 20 per cent. The new rates will be paid with the salary for April, ' +
        'and arrears are not due.\n' +
        'Under the order, data entry operators will now receive Rs. 18,500 a month instead of Rs. 15,800, and computer ' +
        'operators with a diploma Rs. 21,200 instead of Rs. 18,000. Office assistants will get Rs. 16,400, drivers Rs. 17,600 ' +
        'and security guards Rs. 14,200. Staff nurses on contract will receive Rs. 26,800, and laboratory technicians Rs. ' +
        '22,900. Each worker will also get a yearly increase of 3 per cent on completing twelve months of service. Peons and ' +
        'cleaners, who were paid Rs. 11,800, will now receive Rs. 13,500, the largest increase in percentage terms. Workers ' +
        'in the hill blocks will get a further allowance of Rs. 800 a month.\n' +
        'The order also lays down conditions of work. Contract staff will be allowed 12 days of casual leave and 10 days of ' +
        'medical leave in a year, and women will receive 26 weeks of maternity leave with full pay. Provident fund will be ' +
        'deducted at 12 per cent of pay, with an equal amount added by the employer. No worker may be asked to work more than ' +
        '48 hours in a week without extra pay.\n' +
        'Agencies that supply contract workers to government offices must now pay them by the 7th of each month and directly ' +
        'into their bank accounts. An agency that pays late or deducts any amount not allowed by the order may have its ' +
        'contract cancelled. In the last year, 214 complaints about late or short payment were received in the district ' +
        'alone.\n' +
        'The cost of the revision to the state is estimated at Rs. 412 crore a year. In this district, the extra cost will be ' +
        'about Rs. 15.6 crore, which will be met from the budgets of the departments concerned.\n' +
        'Workers who believe that they have not been paid at the new rate may write to the district labour officer, giving ' +
        'their name, office and the amount received. Every complaint will be examined within 30 days. Replies will be sent by ' +
        'post and by text message.' },
  { id: 'd15', title: 'Rainfall and the reservoirs', text:
        'The district received 842.6 millimetres of rain between 1 June and 30 September, which is 6.8 per cent below the ' +
        'average of 904 millimetres for these months. July was the wettest month, with 318.4 millimetres, while August was ' +
        'unusually dry, receiving only 171.2 millimetres against an average of 286. The rain in September, 214.9 millimetres, ' +
        'came mostly in the last ten days.\n' +
        'The fall was not even across the district. Bhimpur block in the hills received 1,126 millimetres, 14 per cent above ' +
        'average, while Hasanpur block in the plains received only 618 millimetres, 27 per cent below. Of the district\'s 486 ' +
        'villages, 92 received less than 70 per cent of their usual rain, and the revenue department has begun a survey of ' +
        'crop damage in these villages. Rain fell on 47 days in the season, against an average of 56, and on 9 of those days ' +
        'more than 50 millimetres fell in a single day, causing local flooding in the town.\n' +
        'The three major reservoirs that supply drinking water and irrigation to the district now hold 71.4 per cent of their ' +
        'full capacity, against 84.2 per cent at the same time last year. The Kalinadi dam is 88 per cent full, the Sonpur ' +
        'tank 64 per cent and the Ramsagar lake only 52 per cent. Water from Ramsagar will therefore be given only for ' +
        'drinking until the next monsoon.\n' +
        'The irrigation department has drawn up a plan for the rabi season. Canals from the Kalinadi dam will run for 4 turns ' +
        'of 15 days each between November and February, enough for wheat on about 46,000 hectares. Farmers in the Ramsagar ' +
        'command area, about 12,800 hectares, have been advised to sow crops that need less water, such as gram and mustard.\n' +
        'Ground water levels, measured in 140 wells in October, were on average 1.4 metres lower than a year ago. In 23 ' +
        'villages, the level has fallen by more than 3 metres, and the department has asked these villages not to dig new ' +
        'tube wells until the level recovers.\n' +
        'Tankers will be kept ready for villages where hand pumps run dry in summer. The district has hired 64 tankers for ' +
        'the season and set aside Rs. 2.6 crore for drinking water supply in an emergency. The district has also asked for ' +
        'Rs. 9.4 crore from the state for repairs to 112 village ponds before the next monsoon.' },
  { id: 'd16', title: 'Tender for road repairs', text:
        'The executive engineer, Public Works Department, Division No. 2, Rampura, invites sealed tenders from registered ' +
        'contractors of class A and class B for the repair of 14 district roads with a total length of 86.4 kilometres. The ' +
        'estimated cost of the work is Rs. 18.72 crore, and the work must be completed within 9 months of the date on which ' +
        'the order to start is given.\n' +
        'The work has been divided into 4 packages. Package 1 covers the Rampura to Hasanpur road, 24.6 kilometres, at an ' +
        'estimated cost of Rs. 5.84 crore. Package 2 covers 3 roads in Sonpur block, 21.2 kilometres, at Rs. 4.36 crore. ' +
        'Package 3 covers 5 roads near the industrial area, 19.8 kilometres, at Rs. 4.92 crore, and Package 4 covers 5 ' +
        'village roads in Bhimpur block, 20.8 kilometres, at Rs. 3.60 crore. A contractor may bid for one or more packages. ' +
        'The roads to be repaired carry an average of 4,200 vehicles a day, and 3 of them lead to the district\'s main grain ' +
        'markets. Work on each road must be finished before 15 June, so that it is not damaged by the first rains.\n' +
        'Each bid must be accompanied by earnest money of 2 per cent of the estimated cost of the package, paid by demand ' +
        'draft or bank guarantee in favour of the executive engineer. Bidders must show that they have completed at least 2 ' +
        'road works of similar size in the last 5 years, and that their average yearly turnover in the last 3 years was not ' +
        'less than Rs. 6 crore.\n' +
        'Tender documents can be downloaded from the state\'s tender website from 2 February to 20 February, on payment of a ' +
        'fee of Rs. 5,000 for each package. A meeting to answer questions from bidders will be held at the division office on ' +
        '9 February at 11 a.m. Bids must be uploaded by 5 p.m. on 23 February and will be opened at 3 p.m. on 25 February.\n' +
        'The contractor who wins a package must keep the road in good condition for 3 years after the work is completed, and ' +
        '5 per cent of the payment will be held back until the end of that period. Quality will be checked by a third party ' +
        'at every stage.\n' +
        'The department reserves the right to accept or reject any bid without giving reasons. Further details can be ' +
        'obtained from the office of the executive engineer on any working day between 10 a.m. and 5 p.m.' },
  { id: 'd17', title: 'Scholarships for students', text:
        'The social welfare department has paid scholarships of Rs. 42.86 crore to 61,740 students in the district for the ' +
        'year 2025-26, the largest amount ever paid in a single year. The money was credited directly to the students\' bank ' +
        'accounts in two parts, in October and in February. The department says that 98.4 per cent of eligible applications ' +
        'were approved, against 91.2 per cent last year.\n' +
        'Of the students who received scholarships, 18,920 were in classes 9 and 10, 21,460 in classes 11 and 12, 16,880 in ' +
        'degree courses and 4,480 in professional courses such as engineering, medicine, law and nursing. Girls made up 54.6 ' +
        'per cent of all students who were paid. The average amount paid to a student in a professional course was Rs. ' +
        '28,400, and to a student in class 9 or 10, Rs. 3,500. Students in hostels received a further Rs. 1,200 a month for ' +
        'food and lodging, and 8,640 such students were paid in all. The department also paid Rs. 2.8 crore for the fees of ' +
        '1,940 students in private colleges.\n' +
        'To be eligible, a student must come from a family whose income is less than Rs. 2.5 lakh a year and must have ' +
        'attended at least 75 per cent of classes. This year, for the first time, applications were checked against the ' +
        'records of schools and colleges by computer, which helped to find 1,286 cases in which the same student had applied ' +
        'twice, or a student who had left the course was still on the list.\n' +
        'The department rejected 1,014 applications because the income certificate had expired or the bank account was not ' +
        'linked to the student\'s identity number. These students were sent messages and given 30 days to correct their ' +
        'papers, and 742 of them did so and were paid in the second part.\n' +
        'Applications for 2026-27 will open on 1 July and close on 31 October. Students must apply online, and schools and ' +
        'colleges must verify each application within 15 days. A help desk will be set up in every block office in July to ' +
        'help students who have no access to a computer.\n' +
        'The district social welfare officer has asked heads of institutions to make sure that no eligible student is left ' +
        'out, particularly girls in the first year of college and students from remote villages. Results of checks will be ' +
        'shared.' },
  { id: 'd18', title: 'Annual report of the milk union', text:
        'The district cooperative milk union collected an average of 2,46,800 litres of milk a day in 2025-26 from 1,184 ' +
        'village societies, an increase of 9.6 per cent over the previous year. The union paid its members Rs. 486.3 crore ' +
        'for the year, at an average price of Rs. 41.20 a litre for cow\'s milk and Rs. 54.80 a litre for buffalo milk. ' +
        'Payments were made every ten days directly into the members\' bank accounts.\n' +
        'The union has 1,42,600 members, of whom 61,280 are women. In 312 villages, the society is run entirely by women, and ' +
        'these societies supplied 29 per cent of the milk collected. The chairman said that the money from milk has become ' +
        'the main source of cash income for many small farmers and landless families, especially in the dry blocks where ' +
        'crops are uncertain. The number of members rose by 8,420 in the year, and 46 new village societies were registered, ' +
        'most of them in Bhimpur and Hasanpur blocks. Each society has a testing machine that measures the fat in every ' +
        'sample, and the result is shown to the farmer on a screen.\n' +
        'Of the milk collected, 58 per cent was sold as packed milk in 4 cities, 21 per cent was made into curd, butter milk ' +
        'and sweets, and the rest was turned into milk powder and butter. The union\'s new plant at Sonpur, which cost Rs. 74 ' +
        'crore, can process 3 lakh litres a day and began working in October. Sales of all products came to Rs. 612.4 crore, ' +
        'and the union made a profit of Rs. 18.6 crore.\n' +
        'The union runs 46 veterinary centres and sent doctors to 1,03,400 animals during the year. It gave 2,86,000 doses of ' +
        'cattle feed at a subsidised price and arranged artificial insemination for 64,200 cows and buffaloes. Insurance was ' +
        'taken for 38,600 animals, and claims of Rs. 2.4 crore were paid for 1,926 animals that died.\n' +
        'From the profit, the union will pay a bonus of Rs. 1.10 for every litre supplied by members during the year. The ' +
        'bonus will be credited before Diwali. The union has also decided to raise the price of milk by Rs. 1 a litre from 1 ' +
        'November.\n' +
        'Members may see the full accounts at their village society, and may raise questions at the annual general meeting to ' +
        'be held on 28 September at the union\'s head office. Members are welcome to bring guests.' },
  { id: 'd19', title: 'Traffic fines collected', text:
        'The traffic police of the district collected fines of Rs. 3.86 crore in the year ending 31 March, from 1,46,280 ' +
        'challans issued for breaking traffic rules. The number of challans is 14.2 per cent higher than in the previous ' +
        'year, but the amount collected rose only 6.1 per cent, because more fines were for smaller offences, the police said ' +
        'in a statement on Monday.\n' +
        'Riding a two-wheeler without a helmet was the most common offence, with 58,420 challans and fines of Rs. 58.4 lakh. ' +
        'Driving without a seat belt accounted for 21,610 challans, using a mobile phone while driving for 9,840, and jumping ' +
        'a red light for 12,380. There were 3,412 challans for drunken driving, and in these cases the courts imposed fines ' +
        'of Rs. 62.8 lakh and suspended 2,108 driving licences. Of the challans for drunken driving, 2,940 were issued ' +
        'between 9 p.m. and 2 a.m., and 1,812 of the drivers caught were below 30 years of age. The police checked 1,86,400 ' +
        'drivers with breath analysers during the year.\n' +
        'Overloaded trucks and buses were fined Rs. 94.6 lakh in 4,860 cases, the largest amount for any single offence. ' +
        'Vehicles without valid insurance were fined in 6,214 cases, and those without a pollution certificate in 11,960. The ' +
        'police also seized 1,284 vehicles that had no registration papers, of which 1,036 were later released after the ' +
        'owners paid fines and produced the papers.\n' +
        'Cameras installed at 18 crossings in the city in July recorded 26,430 offences, and challans for these were sent by ' +
        'post and text message to the owners of the vehicles. About 61 per cent of these have been paid so far. A further 34 ' +
        'cameras will be installed by December, at a cost of Rs. 4.2 crore.\n' +
        'The police say that the number of deaths in road accidents fell from 241 to 219 during the year, and the number of ' +
        'people injured from 812 to 746. They believe that stricter checking, particularly of helmets and drunken driving, ' +
        'played a part in this fall. Most of the cameras will be on the bypass.\n' +
        'Challans can be paid online, at any police station or at the traffic office near the collectorate. A challan not ' +
        'paid within 60 days is sent to the court, where the fine may be higher. Receipts are sent by text message within an ' +
        'hour of payment.' },
  { id: 'd20', title: 'Allotment of houses', text:
        'The housing board has allotted 2,412 houses in its new colony at Lalganj to applicants selected by a computerised ' +
        'draw held on 14 March in the presence of the district collector. The board had received 18,640 applications for the ' +
        'houses, which were offered under 3 schemes for families with low and middle incomes. Letters of allotment will be ' +
        'sent to the selected applicants by 15 April.\n' +
        'Of the houses allotted, 1,206 are one-room flats of 32 square metres for families with an income of less than Rs. 3 ' +
        'lakh a year, priced at Rs. 6.4 lakh each. Another 804 are two-room flats of 52 square metres for families earning ' +
        'between Rs. 3 lakh and Rs. 6 lakh, priced at Rs. 14.8 lakh, and 402 are three-room flats of 78 square metres for ' +
        'families earning up to Rs. 12 lakh, priced at Rs. 26.5 lakh. Each flat will have a kitchen, a bathroom and a ' +
        'balcony, and the colony will have a school, a health centre, 3 parks and a market of 64 shops.\n' +
        'Under the rules, 5 per cent of the houses in each scheme were kept for persons with disabilities, 5 per cent for ' +
        'ex-servicemen and 2 per cent for families of those who died while serving in the armed forces. Houses on the ground ' +
        'floor were given first to applicants above 60 years of age and to persons with disabilities. In all, 46.2 per cent ' +
        'of the houses were allotted in the names of women, alone or jointly with their husbands.\n' +
        'Families in the lowest income group will receive a subsidy of Rs. 2.5 lakh from the central government, and the rest ' +
        'of the price can be paid in monthly instalments over 15 years. Banks have set up counters at the board\'s office to ' +
        'process home loans for the other two groups, and 9 banks have agreed to give loans at special rates.\n' +
        'Allottees must pay 10 per cent of the price within 45 days of receiving the letter. Those who fail to pay will lose ' +
        'the allotment, and the house will go to the next person on the waiting list, which has 1,860 names.\n' +
        'Possession will be given from 1 October, once water, electricity and roads are complete. The board has warned ' +
        'applicants not to pay any money to agents who promise to arrange an allotment, since all allotments were made by ' +
        'draw. Complaints can be made on the board\'s helpline.' },
  { id: 'd21', title: 'Tax collection in a municipality', text:
        'The municipal council of Hariganj collected Rs. 48.62 crore in taxes and fees in the year 2025-26, against a target ' +
        'of Rs. 52 crore, its finance committee was told on Friday. The collection was 13.4 per cent higher than in the ' +
        'previous year, mainly because property tax was paid online for the first time and the council surveyed 6,840 ' +
        'properties that had never been taxed.\n' +
        'Property tax brought in Rs. 31.48 crore from 58,620 properties, of which 51,240 are houses, 6,180 are shops and ' +
        '1,200 are factories, hotels and other large buildings. The council offered a rebate of 5 per cent to those who paid ' +
        'by 31 July, and 22,860 owners took it. Online payments made up 64 per cent of the amount collected, compared with 18 ' +
        'per cent two years ago. The survey of untaxed properties, carried out by 46 staff over 4 months, found that 1,214 ' +
        'houses had added floors without permission and 682 shops were registered as houses. These owners will pay tax at the ' +
        'correct rate from April, along with a penalty of Rs. 500.\n' +
        'Water charges brought in Rs. 7.86 crore, advertisement fees Rs. 2.12 crore and licence fees from traders Rs. 1.94 ' +
        'crore. The council also earned Rs. 3.64 crore in rent from its 412 shops and 3 marriage halls, and Rs. 1.58 crore in ' +
        'fees for building plans. Fines for building without permission came to Rs. 0.84 crore.\n' +
        'Dues of Rs. 18.6 crore are still pending, some of them for more than 5 years. Of this, Rs. 7.2 crore is owed by 46 ' +
        'government offices, which the council has asked the district collector to settle. Notices have been sent to 3,412 ' +
        'private owners with dues of more than Rs. 10,000, and the council has warned that their water connections may be cut ' +
        'if they do not pay within 30 days.\n' +
        'The committee approved a plan to send each property owner a bill showing the tax due, the date by which it must be ' +
        'paid and the rebate for early payment, by text message as well as by post. Owners will also be able to check their ' +
        'dues on the council\'s website using the property number.\n' +
        'The chairman said that the money collected would be used to repair roads, clean drains and extend water supply to ' +
        'the new colonies on the edge of the town. The council also plans to open 2 more tax counters.' },
  { id: 'd22', title: 'Arrangements at examination centres', text:
        'The board of secondary education has made arrangements for 1,86,420 candidates who will appear in the class 10 and ' +
        'class 12 examinations in the district from 2 March to 28 March. Of these, 1,04,860 are in class 10 and 81,560 in ' +
        'class 12. The examinations will be held at 412 centres in 6 blocks, of which 286 are government schools and 126 are ' +
        'private schools.\n' +
        'Each centre will have a centre superintendent, an assistant superintendent and one invigilator for every 24 ' +
        'candidates. In all, 9,840 teachers have been given examination duty. Question papers will be stored in 18 police ' +
        'stations and taken to the centres each morning in sealed boxes, under armed guard, at least one hour before the ' +
        'examination begins at 10 a.m.\n' +
        'The board has declared 34 centres sensitive because of cheating in earlier years. These centres will have ' +
        'closed-circuit cameras in every room and at the gate, connected to a control room at the district education office. ' +
        'Flying squads of 3 officers each will visit centres without warning, and 46 such squads have been formed for the ' +
        'district. Answer books will be collected at the end of each day and sent to 6 evaluation centres, where 2,860 ' +
        'teachers will check them between 4 April and 25 April. Results are expected in the second week of May.\n' +
        'Candidates must reach the centre by 9.30 a.m. and carry their admit card and a proof of identity. Mobile phones, ' +
        'calculators and watches that can store data are not allowed inside. Drinking water and toilets will be available at ' +
        'every centre, and candidates with disabilities will be given an extra 20 minutes for each hour of the examination ' +
        'and, where needed, a writer.\n' +
        'The transport corporation will run 64 extra buses on routes where centres are far from villages, and students will ' +
        'travel free on these buses on showing their admit card. The electricity company has been asked not to cut power ' +
        'between 9 a.m. and 2 p.m. on examination days. Water will be provided at every stop.\n' +
        'A helpline will work from 8 a.m. to 6 p.m. throughout the examinations. Parents and students may call it to report ' +
        'any problem at a centre or to ask about the timetable. Calls will be answered in Hindi and English, and the number ' +
        'is printed on every admit card.' },
  { id: 'd23', title: 'Fish production in the district', text:
        'Fish production in the district rose to 38,420 tonnes in 2025-26, an increase of 12.6 per cent over the previous ' +
        'year, according to the annual report of the fisheries department. Ponds and tanks in the villages produced 24,860 ' +
        'tonnes, the two large reservoirs 9,140 tonnes and the rivers 4,420 tonnes. The value of the catch at the landing ' +
        'centres was estimated at Rs. 486 crore, and about 31,600 families depend on fishing for all or part of their income.\n' +
        'The rise came mainly from village ponds, where the department has encouraged farmers to stock better kinds of fish ' +
        'and to feed them properly. In 2025-26, it supplied 4.6 crore fish seed at a subsidised price to 6,214 pond owners, ' +
        'and gave training to 3,180 of them in 82 short courses held in the blocks. The average yield from a village pond ' +
        'rose from 2.8 tonnes to 3.4 tonnes per hectare, and the best farmers reported yields of more than 6 tonnes.\n' +
        'The department also helped 412 farmers to dig new ponds covering 286 hectares, paying 40 per cent of the cost for ' +
        'general farmers and 60 per cent for women and farmers from scheduled castes and tribes. A further 148 old ponds were ' +
        'cleaned and deepened under the rural employment scheme, giving 1,86,000 days of work to labourers during the dry ' +
        'months when there is little other work in the villages.\n' +
        'Fishermen\'s cooperative societies, of which there are 96 in the district with 18,420 members, were given 640 new ' +
        'boats and 2,860 nets during the year. The societies have the right to fish in the reservoirs on payment of a yearly ' +
        'fee, and they sold 7,980 tonnes of fish through 3 new markets with cold storage, built at a cost of Rs. 6.2 crore.\n' +
        'The report notes some problems. Fish died in large numbers in 34 ponds in May, when the water became too warm and ' +
        'the level of oxygen fell sharply, and the losses came to about Rs. 1.8 crore. The department has asked farmers to ' +
        'keep their ponds at least 1.5 metres deep in summer and to stop feeding the fish during very hot spells.\n' +
        'Next year, the department plans to start 6 hatcheries run by women\'s groups and to open a fish feed plant at Sonpur, ' +
        'which will produce 20 tonnes of feed a day and reduce the cost of feed for farmers by about 15 per cent.' },
  { id: 'd24', title: 'Stock at the government warehouse', text:
        'The state warehousing corporation\'s depot at Rampura held 64,820 tonnes of food grains on 30 September, the ' +
        'corporation\'s monthly report shows. Of this, 41,260 tonnes was wheat, 19,840 tonnes was rice and 3,720 tonnes was ' +
        'pulses and gram. The depot has a capacity of 75,000 tonnes in 28 covered godowns and 4 open platforms, so it was ' +
        '86.4 per cent full at the end of the month.\n' +
        'During September, the depot received 8,460 tonnes of rice from mills in the district and 2,140 tonnes of wheat from ' +
        'the central pool, and issued 11,280 tonnes to fair price shops under the public distribution system. Grain is sent ' +
        'to 1,186 fair price shops in 6 blocks by 74 trucks hired on contract, and each truck carries a seal that is checked ' +
        'at the shop before the bags are unloaded. Each fair price shop receives its stock in the first week of the month, ' +
        'and the shopkeeper must sign the delivery register and upload a photograph of the sealed truck.\n' +
        'The depot\'s records show that losses during storage were 0.12 per cent of the grain handled in the year, well within ' +
        'the limit of 0.25 per cent allowed by the rules. Stocks are fumigated every 90 days to keep out insects, and a ' +
        'sample from every stack is tested in the depot\'s laboratory each month. In June, 186 tonnes of wheat was found to ' +
        'have been damaged by rain that leaked through a broken roof, and the roof has since been replaced.\n' +
        'Grain kept on the open platforms is covered with black plastic sheets and placed on wooden frames to keep it off the ' +
        'ground. The corporation\'s aim is to move all grain into covered godowns, and 6 new godowns with a total capacity of ' +
        '15,000 tonnes are being built on the land behind the depot at a cost of Rs. 18.4 crore. They are expected to be ' +
        'ready in March.\n' +
        'The depot employs 112 permanent staff and 340 workers on contract, who load and unload trucks and stack the bags. ' +
        'Workers are paid by the number of bags they handle, and the rate was raised from Rs. 4.20 to Rs. 4.80 a bag in ' +
        'April.\n' +
        'The report also gives figures for the warehouses rented to private traders, which held 9,640 tonnes of cotton, ' +
        'mustard and soybean at the end of September. Traders paid rent of Rs. 31.8 lakh for the month. No stock was found ' +
        'short.' },
  { id: 'd25', title: 'Tourists in a hill town', text:
        'The hill town of Chandrakot received 6,84,200 tourists in 2025, the highest number in its history, according to ' +
        'figures released by the district tourism office. Of these, 6,52,860 were Indian visitors and 31,340 came from other ' +
        'countries. The number was 18.4 per cent higher than in 2024, and the busiest months were May and June, when the town ' +
        'received more than 2 lakh visitors between them.\n' +
        'Tourists spent an average of 2.6 nights in the town, and the tourism office estimates that they spent about Rs. 412 ' +
        'crore on hotels, food, transport and shopping. The town has 186 hotels and guest houses with a total of 4,860 rooms, ' +
        'and a further 612 rooms are offered in homes under a scheme that lets families rent out spare rooms to visitors ' +
        'after registering with the tourism office.\n' +
        'The rise in numbers has brought problems as well as money. On weekends in summer, traffic on the single road up to ' +
        'the town often stood still for hours, and the 3 parking lots, with space for 1,240 cars, were full by 10 a.m. The ' +
        'municipal board collected 412 tonnes of waste in May alone, more than twice its usual amount, and residents ' +
        'complained of water shortages as hotels drew heavily on the town\'s limited supply. The town\'s 24 restaurants and 140 ' +
        'food stalls have been asked to use steel plates instead of plastic.\n' +
        'The district administration has now decided to limit the number of private vehicles entering the town on weekends ' +
        'between April and June to 4,000 a day, with passes booked online. Shuttle buses will run every 15 minutes from a new ' +
        'parking ground at the foot of the hill, which can take 2,500 cars, and the fare will be Rs. 40 each way.\n' +
        'Hotels have been told to install systems to collect rainwater and to treat their waste water before letting it into ' +
        'the drains. Those with more than 20 rooms must do so by 31 March, and the others within a year. Plastic bottles of ' +
        'less than one litre will not be sold in the town from 1 April.\n' +
        'The tourism office is also trying to spread visitors more evenly through the year. It will hold a winter festival in ' +
        'December, offer discounts of 25 per cent on government guest houses from November to February, and promote walking ' +
        'trails to 14 villages in the hills around the town.' },
  { id: 'd26', title: 'The bus depot and its routes', text:
        'The state transport corporation\'s depot at Devgarh operates 186 buses on 74 routes, and its buses travelled 2.46 ' +
        'crore kilometres in 2025-26, carrying an average of 1,12,400 passengers a day. The depot earned Rs. 162.8 crore from ' +
        'fares and Rs. 4.6 crore from parcels and advertisements, and its expenses came to Rs. 171.2 crore, leaving a loss of ' +
        'Rs. 3.8 crore, less than half the loss of the previous year.\n' +
        'Of the 186 buses, 112 are ordinary buses, 46 are express buses, 20 are buses with air-conditioning and 8 are new ' +
        'electric buses that began running between Devgarh and Rampura in January. The average age of the fleet is 6.4 years, ' +
        'and 22 buses that are more than 10 years old will be replaced in the coming year. The depot has 412 drivers, 398 ' +
        'conductors and 146 mechanics and other staff. Each bus is cleaned every night and serviced after every 12,000 ' +
        'kilometres.\n' +
        'The busiest route is Devgarh to the state capital, a distance of 186 kilometres, with 48 trips a day in each ' +
        'direction. Village routes, which carry fewer passengers and often run at a loss, make up 41 of the 74 routes. The ' +
        'corporation keeps them running because, for many villages, the bus is the only way to reach the town for school, ' +
        'work, hospital visits and the weekly market. Night services run on 12 routes.\n' +
        'Buses ran on time on 87.4 per cent of trips, up from 81.2 per cent the year before, after the depot fitted every bus ' +
        'with a tracking device and set up a control room that watches all buses on a screen. Passengers can now see on their ' +
        'phones where their bus is and when it is likely to reach their stop. The number of trips cancelled because of ' +
        'breakdowns fell from 2,860 to 1,640.\n' +
        'Students travel at half fare, and girls studying in government schools and colleges travel free. During the year, ' +
        '18,620 students held passes, and the corporation received Rs. 7.4 crore from the state to make up for the fares it ' +
        'did not collect. Senior citizens above 65 years of age are entitled to a 40 per cent concession.\n' +
        'The depot plans to add 20 more electric buses next year, along with charging points at Devgarh, Rampura and Sonpur. ' +
        'It will also start 6 new routes to villages that now have no bus service at all.' },
  { id: 'd27', title: 'Public grievances in numbers', text:
        'The state\'s online public grievance system received 38,460 complaints from this district in the year ending 31 ' +
        'March, an increase of 21.4 per cent over the previous year. The district administration\'s annual review, presented ' +
        'on Tuesday, says that the rise reflects greater awareness of the system rather than worse service, since the number ' +
        'of complaints per thousand people is still below the average for the state.\n' +
        'Complaints about electricity were the most numerous, with 6,840 cases, followed by revenue matters such as land ' +
        'records and certificates with 5,920, police with 4,610, rural development with 4,180 and drinking water with 3,960. ' +
        'Health, education, food supply and municipal services each accounted for between 2,000 and 3,000 complaints. About ' +
        '18 per cent of all complaints were from women, and 6 per cent from people above 70 years of age.\n' +
        'Of the complaints received, 35,840, or 93.2 per cent, were disposed of during the year. The average time taken was ' +
        '19.4 days, against the target of 21 days. Electricity complaints were settled fastest, in an average of 8.6 days, ' +
        'and revenue complaints slowest, in 31.2 days. A total of 2,620 complaints were still pending on 31 March, of which ' +
        '486 were more than 3 months old.\n' +
        'When a complaint is closed, the person who made it receives a call from a call centre and is asked whether he or she ' +
        'is satisfied. Of the 28,410 people who answered, 71.6 per cent said that they were satisfied, 17.8 per cent were ' +
        'partly satisfied and 10.6 per cent were not satisfied. Complaints marked as not satisfied are reopened and examined ' +
        'by an officer one rank above the officer who first dealt with them.\n' +
        'The review found that 1,284 complaints had been closed without any real action, with replies such as "the matter is ' +
        'under consideration". The district collector has issued an order that such replies will not be accepted, and that an ' +
        'officer who closes a complaint without a decision may face disciplinary action.\n' +
        'The collector has also asked each department to study the 10 most common complaints it receives and to suggest ' +
        'changes in its rules or procedures that would stop them arising in the first place. The next review will be held in ' +
        'October.' },
  { id: 'd28', title: 'Pensions paid through banks', text:
        'The district treasury paid pensions of Rs. 1,286.4 crore to 48,620 pensioners in 2025-26 through 214 branches of 18 ' +
        'banks, according to the treasury\'s annual statement. Of the pensioners, 31,840 are retired employees of the state ' +
        'government, 12,460 are family pensioners, mostly widows of employees, and 4,320 receive pensions from the state\'s ' +
        'freedom fighters and other special schemes.\n' +
        'The average monthly pension paid to a retired employee was Rs. 24,860, and to a family pensioner Rs. 14,210. The ' +
        'highest single pension paid in the district was Rs. 1,12,400 a month, to a retired secretary to the government, and ' +
        'the lowest was Rs. 9,000, the minimum fixed by the rules. Arrears of Rs. 46.8 crore were paid during the year ' +
        'following the revision of pensions from 1 January, and the last of these were credited in August. Pensions are ' +
        'credited on the last working day of each month.\n' +
        'All pensioners must submit a life certificate in November every year to show that they are alive and entitled to ' +
        'continue receiving their pension. This year, 39,410 pensioners submitted the certificate online using a fingerprint ' +
        'or face scan, and 8,210 submitted it in person at their bank. Bank staff visited the homes of 486 pensioners who ' +
        'were too old or ill to travel, and the certificates of 514 pensioners had not been received by 31 December.\n' +
        'The treasury found that pensions had been credited to the accounts of 62 pensioners who had died, in some cases for ' +
        'more than a year. Banks have recovered Rs. 1.46 crore from these accounts, and the treasury has asked banks to ' +
        'report the death of a pensioner within 7 days of being told of it by the family.\n' +
        'Complaints from pensioners fell from 1,860 to 1,210, and 94.6 per cent of them were settled within 30 days. Most ' +
        'complaints concerned the wrong rate of dearness relief, the stopping of a pension for want of a life certificate, or ' +
        'delay in starting a family pension after the death of a pensioner.\n' +
        'The treasury officer has advised pensioners to keep their mobile numbers updated with their bank, so that they ' +
        'receive a message each month when their pension is credited and can report any problem at once. The treasury\'s ' +
        'helpline works on all working days.' },
  { id: 'd29', title: 'Results of skill training', text:
        'The district skill development centre trained 4,862 young people in 46 trades in the year 2025-26, and 3,418 of ' +
        'them, or 70.3 per cent, found jobs within 6 months of completing their course, according to the centre\'s annual ' +
        'report. The courses ran for 3 to 6 months and were free of charge; trainees also received a stipend of Rs. 1,500 a ' +
        'month to cover travel and food.\n' +
        'The most popular courses were for electricians, with 486 trainees, followed by computer operators with 412, tailors ' +
        'with 398, mobile phone repair with 362 and nursing assistants with 344. Courses for plumbers, welders, beauticians, ' +
        'drivers of heavy vehicles and workers in hotels and restaurants each had between 180 and 260 trainees. Women made up ' +
        '46.8 per cent of all trainees, and 2,214 trainees came from villages.\n' +
        'Placement rates varied widely between trades. Nursing assistants did best, with 91.6 per cent placed, followed by ' +
        'drivers with 86.4 per cent and electricians with 81.2 per cent. Tailoring had the lowest rate, 48.2 per cent, but ' +
        'the report notes that many tailoring trainees chose to work from home on their own account, and these were not ' +
        'counted as placed. The average starting salary of those placed was Rs. 13,860 a month. Every trainee also took a ' +
        'short course in spoken English and the use of computers. Those who left before finishing, 286 in all, mostly did so ' +
        'because they had found work.\n' +
        'The centre works with 186 employers in the district and in 4 nearby cities, who help to design the courses and ' +
        'promise to interview trainees who complete them. A job fair held in February was attended by 64 employers and 2,840 ' +
        'candidates, and 1,126 candidates received offer letters on the day.\n' +
        'Trainees who wish to start their own business can take a loan of up to Rs. 2 lakh under a government scheme, with ' +
        'the centre\'s certificate serving as proof of their skill. In 2025-26, 412 trainees took such loans, mainly to open ' +
        'repair shops, beauty parlours and tailoring units.\n' +
        'The centre plans to add courses in solar panel installation, repair of electric vehicles and the care of old people ' +
        'next year. Applications for the batches starting in July can be made at the centre or online from 1 June.' },
  { id: 'd30', title: 'Water supply hours by ward', text:
        'The municipal water works has published, for the first time, the hours of water supply in each of the town\'s 32 ' +
        'wards, along with the pressure at which water reaches the houses. The figures, collected over 3 months from meters ' +
        'fitted at 186 points in the network, show wide differences between wards, and the water works has promised to use ' +
        'them to make supply fairer.\n' +
        'Wards near the treatment plant, in the north of the town, receive water for an average of 4.6 hours a day, at good ' +
        'pressure. Wards in the south and east, at the end of the network, receive water for only 1.4 hours a day on average, ' +
        'and in 6 of them the pressure is so low that water does not reach the upper floors of houses without a pump. In ward ' +
        '27, residents received water for less than an hour on 41 of the 90 days studied.\n' +
        'The town\'s daily need is estimated at 48 million litres, but the treatment plant produces only 36 million litres, ' +
        'and about 30 per cent of that is lost through leaks and illegal connections before it reaches any house. The water ' +
        'works has identified 412 major leaks in the last year and repaired 286 of them, saving an estimated 2.4 million ' +
        'litres a day. In wards 3 and 4, by contrast, water flows for more than 5 hours, and residents admitted in a survey ' +
        'that they often leave taps open to fill tanks that are already full. Sixteen wards report water that looks muddy ' +
        'after rain.\n' +
        'From 1 January, supply will be arranged in a new way. The town will be divided into 8 zones, and each zone will ' +
        'receive water at a fixed time every day, announced in advance on the water works\' website and by text message to ' +
        'every consumer. Valves will be opened and closed by remote control from the main office, so that no zone receives ' +
        'water at the expense of another.\n' +
        'A new pipeline from the Kalinadi dam, costing Rs. 64 crore, will add 15 million litres a day when it is completed in ' +
        '2027. Until then, the water works will supply 46 tankers a day free of charge to the wards with the shortest hours.\n' +
        'Residents are asked to report leaks and low pressure on the water works\' helpline, and to fix the taps and tanks in ' +
        'their own houses so that water is not wasted. Complaints will be answered within 48 hours.' },
];
