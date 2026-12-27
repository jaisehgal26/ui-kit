/* Fernhill School. Ms. Adler teaches science. Made-up class 7B, Tuesday, March 16, third lesson. */
const first = ['Amira', 'Ben', 'Chloe', 'Dmitri', 'Elif', 'Finn', 'Grace', 'Hamza', 'Isla', 'Jonas', 'Kavya', 'Leo', 'Maja', 'Noah', 'Olive', 'Pablo', 'Quinn', 'Rosa', 'Sami', 'Tilda', 'Umar', 'Vera', 'Wes', 'Yuna']
const last = ['Saleh', 'Archer', 'Dubois', 'Volkov', 'Kaya', 'Murphy', 'Okoro', 'Rashid', 'Campbell', 'Berg', 'Nair', 'Santoro', 'Nowak', 'Fischer', 'Hart', 'Ramos', 'Ellery', 'Mancini', 'Korhonen', 'Strand', 'Baig', 'Petrenko', 'Coleman', 'Seo']
export const pupils = first.map((name, i) => ({ name, last: last[i], id: i }))
/* What the teacher should know today */
export const hints = { 3: 'Dentist until 10:45', 10: 'Forgot her glasses', 19: 'Back after a week at home' }
export const states = ['here', 'late', 'away']

export const tasks = ['Cells', 'Plant project', 'Forces quiz', 'Lab report', 'Electricity']
const base = [88, 61, 74, 45, 92, 68, 81, 57, 95, 70, 84, 49, 77, 66, 90, 58, 73, 86, 63, 79, 52, 94, 41, 83]
export const marks = base.map((b, i) => tasks.map((_, t) => ((i * 7 + t * 5) % 23 === 0 ? null : Math.max(18, Math.min(100, Math.round(b + Math.sin(i * 3.1 + t * 1.9) * 9 + (t - 2) * (i % 3 === 0 ? -3 : 1.5)))))))
export const bands = ['Under 50', '50 to 59', '60 to 69', '70 to 79', '80 to 89', '90 and up']
export const spread = (averages) => bands.map((_, i) => averages.filter((n) => (i === 0 ? n < 50 : i === 5 ? n >= 90 : n >= 40 + i * 10 && n < 50 + i * 10)).length)

export const periods = ['8:30', '9:20', '10:15', '11:15', '12:05', '13:40']
export const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
export const classes = { '6D': 3, '7B': 1, '8A': 2, '9C': 4 }
/* day, period, class, room, topic, plan */
const lesson = (day, period, group, room, topic, plan = '') => ({ day, period, group, room, topic, plan })
export const lessons = [
  lesson(0, 0, '8A', 'Lab 1', 'Acids at home', 'Bring red cabbage'), lesson(0, 2, '6D', 'Room 12', 'The water cycle', 'Kettle and cold plate'), lesson(0, 3, '9C', 'Lab 2', 'Inheritance', 'Pea plant cards'),
  lesson(1, 0, '9C', 'Lab 2', 'Dominant genes', 'Finish the pea cards'), lesson(1, 2, '7B', 'Lab 1', 'Simple circuits', 'Batteries, 12 bulbs, clips'), lesson(1, 4, '8A', 'Lab 1', 'Measuring pH', 'Indicator strips'),
  lesson(2, 1, '6D', 'Room 12', 'Clouds in a jar'), lesson(2, 2, '8A', 'Room 9', 'Salts', 'Quiz, 15 minutes'), lesson(2, 5, '7B', 'Lab 1', 'Series and parallel', 'Same kit as Tuesday'),
  lesson(3, 0, '7B', 'Room 9', 'Drawing circuits'), lesson(3, 3, '9C', 'Lab 2', 'Punnett squares', 'Print the squares'), lesson(3, 4, '6D', 'Outside', 'Rain gauges'),
  lesson(4, 1, '9C', 'Lab 2', 'Test preparation'), lesson(4, 2, '8A', 'Lab 1', 'Volcano day', 'Vinegar, soda, aprons'), lesson(4, 3, '7B', 'Lab 1', 'Build a flashlight'),
]
