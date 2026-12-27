export const jobs = [
  { id: 'product-designer', title: 'Product designer', team: 'Product', where: 'Lisbon or remote', pay: '$82,000 to $98,000', hours: 'Full time', about: 'You decide what a text message should say when someone has two minutes and wet hands.', work: ['Draw and test the call sheet, from the first sketch to the shipped page', 'Spend one evening a month in a customer’s kitchen or lobby', 'Write, because most of our design is words'], you: ['You have shipped something that people use while they are busy with something else', 'You can show how a design got simpler', 'You are at ease with being wrong in front of others'] },
  { id: 'backend-engineer', title: 'Backend engineer', team: 'Product', where: 'Remote, UTC-1 to UTC+3', pay: '$95,000 to $118,000', hours: 'Full time', about: 'You keep the texts going out at 3 am, when bakers need them.', work: ['Own the part that decides who is asked next', 'Make a text arrive in seconds, in 31 countries', 'Take one week in six on call, with a day off after it'], you: ['You have run something that people notice when it stops', 'You would rather delete code than add it', 'You write things down'] },
  { id: 'support-lead', title: 'Support lead', team: 'Customers', where: 'Lisbon', pay: '$58,000 to $69,000', hours: 'Full time', about: 'You answer the phone at 5 pm on a Friday, and you like it.', work: ['Lead four people who help 1,840 places', 'Answer the hard calls yourself', 'Bring one thing a month to the product team that must change'], you: ['You have worked evenings in a restaurant, hotel or clinic', 'You stay calm when others are not', 'You speak English and one more language'] },
  { id: 'customer-success-hotels', title: 'Hotel partner', team: 'Customers', where: 'Copenhagen', pay: '$64,000 to $76,000', hours: 'Full time', about: 'You help hotels with several houses to share one list of people.', work: ['Set up new groups on site, for about a week each', 'Look after thirty hotels', 'Teach shift leads, not only directors'], you: ['You know what happens at a hotel at 2 am', 'You speak Danish or Swedish', 'You enjoy trains'] },
  { id: 'payroll-specialist', title: 'Payroll specialist', team: 'Operations', where: 'Remote in Europe', pay: '$32 an hour', hours: '20 hours a week', about: 'You make sure that a covered shift is also a paid shift.', work: ['Check how covered hours arrive in payroll', 'Keep the rules for nights and holidays current in nine countries', 'Explain them in one paragraph'], you: ['You have run payroll for people who work shifts', 'You notice when a number is off by one hour', 'You like short sentences'] },
  { id: 'evening-support', title: 'Evening support', team: 'Customers', where: 'Remote', pay: '$26 an hour', hours: 'Four evenings a week', about: 'You are there between 4 pm and midnight, when most shifts fall out.', work: ['Answer calls and chats from managers', 'Help new places set up their first sheet', 'Write down what people ask twice'], you: ['You know how an evening service feels', 'You type as clearly as you speak', 'You have a quiet room'] },
]
export const jobOf = (id) => jobs.find((j) => j.id === id)

export const team = [
  ['Started it', [['Founder, product', 'Nadia Brandt'], ['Founder, engineering', 'Elias Okoro']]],
  ['Build it', [['Engineering lead', 'Marta Kowal'], ['Texts and phones', 'Sam Ferreira'], ['Who is asked next', 'Yuki Arai'], ['Call sheet', 'Tilda Ström', 'Away until June. Covered by Anton Reis'], ['Design', 'Paulo Menezes'], ['Words', 'Grace Obi']]],
  ['Pick up the phone', [['Support lead', 'Could be you', '/jobs/support-lead'], ['Evenings', 'Lena Hart'], ['Evenings', 'Rui Costa'], ['Restaurants', 'Bram de Wit'], ['Clinics', 'Saoirse Kelly']]],
  ['Keep it running', [['Money', 'Ivo Petrov'], ['People', 'Amina Diallo'], ['Office and Monday soup', 'Helena Pinto']]],
]

export const story = [
  ['2022', 'Nadia ran a bar in Lisbon. One Saturday three people called in sick, and she poured drinks with a phone between her ear and her shoulder.'],
  ['2023', 'Elias, a regular, wrote a script that sent her texts one by one. It worked the first night. Four bars asked for it.'],
  ['2024', 'They gave it a name and a price. The bar got a new owner, who is still a customer.'],
  ['2025', 'Hotels came, then clinics. Clinics taught us to ask less.'],
  ['2027', '1,840 places, 16 people, and a rule that we all work one evening a month at a customer’s place.'],
]

export const releases = [
  { date: '2027-03-09', title: 'Ask two people at once', text: 'For a shift that starts within the hour, Understudy can ask two people at the same time. The first yes gets it, the other gets a thank you.', more: ['Turn it on for each job under Ask order', 'The person who was second is asked first the next time'], tag: 'New' },
  { date: '2027-02-16', title: 'Extra pay in the text', text: 'Offer more for a hard shift. The amount is part of the message, so nobody has to ask.', more: ['A limit for each shift, so extra pay does not surprise you', 'Shown as its own line for payroll'], tag: 'New' },
  { date: '2027-01-26', title: 'Quicker on old phones', text: 'The call sheet now opens in under a second on a six-year-old phone.', more: ['Pages are a third of their former size', 'The sheet still shows when the connection drops'], tag: 'Better' },
  { date: '2027-01-12', title: 'Rest that crosses midnight', text: 'The 11 hours of rest were counted wrong when a shift ended after midnight and the clocks changed. It affected 14 shifts, and we wrote to everyone involved.', more: [], tag: 'Fixed' },
  { date: '2026-12-01', title: 'Quiet hours', text: 'People choose when they may get a text. Outside those hours, Understudy moves on to the next person.', more: ['Everyone sets their own hours by replying HOURS', 'Managers see that someone is not free, but not why'], tag: 'New' },
]

export const roadmap = [
  ['Now', 'In the works, out this spring', [['swap', 'Swap a shift with a colleague', 'Two people agree by text, you approve it once.', 214], ['languages', 'Texts in 12 more languages', 'Each person picks their own.', 97]]],
  ['Next', 'Decided, not started', [['forecast', 'See a thin night coming', 'A note on Tuesday if Friday looks risky.', 341], ['certificates', 'Certificates that run out', 'A reminder a month before.', 126], ['calendar', 'Shifts in your own calendar', 'They move when the shift moves.', 188]]],
  ['Later', 'We want to. Tell us how much you do', [['nearby', 'Borrow people from places nearby', 'Only between places that both agree.', 402], ['voice', 'A phone call for people who do not text', 'With the same words and the same rules.', 73]]],
]

export const facts = [['Started', '2023, in Lisbon'], ['People', '16'], ['Places that use it', '1,840 in 31 countries'], ['Shifts covered in 2026', '412,000'], ['Time until covered', '6 minutes, half of the time'], ['Money', 'Paid for by customers, no investors']]
export const coverage = [['The Night Desk', 'The text that saved Friday', 'March 2027'], ['Back of House Weekly', 'Small tools for kitchens that work', 'January 2027'], ['Hotel Standard', 'One list for three hotels', 'November 2026'], ['Ward Notes', 'How a clinic learned to ask less', 'September 2026']]

/* Days with trouble in the last 90, counted back from today: [days ago, how bad, what] */
export const services = [
  ['Texts', 99.98, [[23, 'slow']]],
  ['Call sheet', 100, []],
  ['Phone apps', 99.95, [[23, 'slow'], [61, 'down']]],
  ['Payroll files', 99.99, [[40, 'slow']]],
]
export const incidents = [
  ['February 24', 'Texts were up to four minutes late', 'One phone company in Spain had trouble from 6:10 pm to 6:52 pm. We sent texts through another one. No shift was left open because of it.'],
  ['February 7', 'Payroll files arrived a day late', 'Our mistake. A file with a very long name stopped the ones behind it. It cannot happen again.'],
  ['January 17', 'Phone apps would not open for 38 minutes', 'An update went wrong at 9:20 am. Texts went out as usual. We now try each update with ten places first.'],
]
