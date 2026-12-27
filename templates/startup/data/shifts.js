/*
  The call sheet on the home page.
  asks: who gets a text when this person cannot come, in order: [name, minutes until they answer, answer, yes?]
*/
export const place = { name: 'Marrow', day: 'Friday, March 19', start: '4:52 pm' }

export const shifts = [
  { id: 'lead', job: 'Kitchen lead', from: '4 pm', to: '11 pm', name: 'Priya Nair', pay: 168, asks: [['Joon Park', 3, 'I can lead if someone takes prep', true]] },
  { id: 'grill', job: 'Grill', from: '5 pm', to: '11 pm', name: 'Tomas Lund', pay: 124, asks: [['Rafa Ortiz', 2, 'Sorry, away this weekend', false], ['Ines Duarte', 4, 'Yes, on my way', true]] },
  { id: 'bar', job: 'Bar', from: '5 pm', to: 'midnight', name: 'Amara Cole', pay: 133, asks: [['Ned Farrow', 1, 'Yes', true]] },
  { id: 'floor', job: 'Floor', from: '5 pm', to: '11 pm', name: 'Leo Brandt', pay: 108, asks: [['Mina Sato', 5, 'Not tonight, sorry', false], ['Theo Quist', 3, 'Can I come at 5:30?', true]] },
  { id: 'floor-late', job: 'Floor, late', from: '6 pm', to: '11 pm', name: 'Sofia Reyes', pay: 92, asks: [['Ada Voss', 2, 'Yes please', true]] },
  { id: 'dishes', job: 'Dishes', from: '6 pm', to: 'midnight', name: 'Karim Haddad', pay: 102, asks: [['Paul Renner', 4, 'No, I have class', false], ['Bea Lindqvist', 2, 'Yes, see you at 6', true]] },
]

/* Who can work the grill, for the list that sorts itself */
export const grill = [
  { name: 'Rafa Ortiz', hours: 18, rate: 21, away: 9 },
  { name: 'Ines Duarte', hours: 24, rate: 19, away: 4 },
  { name: 'Joon Park', hours: 31, rate: 24, away: 12 },
  { name: 'Theo Quist', hours: 26, rate: 23, away: 21 },
]
export const orders = [
  ['hours', 'Fewest hours', (p) => `${p.hours} hours this week`],
  ['rate', 'Lowest cost', (p) => `$${p.rate} an hour`],
  ['away', 'Lives closest', (p) => `${p.away} minutes away`],
]

export const rules = [
  ['Rest between two shifts', '11 hours'],
  ['Most hours in a week', '40, then ask me'],
  ['Under 18', 'Not after 10 pm'],
  ['On holiday or sick', 'Never asked'],
  ['Texts to one person', '2 a day'],
]

/* Minutes until a shift was covered, in percent of all shifts in 2026 */
export const speed = { labels: ['0 to 3', '4 to 6', '7 to 9', '10 to 15', '16 to 30', '31 to 60', 'Longer'], values: [21, 30, 17, 13, 9, 5, 5] }

export const message = [
  ['en', 'English', 'Hi Ines, can you work the grill tonight, 5 pm to 11 pm? It pays $124. Reply YES or NO.', 'YES'],
  ['es', 'Spanish', 'Hola Ines, ¿puedes trabajar en la parrilla esta noche, de 17:00 a 23:00? Se pagan 124 $. Responde SÍ o NO.', 'SÍ'],
  ['fr', 'French', 'Bonjour Ines, peux-tu tenir le grill ce soir, de 17 h à 23 h ? C’est payé 124 $. Réponds OUI ou NON.', 'OUI'],
  ['de', 'German', 'Hallo Ines, kannst du heute Abend von 17 bis 23 Uhr am Grill arbeiten? Du bekommst 124 $. Antworte JA oder NEIN.', 'JA'],
]
