// Exam practice passages (docs/EXAM-MODES.md §9). Written for TypeCraft; the places, offices, people and
// figures are made up. Plain ASCII only, so every character can be typed on an English (US) keyboard. A new
// line starts a paragraph (begun with the Tab key where a test marks paragraphs). Private to the Worker: the
// page gets a test's passages from GET /api/exams/passages. Don't change a passage once it is in use without a
// good reason: saved results keep only the numbers, but scheduled tests name a passage by its id.
// About 1,800 key depressions each (1,780 to 1,900): the 10-minute typing tests (SSC: about 1,750).
// s1 to s4 have no paragraphs. `sample`: free on every plan (docs/EXAM-MODES.md §12).
export default [
  { id: 's1', title: 'A town library', sample: true, text:
        'The town library on Station Road opened in 1962 with a single room, four shelves and a reading table given by a ' +
        'local trader. Today it fills a three-storey building, lends about 2,400 books a month and keeps a quiet hall where ' +
        'students prepare for competitive examinations. The library committee, which meets on the first Monday of every ' +
        'month, has always held that a library is measured not by the size of its collection but by the number of people who ' +
        'use it well. For that reason the committee spends as much time on opening hours, lighting and seating as it does on ' +
        'buying new titles. In 2019 the hall began to open at 7 a.m. on weekdays, two hours earlier than before, after a ' +
        'survey showed that many readers worked in shops and offices and could only visit before work. Membership rose by ' +
        'nearly 18 per cent in the following year. The library also runs a small service for older readers who cannot climb ' +
        'the stairs: a volunteer collects their requests on Tuesday and delivers the books on Friday. Newspapers in three ' +
        'languages are kept on the ground floor, and back issues for the last six months may be read on request. Members who ' +
        'return books late pay a fine of Rs. 2 a day, but the fine is waived for anyone who writes a short review of the book ' +
        'for the notice board. The librarian says the reviews have done more to bring in new readers than any advertisement. ' +
        'Plans for the coming year include a children\'s corner, ten computers for public use and a monthly talk by a writer, ' +
        'teacher or scientist from the district. Members will be able to reserve a seat in the reading hall for up to three ' +
        'hours at a time, and the hall will stay open until 9 p.m. during the examination season. Students may also borrow ' +
        'two reference books overnight. The committee has asked members to suggest speakers and to volunteer for an hour a ' +
        'week. Forms are available at the front desk.' },
  { id: 's2', title: 'Saving rainwater', sample: true, text:
        'Every year the town receives most of its rain in less than four months, and much of it runs straight into the drains ' +
        'and out of the area. In the dry months that follow, wells fall, tankers arrive and families spend hours collecting ' +
        'water. A committee of residents, engineers and school teachers was formed in March to study the problem and suggest ' +
        'simple, low-cost steps that every household could take. Its report, released last week, makes three main points. ' +
        'First, the roof of an ordinary house can collect a surprising amount of water: a roof of 100 square metres, in a ' +
        'year with 800 millimetres of rain, can gather about 80,000 litres. Second, most of that water can be led into a pit, ' +
        'an old well or a tank with nothing more than a few pipes and a simple filter of sand and gravel. Third, the work is ' +
        'cheapest when it is done before the rains begin, when masons and materials are easy to find. The committee has asked ' +
        'the municipal office to give a rebate of 5 per cent on property tax to houses that build such a system, and to show ' +
        'a working model at the ward office. Schools have been asked to teach children how to read the water level in a well ' +
        'and to keep a weekly record. The report also warns against common mistakes. Water from the first rain of the season ' +
        'carries dust and leaves, so it should be allowed to flow away. Filters must be cleaned before and after the monsoon, ' +
        'and tanks must be covered to keep out mosquitoes. The committee estimates that if one house in four on each street ' +
        'builds a recharge pit, the water level in the shallow wells of the ward could rise by one to two metres within three ' +
        'years. It has offered to send a volunteer to any house that asks for advice, free of charge. Requests may be made at ' +
        'the ward office. A public meeting to discuss the report will be held at the town hall on 12 May at 6 p.m.' },
  { id: 's3', title: 'Paying safely online', text:
        'Paying for goods and services from a mobile phone has become part of daily life for millions of people. A vegetable ' +
        'seller can now receive money in seconds, and a student can pay a college fee without standing in a queue. With this ' +
        'ease, however, comes a new kind of risk. Most frauds do not break into a bank; they persuade the account holder to ' +
        'open the door. A caller may claim to be from the bank and say that an account will be closed unless a code is shared ' +
        'at once. A message may offer a refund, a prize or a job and ask the reader to click a link. The rules for staying ' +
        'safe are short and worth learning by heart. Never share a one-time password, a PIN or a card number with anyone, ' +
        'whoever they say they are. Remember that you never need to enter a PIN to receive money; a request that asks for one ' +
        'is a request to pay. Check the name shown on the screen before you confirm any payment, and stop if it is not the ' +
        'person or shop you expect. Do not install an app because a stranger asks you to, especially one that lets another ' +
        'person see or control your screen. If something feels wrong, end the call and ring the bank yourself on the number ' +
        'printed on your card or passbook. If money has already been taken, report it at once: the sooner a complaint is ' +
        'made, the better the chance of stopping the transfer. Keep a note of the date, the time, the amount and any ' +
        'reference number. Banks will never ask for your password by phone, and no genuine officer will be offended if you ' +
        'hang up and call back. Treat any message that creates panic or promises easy money with suspicion, however official ' +
        'it looks. Use a strong screen lock on your phone as well. Finally, talk about these rules at home. Older relatives ' +
        'and young users are often targeted first, and a five-minute conversation can save months of trouble.' },
  { id: 's4', title: 'Keeping office records', text:
        'Good record keeping is the quiet backbone of any office. When files are complete, dated and easy to find, decisions ' +
        'can be checked, mistakes can be traced and new staff can learn the work quickly. When they are not, even a simple ' +
        'question can take days to answer. The administrative section has therefore issued fresh instructions, which take ' +
        'effect from 1 July. Every file must carry a number, a subject and the name of the section that opened it. Each ' +
        'letter placed in a file must be given a serial number in the order in which it was received, and every note must be ' +
        'signed and dated by the officer who wrote it. Loose papers are not to be kept in drawers or on desks overnight. ' +
        'Files that have not been used for three years will be reviewed by a small committee, which will decide whether they ' +
        'should be kept, sent to the record room or destroyed. Papers about money, land, staff service and court cases must ' +
        'never be destroyed without written orders from the head of office. Electronic copies should be saved in the shared ' +
        'folder with the same number as the paper file, so that the two can be matched without confusion. Staff are reminded ' +
        'that personal details of the public, such as addresses, phone numbers and bank accounts, must be handled with care ' +
        'and shown only to those who need them for official work. Registers of letters received and letters sent must be ' +
        'closed at the end of each month, with the total number of entries written in words and signed by the section head. ' +
        'Spare copies should be clearly marked as copies so that they are not mistaken for originals. A short training ' +
        'session on the new instructions will be held in the conference room on 24 June from 3 p.m. to 4.30 p.m. All section ' +
        'heads are requested to attend and to share the instructions with their teams. Questions may be sent to the ' +
        'administrative officer.' },
  { id: 's5', title: 'A village solar project', text:
        'Two years ago the village of Kesarpur had power for about fourteen hours a day, and the pumps for its fields ran ' +
        'mostly at night. Today a small solar plant on the land behind the panchayat office supplies the school, the health ' +
        'centre and forty-two pumps during the day. The plant cost Rs. 1.8 crore, of which the state paid 60 per cent and a ' +
        'farmers\' society raised the rest through a loan from the district cooperative bank.\n' +
        'The society now sells the power it does not use to the electricity board at a fixed rate, and the money is used to ' +
        'repay the loan. In the first year it earned Rs. 11.4 lakh in this way, a little more than planned. A local ' +
        'technician, trained for six weeks at the polytechnic in Devgarh, cleans the panels every Monday and keeps a record ' +
        'of the output in a register that anyone may read. When a panel is damaged by a storm or a stray stone, he reports it ' +
        'the same day, and the supplier is bound by the contract to replace it within a week. The output for each month is ' +
        'also painted on a board at the gate.\n' +
        'The change has been felt most by women and children. Farmers no longer have to wake at two in the morning to water ' +
        'their crops, and the school can run its computer room in the afternoon without stopping for power cuts. The health ' +
        'centre keeps its vaccines cold without a diesel generator, which saves it about Rs. 18,000 a month. Small shops in ' +
        'the main lane have begun to stay open after dark, and two young men have started a business repairing mobile phones.\n' +
        'Not everything has gone smoothly. In the first monsoon, dust and leaves blocked the drains around the plant, and ' +
        'water stood under the panels for days. The society has since raised the platform and built a proper drain. The ' +
        'district office plans to visit the plant in March and decide whether the same model can be used in six more villages ' +
        'next year.' },
  { id: 's6', title: 'Cleaner bus stands', text:
        'The municipal council of Amrapur has decided to clean and repair all eleven bus stands in the town before the start ' +
        'of the school year. A survey carried out in January found that most of them had broken seats, no drinking water and ' +
        'no lights after dark. Passengers, especially women and older people, said that they felt unsafe waiting there at ' +
        'night, and many said they would rather walk a long way to the bus depot than wait at a dark stand.\n' +
        'The council has set aside Rs. 46 lakh for the work. Each stand will get new benches, a roof that keeps out the rain, ' +
        'a water point and two lights powered by small solar panels. A board showing the timings of buses and the phone ' +
        'number of the control room will be fixed at every stand. Shopkeepers nearby have agreed to keep the area clean in ' +
        'return for permission to put up a small sign. Students of the art college will paint the walls with pictures of the ' +
        'town\'s history, so that the stands become places people are happy to use.\n' +
        'Work will be done in two phases. The first five stands, on the main road and near the railway station, will be ' +
        'finished by 30 June, and the rest by the end of August. During the work, buses will stop a short distance away, and ' +
        'a temporary sign will show the way. The council has asked the transport corporation to tell its drivers about the ' +
        'changes so that no passenger is left behind. Older people who find the temporary stops hard to reach may ask the ' +
        'conductor for help.\n' +
        'Residents who notice a fault after the work is complete can report it at the ward office or on the council\'s ' +
        'helpline. The council has promised to repair any fault within seven days and to publish a list of complaints and ' +
        'repairs on its notice board every month. If the scheme works well, the same design will be used for the new stands ' +
        'planned on the ring road.' },
  { id: 's7', title: 'The new rules for ration cards', text:
        'From the first of next month, families will be able to apply for a new ration card, or add a name to an old one, at ' +
        'any common service centre in the district. Until now, an application had to be made at the supply office in the ' +
        'headquarters town, and many people had to travel for hours and come back two or three times before their work was ' +
        'done.\n' +
        'The applicant will need proof of identity, proof of address and a recent photograph of the head of the family. The ' +
        'centre will scan the papers, take a fee of Rs. 20 and give a receipt with a number. The supply office will check the ' +
        'application within fifteen working days. If anything is missing, the applicant will get a message on the mobile ' +
        'number given in the form, and can send the missing paper through the same centre without travelling to the ' +
        'headquarters again. Applicants who do not own a mobile phone may give the number of a relative or a neighbour. The ' +
        'receipt number can also be used to check the progress of an application at the centre at any time.\n' +
        'Officers say the change should also reduce mistakes. In a check of 2,000 cards last year, about one in twelve had a ' +
        'wrong name, a wrong age or the name of a person who had died. Such errors cause real trouble: a family may be ' +
        'refused its full share of grain because a child\'s name is spelt differently on two papers. Families are therefore ' +
        'asked to look at their cards carefully and report any error, however small it may seem.\n' +
        'A special camp to correct old cards will be held in each block in the second week of the month, from 10 a.m. to 4 ' +
        'p.m. Staff from the supply office will be present with laptops and will be able to make most corrections on the ' +
        'spot. People who are old, ill or disabled and cannot come to the camp may ask the village secretary to arrange a ' +
        'visit to their home.' },
  { id: 's8', title: 'A blood donation drive', text:
        'The district hospital ran short of blood twice last summer, and some planned operations had to be put off. To build ' +
        'up a reserve before the hot months, the hospital, the Red Cross society and the colleges of the district will hold a ' +
        'blood donation drive from 1 to 15 February. The hospital\'s blood bank can store about 900 units at a time, and its ' +
        'doctors say they need at least 600 units in stock to feel safe.\n' +
        'Camps will be held on fixed days at the three degree colleges, the police lines, the main market and the court ' +
        'complex. Any healthy person between 18 and 65 years of age who weighs more than 45 kilograms may give blood. A ' +
        'doctor will check each donor before the donation, and the whole process takes about thirty minutes, including rest ' +
        'and a light meal. Donors will receive a card and a certificate, and their blood group will be noted so that they can ' +
        'be called in an emergency.\n' +
        'The organisers hope to collect at least 1,500 units. Last year\'s drive collected 1,140 units, and the hospital used ' +
        'almost all of them within four months, most of them for mothers during childbirth and for victims of road accidents. ' +
        'Officers have asked government offices to allow staff a few hours away from work to take part, and several private ' +
        'companies have offered the same to their workers.\n' +
        'People who cannot give blood themselves can still help. They can spread the word in their neighbourhood, bring a ' +
        'friend or relative to the nearest camp, or offer their vehicle to bring donors from villages that are far from a ' +
        'camp. A list of camps, with dates and times, will be printed in the local papers and displayed at every post office ' +
        'in the district. Volunteers from the National Service Scheme will help at each camp, guiding donors and keeping the ' +
        'queues moving. Anyone with a question may call the blood bank between 9 a.m. and 5 p.m.' },
  { id: 's9', title: 'Road safety week', text:
        'Road safety week begins on Monday, and the traffic police, the transport department and the schools of the city have ' +
        'planned a full programme. The aim is simple: to cut the number of deaths on the roads of the district, which rose ' +
        'from 214 to 241 last year. Most of those who died were riding two-wheelers, and many were not wearing a helmet. ' +
        'Nearly a third of the accidents took place on the highway between the city and the industrial area.\n' +
        'On each day of the week a different subject will be taken up. Monday is for helmets and seat belts, Tuesday for ' +
        'speed, Wednesday for drunken driving and Thursday for the safety of children walking to school. On Friday, drivers ' +
        'of buses and trucks will be offered free eye tests and a short talk on rest and fatigue. On Saturday, students will ' +
        'hold a march from the stadium to the clock tower, carrying banners they have made themselves.\n' +
        'Checks on the main roads will continue through the week, but officers have been told to explain the rules rather ' +
        'than simply collect fines. Anyone stopped without a helmet will be shown a short film at a roadside tent before ' +
        'being allowed to go. Shops selling helmets have agreed to give a discount of 10 per cent to anyone who brings the ' +
        'leaflet handed out at these checks.\n' +
        'The transport department will also use the week to fix some long-standing problems. Speed breakers will be painted ' +
        'so that they can be seen at night, broken signboards will be replaced, and the crossing near the girls\' school will ' +
        'get a zebra crossing and a traffic warden at opening and closing time. The police hope that the habits formed during ' +
        'the week will last long after the banners have been taken down. A record of accidents for the next three months will ' +
        'be compared with the same months of last year, and the results will be shared with every school that took part.' },
  { id: 's10', title: 'Land records on a computer', text:
        'For decades, the records of who owns which piece of land in the district were kept in thick registers at the tehsil ' +
        'office. They were hard to search, easy to damage and sometimes altered by hand. Over the last three years, every one ' +
        'of these registers has been scanned and entered into a computer system, and the work in the last of the six tehsils ' +
        'was completed in December.\n' +
        'A farmer can now get a copy of his record from any common service centre for a fee of Rs. 15, instead of waiting for ' +
        'days at the tehsil office. Banks can check the records online before giving a crop loan, which has cut the time ' +
        'taken to approve a loan from three weeks to about five days. When land is sold, the change of name is entered within ' +
        'thirty days and a message is sent to both the buyer and the seller.\n' +
        'The new system has also made disputes easier to settle. In the past, two people could hold papers for the same ' +
        'field, each claiming that his was the correct one. Now the computer keeps a history of every change, showing who ' +
        'made it and when. Officers say that the number of cases brought to the revenue court over land records fell by about ' +
        'a quarter in the first year. Lawyers and clerks at the court have welcomed the change, since a certified copy can ' +
        'now be produced in minutes. Farmers, too, say that they no longer need to pay an agent to find their papers. The ' +
        'tehsildar has asked village officers to tell every family how to check its own record online.\n' +
        'The office still keeps the old registers in a fireproof room, and any person who finds a difference between the ' +
        'register and the computer record can ask for it to be checked. So far, 3,600 such requests have been made, and about ' +
        'two thirds of them have already been settled. The rest are being examined one by one, and each applicant will be ' +
        'told the result in writing.' },
  { id: 's11', title: 'A science fair for schools', text:
        'Students from forty-seven schools took part in the district science fair held at the government inter college on ' +
        'Friday and Saturday. They showed more than two hundred models, from simple machines made of wood and string to small ' +
        'robots that could follow a line on the floor. The fair was opened by the district education officer, who said that ' +
        'the number of entries had doubled in two years.\n' +
        'The judges, teachers from the engineering college in Nandipur, looked for ideas that solved a real problem. The ' +
        'first prize in the senior group went to three girls from a village school who had built a cheap sensor that warns a ' +
        'farmer when the soil in his field is too dry. The second prize went to a model of a rainwater tank that cleans ' +
        'itself, and the third to a cycle that charges a mobile phone as it is ridden.\n' +
        'In the junior group, the winners were two boys who had made a fire alarm from a plastic bottle, a bell and a piece ' +
        'of wax. When the wax melts, a weight falls and rings the bell. The judges said that the model cost less than Rs. 50 ' +
        'and could be made by any child with the help of a teacher. Many visitors stopped at this stall to take photographs ' +
        'and ask how it worked. Another popular stall showed a solar dryer for vegetables, made from an old window frame and ' +
        'a sheet of black plastic. Its makers, two sisters from Class 9, said that the idea came from watching their mother ' +
        'dry chillies on the roof and lose a part of them to birds and rain every year.\n' +
        'The best ten models will now go to the state science fair in October. Each team will receive Rs. 5,000 to improve ' +
        'its model before then. The organisers have also asked the winners to visit other schools in the district and show ' +
        'younger students how they turned a simple idea into a working machine. Next year\'s fair will be held in Nandipur.' },
  { id: 's12', title: 'Repairing old school buildings', text:
        'A survey of government school buildings in the district has found that 126 of them need urgent repair. In some, the ' +
        'roof leaks during the monsoon; in others, the walls have cracked or the toilets cannot be used. In twenty-one ' +
        'schools, classes are being held in the verandah or under a tree because one or more rooms are thought to be unsafe ' +
        'for children.\n' +
        'The education department has asked for Rs. 9.6 crore to repair these schools over the next two years. The work has ' +
        'been divided into three groups. The most dangerous buildings, where children could be hurt, will be repaired first, ' +
        'before the rains begin in July. Schools with broken toilets or no drinking water will come next, and the rest will ' +
        'follow. Each school\'s management committee, which includes parents, will check the work and sign a certificate ' +
        'before the final payment is made to the contractor.\n' +
        'Engineers from the public works department will inspect every building before the work starts and prepare an ' +
        'estimate. Where a building is too old to repair, they will advise the department to build new rooms instead. ' +
        'Contractors will be paid in three parts, and the last part will be held back for six months, so that any fault that ' +
        'appears in the first rains can be put right at the contractor\'s cost. Every contractor must put up a board at the ' +
        'school gate giving the cost of the work, the date of completion and the name of the engineer in charge.\n' +
        'Officers have been told to take photographs of each building before and after the work and to put them on the ' +
        'department\'s website. Parents and teachers who notice poor work can complain to the block education office, and ' +
        'every complaint will be checked within ten days. The department hopes that, by the end of next year, no child in the ' +
        'district will have to study in an unsafe room.' },
  { id: 's13', title: 'Water meters in a small town', text:
        'The town of Sonpur has decided to fit a meter on every water connection in the next eighteen months. At present, ' +
        'every house pays a flat charge of Rs. 120 a month, whatever amount of water it uses. The water board says that this ' +
        'has led to waste: taps are left running, tanks overflow, and some houses run small gardens and even car-washing ' +
        'businesses on water meant for drinking. Several streets get water for only two hours a day.\n' +
        'Under the new system, each household will get the first 6,000 litres a month at a low rate. Water used beyond that ' +
        'will cost more, and the rate will rise in steps for very high use. The board says that a family of five that uses ' +
        'water with care should pay about the same as it pays now, while those who waste it will pay more. Poor families with ' +
        'a card from the social welfare office will be given a further discount.\n' +
        'The board also hopes that the meters will help it find leaks. At present, about 35 per cent of the water that leaves ' +
        'the treatment plant never reaches a house; it is lost through old pipes or taken through illegal connections. Once ' +
        'every house has a meter, the board will be able to compare the water sent to each area with the water used there, ' +
        'and send repair teams to the areas where the difference is largest.\n' +
        'The meters will be fitted free of charge, ward by ward, starting with the old market area. Readers will visit each ' +
        'house every two months, and the bill will show the reading, the amount used and the charge. A help desk at the ' +
        'board\'s office will answer questions about the new system on all working days. Meters that stop working will be ' +
        'replaced at no cost within a week of a complaint. Until then, the bill will be based on the average use of the last ' +
        'six months. The board will review the new rates after one year and publish the results of the review.' },
  { id: 's14', title: 'A savings week at the post office', text:
        'The head post office in Devgarh will hold a savings week from 10 to 16 November, with a special counter for small ' +
        'savings schemes in each of its thirty-two branch offices. The aim is to open at least 5,000 new accounts, mostly for ' +
        'women, students and workers who have never had a bank account of their own. Staff will explain each scheme in simple ' +
        'language and help people fill in the forms on the spot.\n' +
        'An account can be opened with as little as Rs. 500, and the post office pays interest at rates fixed by the ' +
        'government every quarter. Some schemes are meant for girls below ten years of age, some for older people who want a ' +
        'steady monthly income, and some for anyone who wishes to save a small amount every month. Money kept in these ' +
        'schemes is safe, because it is backed by the government, and it can be moved from one post office to another ' +
        'anywhere in the country.\n' +
        'Postmen will visit villages that have no branch office and collect the forms of people who cannot travel. They will ' +
        'carry a small machine to take thumb impressions and print receipts, so that an account can be opened at the ' +
        'doorstep. In earlier years, many people did not open an account because they could not leave their fields or their ' +
        'shops during working hours. Each postman will also carry a list of the schemes and their rates of interest, printed ' +
        'in large letters, and will leave a copy with the village secretary. Accounts opened in this way will be confirmed by ' +
        'a letter within fifteen days.\n' +
        'The postmaster has asked schools and colleges to send their students to the counters during the week. Every student ' +
        'who opens an account will receive a small diary in which to note deposits. Prizes will be given to the three branch ' +
        'offices that open the largest number of accounts in the week. The week ends on Sunday, 16 November.' },
  { id: 's15', title: 'Trees along the canal', text:
        'The irrigation department and the forest department have joined hands to plant trees along both banks of the main ' +
        'canal, which runs for 68 kilometres through the district. The banks have been bare for years, and in the hot months ' +
        'the soil dries, cracks and slides into the water, making the canal shallower every season. Roots, officers say, will ' +
        'hold the soil together and save the department a large sum that it now spends on clearing silt.\n' +
        'About 40,000 saplings will be planted between July and September, when the rains make it easier for young trees to ' +
        'take root. The species have been chosen with care: neem and jamun near the villages, where people may use the shade ' +
        'and the fruit, and fast-growing local trees on the long empty stretches. No tree will be planted within three metres ' +
        'of the edge, so that maintenance vehicles can still use the road beside the canal.\n' +
        'The villages along the canal have been asked to take part. Each village panchayat will look after the stretch that ' +
        'passes through its land, and will be paid a fixed amount for every tree that is still alive after two years. Women\'s ' +
        'self-help groups will run small nurseries, and the department will buy saplings from them at a fair price, so that ' +
        'the money stays in the villages. Children from the village schools will be taken on visits to the nurseries, and ' +
        'each class will be given a few trees of its own to care for. A small fence of thorny branches will protect the young ' +
        'plants from goats for the first year.\n' +
        'A survey team will count the trees every six months and publish the results. Where saplings die, they will be ' +
        'replaced in the next season. The departments hope that, in ten years, the canal will be lined with shady trees from ' +
        'one end to the other, and that the silt problem will be much smaller than it is today.' },
  { id: 's16', title: 'Preparing for floods', text:
        'The river that runs past the district headquarters flooded three times in the last ten years, and each time hundreds ' +
        'of families had to leave their homes in a hurry. This year the disaster management office is starting its ' +
        'preparations in April, well before the monsoon. Its plan covers forty-one villages and nine wards of the town that ' +
        'lie in the low land near the river.\n' +
        'The first step is training. Two volunteers from each village will spend three days learning first aid, how to use a ' +
        'life jacket and rope, and how to move old and sick people safely. They will also learn how to read the warnings sent ' +
        'by the central water commission, which tell how high the river is likely to rise in the next twenty-four hours. A ' +
        'mock drill will be held in every village in June, so that people know where to go and what to carry.\n' +
        'The second step is shelter. Fourteen school buildings on higher ground have been chosen as relief camps, and each ' +
        'will be stocked with drinking water, dry food, medicines and lights. The health department will keep two boats and a ' +
        'team of doctors ready near the most exposed villages. Cattle, which are often left behind when families leave, will ' +
        'be moved to a fenced ground near the old airstrip. Each camp will have a register in which every family is entered ' +
        'on arrival, so that relatives can find one another. Separate rooms will be kept for women and small children, and ' +
        'volunteers will make sure that medicines for old people are not forgotten in the rush.\n' +
        'The office has also set up a control room that will work round the clock from 15 June to 30 September. People can ' +
        'call it to report rising water, a person in danger or a road that has been cut off. Officers say that early warning ' +
        'and a little practice can save more lives than any amount of help that arrives after the water has already risen.' },
  { id: 's17', title: 'A pension camp for retired staff', text:
        'The treasury office will hold a pension camp on the last Saturday of every month for retired government servants who ' +
        'have problems with their pension. Many of them are old and unwell, and some have to make several trips to different ' +
        'offices to have a mistake corrected or to submit a paper they were not told about. The camp will bring all the ' +
        'offices concerned under one roof for a day. The idea came from the pensioners\' association, which collected more ' +
        'than 900 complaints in a single year and sent them to the district collector with a request for a simpler way to ' +
        'settle them.\n' +
        'Officers from the treasury, the accounts office and the bank branches that pay pensions will be present, along with ' +
        'a clerk from each department that has many retired staff. A pensioner can bring any problem: a pension that has not ' +
        'been revised, an arrear that has not been paid, a wrong date of birth in the records, or the transfer of a pension ' +
        'to the spouse after a death. Simple cases will be settled at the camp itself, and the rest will be given a number ' +
        'and a date by which they must be settled.\n' +
        'The first camp, held last month at the district collectorate, was attended by 312 pensioners. Of the 287 cases they ' +
        'brought, 164 were settled on the same day. In one case, a retired teacher had not received the increase in his ' +
        'pension for six years because a single page was missing from his file. The page was found in the education office, ' +
        'and his arrears of more than Rs. 1.6 lakh were paid within a week.\n' +
        'Pensioners who cannot come to the camp may send a son, daughter or another relative with a letter of authority. ' +
        'Those who are too ill to travel can ask for an officer to visit them at home. The treasury officer has promised that ' +
        'no pension complaint will be left pending for more than three months.' },
  { id: 's18', title: 'Sorting waste at the market', text:
        'The vegetable market in Rampura produces about eight tonnes of waste every day, most of it leaves, peels and spoilt ' +
        'fruit. Until now, all of it was dumped in an open ground behind the market, where it rotted, smelt and attracted ' +
        'stray cattle. The municipal board has now begun a scheme to sort the waste at the market itself and turn most of it ' +
        'into compost.\n' +
        'Every stall has been given two bins, a green one for anything that will rot and a blue one for plastic, paper and ' +
        'other dry waste. Workers from the board collect the bins twice a day. The green waste is taken to a compost yard at ' +
        'the edge of the town, where it is turned regularly and is ready in about forty-five days. The dry waste is sorted ' +
        'again, and anything that can be sold is handed over to waste pickers who have been given identity cards by the ' +
        'board. The board has also built a small shed where traders can leave unsold vegetables that are still fresh, and a ' +
        'charity collects them every evening for a free kitchen.\n' +
        'In the first three months, the amount of waste going to the dump fell by more than two thirds. The compost yard has ' +
        'already produced 120 tonnes of manure, which is sold to farmers at Rs. 3 a kilogram, well below the price of ' +
        'chemical fertiliser. The money is used to pay the workers and keep the yard running. Farmers who have tried the ' +
        'compost say that their soil holds water better and that their crops need less fertiliser.\n' +
        'Not every trader has been happy with the change. Some found it hard to keep the two kinds of waste apart in the ' +
        'morning rush, and a few were fined for mixing them. The board has now put up pictures at every lane showing what ' +
        'goes into each bin, and a team of volunteers visits the market each week to help traders who are still learning the ' +
        'system. Fines will be dropped for a month while traders adjust.' },
  { id: 's19', title: 'Free eye checks for drivers', text:
        'Many road accidents are caused by drivers who cannot see well but do not know it. To find such drivers, the ' +
        'transport department will hold free eye check camps at the three bus depots and the truck terminal on the bypass ' +
        'from 5 to 25 January. Any driver of a commercial vehicle may come, whether he works for the transport corporation, a ' +
        'private operator or himself. Camps will run from 8 a.m. to 6 p.m. each day.\n' +
        'Doctors from the district hospital and two eye hospitals in the city will test each driver\'s sight for distance, for ' +
        'colour and in dim light. The whole check takes about ten minutes. Drivers who need glasses will be given a pair free ' +
        'of charge, made to their own prescription within three days. Those found to have a more serious problem, such as ' +
        'cataract, will be referred to the district hospital, where surgery will be done without cost under a government ' +
        'scheme.\n' +
        'A similar camp held last year at the truck terminal checked 1,850 drivers and found that more than four hundred ' +
        'needed glasses. Nearly one in five of them had been driving for years without knowing that their sight was weak. ' +
        'Some said that they had noticed difficulty at night but thought it was only tiredness. Doctors also found sixty ' +
        'drivers with high blood pressure, which they had never had checked. The doctors also advised many drivers to wear ' +
        'dark glasses in the afternoon sun and to stop for rest after every four hours of driving.\n' +
        'The transport officer has asked owners of buses and trucks to give their drivers time off to attend. Drivers who ' +
        'take part will receive a card showing the date of the test and the result. From next year, the department plans to ' +
        'ask for such a card when a commercial driving licence is renewed, so that every driver on the road has had his eyes ' +
        'checked at least once every two years.' },
  { id: 's20', title: 'A library on wheels', text:
        'A bus that once carried passengers between villages now carries books. The district library has fitted shelves, a ' +
        'small reading table and a folding awning to an old bus bought from the transport corporation, and it began its ' +
        'rounds of the villages last month. The bus holds about 3,000 books in Hindi and English, along with newspapers, ' +
        'magazines and a few computers that run on a battery.\n' +
        'The library on wheels follows a fixed timetable, visiting each of thirty villages once every two weeks. It stops ' +
        'near the school or the panchayat office from ten in the morning until four in the afternoon. Anyone can become a ' +
        'member by filling in a short form and paying a yearly fee of Rs. 10; students and people over sixty years of age pay ' +
        'nothing. A member may borrow two books at a time and return them on the next visit. Books that are lost or damaged ' +
        'must be paid for, but the fine is waived for children in the first month, while they learn how to care for them.\n' +
        'The response has surprised the library staff. In its first month, the bus enrolled 1,100 members and lent more than ' +
        '2,400 books. Children borrow story books and picture books, students look for guides to competitive examinations, ' +
        'and older people ask for books on religion, health and farming. Many women who had never been inside a library have ' +
        'joined, saying that the bus comes to them when they have time to read.\n' +
        'The staff keep a list of books that members ask for but that the bus does not carry, and these are bought each ' +
        'month. The library hopes to add a second bus next year with money from a company that has offered to pay for it. ' +
        'Teachers say that the visits have already made a difference, and that children who borrow books regularly read more ' +
        'fluently in class. Visiting days are shown at every village school and panchayat office.' },
  { id: 's21', title: 'Soil cards for farmers', text:
        'Every farmer in the district can now get a card that tells him what his soil needs. The agriculture department has ' +
        'tested soil from more than 60,000 fields in the last two years, and the results have been printed on simple cards ' +
        'that show the level of each nutrient and the amount of fertiliser that the crop needs. The cards are being handed ' +
        'out at village meetings this month.\n' +
        'Until now, most farmers used fertiliser by habit or on the advice of the shopkeeper who sold it. Many put far more ' +
        'urea on their fields than they needed, which costs money, harms the soil and pollutes the water. At the same time, ' +
        'some fields were short of other nutrients that farmers never thought of adding. The tests showed, for example, that ' +
        'more than half the fields in the eastern blocks lacked zinc, which affects the yield of paddy. Using too much ' +
        'nitrogen also makes the plants soft, so that they fall over in strong wind and are attacked more often by insects. ' +
        'Each card explains this in a few lines, with pictures for farmers who cannot read.\n' +
        'Farmers who followed the advice on their cards in a trial last year spent about 15 per cent less on fertiliser and ' +
        'got the same or better yields. One farmer in the village of Hasanpur said that he had saved Rs. 4,000 on his four ' +
        'acres of wheat and that his crop was the best he had seen in years. Officers say that the savings are largest for ' +
        'small farmers, who often buy fertiliser on credit.\n' +
        'The department will test the soil again every three years, because the needs of a field change with the crops grown ' +
        'on it. Farmers who did not receive a card can ask for their soil to be tested at the agriculture office in their ' +
        'block. Staff will visit the field to take the sample, and the result will be ready within a month. The service is ' +
        'free for farmers with less than five acres.' },
  { id: 's22', title: 'Fire safety in offices', text:
        'A fire in the record room of a district office last winter destroyed files going back to 1985 and took six hours to ' +
        'put out. An inquiry found that the wiring was old, the fire extinguishers had not been checked for years and the ' +
        'only staircase was blocked by broken furniture. The government has now ordered a fire safety check of every office ' +
        'building in the district before 31 March.\n' +
        'Teams from the fire service will visit each building and check the wiring, the exits, the alarms and the fire ' +
        'extinguishers. They will also look at how files are stored, since paper piled to the ceiling in a closed room can ' +
        'turn a small fire into a large one within minutes. Each office will receive a report listing what must be corrected ' +
        'and the date by which the work must be done. Offices that fail to act will be reported to the district collector. ' +
        'Buildings more than 30 years old will be checked first, as they are most likely to have old wiring and narrow ' +
        'stairs. The fire service has also asked every office to keep a plan of the building at the entrance.\n' +
        'Staff will also be trained. In every office, two employees will be taught how to use an extinguisher and how to lead ' +
        'others out of the building in an emergency. A fire drill will be held once every six months, without warning, and ' +
        'the time taken to clear the building will be noted. During the first drill in the collectorate, it took eleven ' +
        'minutes for everyone to come out; officers hope to bring this down to four.\n' +
        'Heads of offices have been told to clear corridors and staircases of old furniture and to send unwanted files for ' +
        'disposal under the rules. Electrical work will be done only by licensed contractors. The fire officer has reminded ' +
        'everyone that most fires in offices begin with something small, such as a heater left on or a loose wire, and can be ' +
        'prevented with a little care.' },
  { id: 's23', title: 'A heat wave advisory', text:
        'The weather office has warned that day temperatures in the district are likely to stay above 44 degrees Celsius for ' +
        'the next five days, with hot winds in the afternoon. The health department has issued an advisory asking people to ' +
        'take simple steps to protect themselves, and has told all hospitals and health centres to keep beds, fluids and ' +
        'medicines ready for cases of heat stroke.\n' +
        'People are advised to stay indoors between noon and four in the afternoon as far as possible, to drink water often ' +
        'even when they are not thirsty, and to wear light cotton clothes and cover their heads when they go out. Old people, ' +
        'small children, pregnant women and those who work outdoors are most at risk. Signs of heat stroke include a very ' +
        'high body temperature, confusion, a fast pulse and dry skin. Anyone with these signs should be moved to a cool place ' +
        'at once and taken to the nearest health centre.\n' +
        'Employers have been asked to change the working hours of labourers on building sites, brick kilns and roads, so that ' +
        'heavy work is done in the early morning and late evening. Schools will close at noon until further orders. The ' +
        'municipal board will keep public drinking water points open at all major crossings, and voluntary groups have been ' +
        'asked to set up shaded spots where people can rest. Bus stands will keep fans running in their waiting rooms.\n' +
        'Animals suffer in the heat as well. Owners of cattle are asked to keep them in the shade, give them water three or ' +
        'four times a day and avoid taking them out to graze in the afternoon. Last year, the district recorded 37 deaths ' +
        'from heat stroke, most of them among labourers and old people living alone. The health officer said that almost all ' +
        'of these deaths could have been prevented, and urged people to look in on elderly neighbours during the hot days.' },
  { id: 's24', title: 'Loans for self-help groups', text:
        'Women\'s self-help groups in the district borrowed Rs. 64 crore from banks last year, nearly twice as much as three ' +
        'years ago, and repaid more than 97 per cent of it on time. The figures were shared at a meeting of bankers and ' +
        'officers of the rural livelihood mission held at the district collectorate on Tuesday. Bankers said that loans to ' +
        'these groups were among the safest that they gave.\n' +
        'A self-help group is made up of ten to fifteen women from the same village who save a small amount every month and ' +
        'lend to one another from their common fund. After six months of regular saving and proper accounts, a group can ' +
        'borrow from a bank without giving any security. The members decide together who gets a loan and for what purpose, ' +
        'and they press one another to repay, which is why so few loans go bad. Each group keeps a cash book, a loan register ' +
        'and a record of its meetings, and an accountant from the mission checks these every quarter. Groups with clean ' +
        'records are graded A, and these get loans at a lower rate of interest.\n' +
        'The money has been used in many different ways. Some groups have bought goats or cows and sell milk to the dairy ' +
        'cooperative; others run tailoring units, small shops or flour mills. A group in the village of Bhawanipur makes leaf ' +
        'plates and sells them to caterers in three towns, and its members now earn about Rs. 6,000 a month each. Several ' +
        'groups have taken a second and third loan, each larger than the one before.\n' +
        'The meeting also discussed problems. Groups in remote villages said that the nearest bank branch was too far away ' +
        'and that visits took a whole day. Bankers agreed to send a business correspondent to these villages twice a month. ' +
        'The mission director asked all branches to clear pending applications within thirty days, and to treat the women\'s ' +
        'groups as valued customers rather than as a duty to be carried out.' },
  { id: 's25', title: 'Better street lighting', text:
        'The town of Hariganj has replaced all its old street lights with new lamps that use about half as much electricity. ' +
        'The work, which began in October, covered 3,850 poles in twenty-four wards and was completed in the first week of ' +
        'February. The municipal board expects to save about Rs. 38 lakh a year on its electricity bill, which will pay for ' +
        'the new lamps in less than four years.\n' +
        'The new lamps are also brighter, and they switch on and off by themselves at dusk and dawn. Each one is connected to ' +
        'a control room at the board\'s office, where a screen shows which lamps are working and which have failed. In the ' +
        'past, a broken light might remain dark for weeks until someone complained. Now, a repair team is sent out the next ' +
        'morning, and most faults are put right within two days. The control room also keeps a record of how much power each ' +
        'ward uses, so that wasteful lamps can be found quickly. On full-moon nights, the lamps in the outer wards are dimmed ' +
        'to save more electricity. The contract with the supplier includes free repairs for seven years.\n' +
        'Residents say that the streets feel safer at night. Shopkeepers in the old market have kept their shops open longer, ' +
        'and women in several wards have said that they no longer avoid going out after dark. The police report that ' +
        'complaints of chain snatching and theft in the evenings have fallen in the areas where the lights were replaced ' +
        'first, though they say it is too early to be sure of the reasons.\n' +
        'A few problems remain. Some poles stand behind trees whose branches block the light, and the board has asked the ' +
        'forest department for permission to trim them. In two colonies built recently on the edge of the town, there are ' +
        'still no poles at all, because the roads have not yet been handed over to the board. The chairman has promised that ' +
        'these colonies will be lit before the start of the monsoon.' },
  { id: 's26', title: 'Settling public complaints', text:
        'Every Monday, the district collector\'s office holds a public hearing at which anyone may bring a complaint about a ' +
        'government office. Until last year, the complaints were written in a register by hand and sent to the departments ' +
        'concerned by post. Many were lost, and those who complained often came back week after week without knowing what had ' +
        'happened to their case.\n' +
        'Now each complaint is entered into a computer at the hearing itself, and the person is given a slip with a number. ' +
        'The complaint goes at once to the officer who must deal with it, and that officer has fifteen days to settle it or ' +
        'explain in writing why it cannot be settled. The person who complained gets a message on his phone when the case is ' +
        'closed, and can say whether he is satisfied with the reply. If he is not, the case is reopened and sent to a senior ' +
        'officer.\n' +
        'In the first six months, 4,912 complaints were received. The largest number concerned land records, followed by ' +
        'pensions, ration cards, electricity bills and the payment of wages under the rural employment scheme. About 78 per ' +
        'cent were settled within the time allowed. The collector has written to the departments that were slowest, and has ' +
        'asked their heads to attend the hearing in person until their pending cases are cleared. Revenue offices were the ' +
        'slowest, with nearly a third of their cases settled late.\n' +
        'Officers say that the new system has also shown where things go wrong most often. For example, the same problem with ' +
        'the spelling of names in land records came up again and again, and a special drive has now been started to correct ' +
        'such mistakes across the district. Complaints can also be made online or at any common service centre, so that ' +
        'people from distant villages need not travel to the headquarters. A summary of each month\'s figures is put up on the ' +
        'notice board.' },
  { id: 's27', title: 'A sports meet for government staff', text:
        'More than 900 employees from thirty-two government departments took part in the annual sports meet held at the ' +
        'district stadium over three days last week. Events ranged from running and long jump to volleyball, tug of war and ' +
        'chess, and there were separate races for employees above fifty years of age. The meet was opened by the district ' +
        'judge, who ran the first lap of the stadium with the torch.\n' +
        'The police department won the overall trophy for the third year in a row, with 14 gold medals, mostly in athletics. ' +
        'The health department came second, helped by its nurses, who won the women\'s relay and the volleyball final. The ' +
        'education department, which had never before won a team event, surprised everyone by winning the tug of war against ' +
        'the much heavier team from the public works department.\n' +
        'Some of the best moments came from the older athletes. A 58-year-old clerk from the treasury won the 400 metres race ' +
        'for veterans, a few months before he is due to retire. He said that he had begun running every morning only two ' +
        'years ago, after his doctor warned him about his weight, and that he now felt fitter than he had at forty. A peon ' +
        'from the forest department, who had never played chess in a competition, reached the final of that event. In the ' +
        'women\'s events, a typist from the irrigation office won both the 100 metres and the long jump. She said she had ' +
        'trained on her own in the evenings, after work, on the road near her house.\n' +
        'The organisers said that the meet was not only about winning. It gave people who sit at desks all day a reason to ' +
        'exercise, and a chance to meet colleagues from other offices whom they knew only through files and letters. The ' +
        'district administration plans to set up a small gym at the collectorate, open before and after office hours, and to ' +
        'hold a yoga session every Saturday morning.' },
  { id: 's28', title: 'Saving the lake', text:
        'The lake at Motipur was once the pride of the town. It supplied drinking water, it was home to many kinds of birds, ' +
        'and people walked along its banks in the evening. Over the last twenty years, however, it has shrunk to less than ' +
        'half its old size. Drains from new colonies empty into it, plastic waste floats on its surface, and a thick weed now ' +
        'covers much of the water. Fishermen who once earned a living from the lake have had to look for other work, and the ' +
        'birds that came every winter from the north are now seen only in small numbers. Old residents still remember ' +
        'swimming in its clear water as children.\n' +
        'A plan to restore the lake was approved by the state government last month at a cost of Rs. 23 crore. The first step ' +
        'will be to stop the dirty water from entering the lake. A treatment plant will be built on the main drain, and the ' +
        'treated water will be used to water parks and road dividers. Next, the weed and the silt will be removed, and the ' +
        'banks will be raised and strengthened so that the lake can hold more water during the rains.\n' +
        'Encroachments on the banks will be removed, but families living there will be given houses in a scheme nearby before ' +
        'any building is pulled down. A walking track, benches and lights will be added around the lake, and a small area ' +
        'will be fenced off as a quiet place for birds to nest. Boating will be allowed only in one part of the lake, and ' +
        'only in boats without engines.\n' +
        'The municipal board has formed a committee of residents, teachers and bird watchers to keep an eye on the work and ' +
        'report any problem. Schools have been asked to take their students to the lake once a term to count the birds and ' +
        'test the water. The board hopes that, within three years, the lake will once again be a place the town can be proud ' +
        'of. Work on the treatment plant will start in May.' },
  { id: 's29', title: 'Learning computers at sixty', text:
        'Kamla Devi is sixty-three years old and had never touched a computer until last March. Today she pays her ' +
        'electricity bill online, books railway tickets for her family and talks to her grandson in Pune on a video call ' +
        'every Sunday. She learnt all this in a free course for senior citizens run by the district library, which has now ' +
        'completed its fourth batch.\n' +
        'The course lasts six weeks, with two classes of ninety minutes each week. It starts with the very basics, such as ' +
        'how to switch on a computer, use a mouse and type a few words, and moves on to sending messages, using a mobile ' +
        'phone for payments and keeping safe from fraud. The teachers are college students who volunteer their time, and each ' +
        'of them looks after only three or four learners, so that no one is left behind. Classes are held in the library\'s ' +
        'reading room on Tuesday and Friday mornings, when it is quiet. Large-print notes are given out after every class, so ' +
        'that learners can practise at home with their children or grandchildren.\n' +
        'Safety is taught with great care, because older people are often the target of fraudsters who call pretending to be ' +
        'bank officers. Learners are told never to share a password or the code sent to their phone, never to click on links ' +
        'in messages from strangers, and always to call their bank on the number printed on their passbook if they have any ' +
        'doubt. Several learners said that this part of the course was the most useful of all.\n' +
        'So far, 186 people between the ages of 60 and 81 have completed the course. The library plans to run it in two more ' +
        'towns of the district from next month, and has asked retired teachers and bank employees to help as volunteers. ' +
        'Anyone over sixty who wishes to join may register at the library\'s front desk; no fee is charged, and no earlier ' +
        'knowledge of computers is needed.' },
  { id: 's30', title: 'Toilets on the highway', text:
        'Travellers on the national highway that runs through the district often have to drive for an hour or more without ' +
        'finding a clean public toilet. Women, in particular, have complained that the only places available are the back ' +
        'rooms of roadside eating places, which are often dirty and unsafe. The highway authority and the district ' +
        'administration have now agreed on a plan to build toilet blocks at regular intervals along the road.\n' +
        'Twelve blocks will be built over the next year, roughly one every twenty kilometres, at petrol pumps, bus stops and ' +
        'the larger villages beside the road. Each block will have separate sections for men and women, a toilet suitable for ' +
        'people in wheelchairs, running water, lights and a small room where mothers can feed their babies. The blocks will ' +
        'be open day and night and will be free for everyone to use. Each block will cost about Rs. 18 lakh and will have a ' +
        'small solar plant on its roof to light it at night.\n' +
        'Keeping the toilets clean is the hardest part, and the plan pays special attention to it. Each block will be looked ' +
        'after by a local self-help group, which will be paid a monthly fee by the highway authority and will be allowed to ' +
        'run a small tea stall beside it. A number will be painted on the wall for travellers to call if the toilet is dirty ' +
        'or something is broken, and an officer will visit each block without warning at least once a month.\n' +
        'The first three blocks, near Chandpur, Lalganj and the toll plaza, are expected to open in April. Drivers of trucks ' +
        'and buses, who spend long hours on the road, have welcomed the plan. The district administration hopes that the ' +
        'blocks will also give some families in the villages along the highway a small but steady income. If they work well, ' +
        'eight more blocks will follow on the state highway in 2027.' },
];
