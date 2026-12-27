/* Hotel Aurelio, 28 rooms on four floors. Made-up stays around Tuesday, March 16. */
export const days = 14
export const today = 2 /* the third day shown is today */
const names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const dates = Array.from({ length: days }, (_, i) => ({ day: names[i % 7], date: 14 + i, weekend: [0, 6].includes(i % 7) }))
export const dayName = (i) => `${dates[Math.min(i, days - 1)].day} ${dates[Math.min(i, days - 1)].date}`
export const kindOf = (door) => ({ 1: 'Corner suite', 4: 'Balcony', 7: 'Corner suite' })[door] ?? 'Classic'

/* room, first night, nights, guest, wish. The first night may be before the days shown. */
const stay = (room, from, nights, guest, wish = '') => ({ room, from, nights, guest, wish })
export const stays = [
  stay(401, 1, 4, 'Marta Oliveira', 'Late breakfast'), stay(402, 0, 3, 'J. and T. Ekström'), stay(403, 2, 3, 'Claude Marchetti', 'Extra pillow'), stay(404, -1, 5, 'Honor Whitcombe', 'Anniversary, flowers on Wednesday'), stay(406, 2, 2, 'Ravi Menon', 'Arrives after nine'), stay(407, 0, 6, 'The Aldous family', 'Cot in the room'),
  stay(301, 1, 2, 'Ingrid Solberg'), stay(302, 2, 4, 'Paulo Reis', 'Quiet room'), stay(303, 0, 4, 'Mei Tanaka'), stay(305, 1, 3, 'Louis Garnier'), stay(306, -2, 6, 'Ada Kowalska', 'Working from the room'), stay(307, 2, 1, 'Sam Doyle'),
  stay(201, 0, 5, 'Farah and Idris Nasser'), stay(202, 1, 2, 'Beatrix Lang'), stay(204, 2, 5, 'Oliver Stone-Hughes', 'Allergic to feathers'), stay(205, 1, 4, 'Elena Petrova'), stay(206, 0, 3, 'Gus Lindgren', 'Dog, small'),
  stay(101, 1, 3, 'Nadia Costa'), stay(103, 0, 4, 'Winston Achebe', 'No stairs'), stay(104, 2, 2, 'Clara and Ben Hart'), stay(105, 1, 1, 'Tomás Rueda'), stay(107, -1, 4, 'Vera Lindholm'),
  stay(402, 4, 5, 'Ulla Brandt'), stay(403, 6, 4, 'Dana Whitlock'), stay(404, 5, 3, 'Yann Morel'), stay(405, 4, 6, 'The Okonjo party'), stay(406, 5, 7, 'Rosa Vidal'), stay(401, 6, 6, 'Henrik Vos'), stay(407, 8, 5, 'Priya Shah'),
  stay(301, 4, 3, 'Leo Farrow'), stay(303, 5, 5, 'Anouk Peeters'), stay(304, 3, 4, 'Miles Carver'), stay(305, 5, 2, 'Sofia Greco'), stay(307, 4, 8, 'Edgar Toth'), stay(302, 7, 4, 'Lina Haas'), stay(304, 9, 5, 'Tariq Aziz'),
  stay(201, 6, 4, 'June Park'), stay(202, 4, 7, 'Otis Bell'), stay(203, 5, 3, 'Carmen Ruiz'), stay(206, 4, 3, 'Noor van Dijk'), stay(207, 3, 6, 'Alba Fontaine'), stay(204, 8, 4, 'Pavel Novak'), stay(205, 6, 5, 'Grace Lin'),
  stay(101, 5, 6, 'Theo Berg'), stay(102, 4, 3, 'Iris Malone'), stay(103, 5, 4, 'Hassan Karim'), stay(105, 3, 8, 'Mona Eide'), stay(106, 5, 2, 'Felix Roth'), stay(107, 4, 5, 'Joan Abbott'), stay(104, 6, 6, 'Kofi Mensah'),
]
const closed = { 203: 'Bathroom being repaired', 106: 'Kept for staff' }
/* state: in, coming (arrives today), empty or closed */
export const rooms = [4, 3, 2, 1].flatMap((floor) => [1, 2, 3, 4, 5, 6, 7].map((door) => {
  const room = floor * 100 + door
  const tonight = stays.find((s) => s.room === room && s.from <= today && s.from + s.nights > today)
  return { room, floor, door, kind: kindOf(door), stay: tonight, state: closed[room] ? 'closed' : !tonight ? 'empty' : tonight.from === today ? 'coming' : 'in', why: closed[room] }
}))
export const filled = Array.from({ length: days }, (_, i) => stays.filter((s) => s.from <= i && s.from + s.nights > i).length)

/* Rooms to make ready today: number, what to do, who comes next */
export const work = [
  { name: 'To clean', empty: 'Nothing left to clean', cards: [[302, 'Guest left at 9:40', 'Paulo Reis at 15:00', 'soon'], [406, 'Guest left at 10:15', 'Ravi Menon after 21:00'], [104, 'Guest left at 10:20', 'Clara and Ben Hart at 16:00'], [405, 'Empty tonight', 'Next guest on Thursday'], [207, 'Empty tonight', 'Next guest on Wednesday']] },
  { name: 'Being cleaned', empty: 'Nobody is cleaning', cards: [[403, 'Rosalind, since 10:30', 'Claude Marchetti at 14:00', 'soon'], [307, 'Emil, since 10:45', 'Sam Doyle at 17:00']] },
  { name: 'To check', empty: 'Nothing to check', cards: [[204, 'No feather pillows', 'Oliver Stone-Hughes at 15:30', 'soon']] },
  { name: 'Ready', empty: 'Drop a finished room here', cards: [[102, 'Checked at 9:50', 'Next guest on Thursday'], [304, 'Checked at 10:05', 'Next guest on Wednesday']] },
]
