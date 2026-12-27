/* Larch Street Practice. A made-up Tuesday morning, March 16. Times are hours, so 10.25 is a quarter past ten. */
export const now = 10.4
export const opens = 8
export const closes = 13
export const rooms = [
  { id: 'hale', name: 'Dr. Hale', note: 'Room 1' },
  { id: 'osei', name: 'Dr. Osei', note: 'Room 2' },
  { id: 'varga', name: 'Dr. Varga', note: 'Room 3' },
  { id: 'nurse', name: 'Nurse Lind', note: 'Treatment room' },
]
/* state: done, room (being seen), waiting, booked or free */
const visit = (room, at, quarters, state, name, reason, came) => ({ room, at, quarters, state, name, reason, came })
export const visits = [
  visit('hale', 8, 1, 'done', 'Oskar Brandt', 'Blood pressure check'),
  visit('hale', 8.25, 2, 'done', 'Ines Carvalho', 'First visit'),
  visit('hale', 9, 1, 'done', 'Tom Whitlock', 'Sore throat'),
  visit('hale', 9.5, 2, 'done', 'Ruth Adeyemi', 'Diabetes review'),
  visit('hale', 10.25, 1, 'room', 'Samir Haddad', 'Back pain'),
  visit('hale', 10.5, 1, 'waiting', 'Nora Lindqvist', 'Migraine', 10.1),
  visit('hale', 10.75, 2, 'booked', 'Peter Vance', 'Results and next steps'),
  visit('hale', 11.5, 1, 'free'),
  visit('hale', 11.75, 1, 'booked', 'Leila Marsh', 'Repeat prescription'),
  visit('osei', 8.5, 2, 'done', 'Hugo Bennet', 'Knee injury'),
  visit('osei', 9.25, 1, 'done', 'Yuki Tan', 'Rash'),
  visit('osei', 9.75, 2, 'done', 'Marta Silva', 'Pregnancy, 24 weeks'),
  visit('osei', 10.25, 2, 'room', 'Edith Crane', 'Memory concerns'),
  visit('osei', 10.75, 1, 'waiting', 'Jonas Weber', 'Chest cough', 10.3),
  visit('osei', 11, 1, 'free'),
  visit('osei', 11.25, 3, 'booked', 'Amara Diallo', 'Minor surgery'),
  visit('varga', 9, 1, 'done', 'Colin Reyes', 'Ear infection'),
  visit('varga', 9.25, 2, 'done', 'Frida Holm', 'Asthma review'),
  visit('varga', 10, 1, 'waiting', 'Bea Thornton', 'Child, high fever', 9.85),
  visit('varga', 10.5, 2, 'booked', 'Daniel Kim', 'Travel vaccines'),
  visit('varga', 11.25, 1, 'free'),
  visit('varga', 11.5, 2, 'booked', 'Greta Moss', 'Sleep problems'),
  visit('nurse', 8, 1, 'done', 'Alan Pryce', 'Blood test'),
  visit('nurse', 8.5, 1, 'done', 'Sofia Conti', 'Dressing'),
  visit('nurse', 9.25, 1, 'done', 'Owen Blake', 'Blood test'),
  visit('nurse', 10.25, 1, 'waiting', 'Mina Farouk', 'Vaccination', 10.2),
  visit('nurse', 10.75, 1, 'booked', 'Karl Nyberg', 'Blood test'),
  visit('nurse', 11.25, 1, 'booked', 'Paula Grant', 'Dressing'),
  visit('nurse', 12, 1, 'free'),
]

/* Lab results. Each value has a normal range from low to high, and the ends of the drawn scale. */
const value = (name, now, unit, low, high, from, to, before) => ({ name, now, unit, low, high, from, to, before })
export const results = [
  { id: 'vance', name: 'Peter Vance', age: 58, test: 'Kidney and liver', by: 'Dr. Hale', came: 'today at 8:12', note: 'Has an appointment at 10:45 today. Takes ramipril.', values: [value('Creatinine', 131, 'µmol/L', 60, 110, 30, 180, [98, 104, 112, 119, 131]), value('Potassium', 5.4, 'mmol/L', 3.5, 5.1, 2.5, 6.5, [4.6, 4.7, 4.9, 5.1, 5.4]), value('ALT', 31, 'U/L', 10, 45, 0, 90, [28, 33, 30, 29, 31])] },
  { id: 'adeyemi', name: 'Ruth Adeyemi', age: 64, test: 'Diabetes review', by: 'Dr. Hale', came: 'today at 8:12', note: 'Changed to a new dose in December.', values: [value('HbA1c', 52, 'mmol/mol', 20, 48, 10, 100, [71, 68, 63, 57, 52]), value('Cholesterol', 4.4, 'mmol/L', 2.5, 5, 1, 8, [5.6, 5.3, 4.9, 4.6, 4.4])] },
  { id: 'pryce', name: 'Alan Pryce', age: 41, test: 'Iron', by: 'Dr. Varga', came: 'yesterday at 16:40', note: 'Tired for two months. Vegetarian.', values: [value('Hemoglobin', 118, 'g/L', 130, 170, 80, 200, [141, 138, 131, 126, 118]), value('Ferritin', 9, 'µg/L', 30, 300, 0, 350, [64, 51, 33, 18, 9])] },
  { id: 'holm', name: 'Frida Holm', age: 29, test: 'Thyroid', by: 'Dr. Varga', came: 'yesterday at 16:40', note: 'Routine check, no symptoms.', values: [value('TSH', 2.1, 'mU/L', 0.4, 4, 0, 6, [2.4, 1.9, 2.2, 2.0, 2.1]), value('Free T4', 15, 'pmol/L', 12, 22, 5, 30, [14, 16, 15, 15, 15])] },
  { id: 'blake', name: 'Owen Blake', age: 36, test: 'Blood count', by: 'Dr. Osei', came: 'on Friday at 11:05', note: 'Before a small operation.', values: [value('Hemoglobin', 149, 'g/L', 130, 170, 80, 200, [151, 148, 150, 147, 149]), value('Platelets', 244, '10⁹/L', 150, 400, 0, 500, [251, 239, 246, 240, 244])] },
]
export const outside = ({ now, low, high }) => (now > high ? 'High' : now < low ? 'Low' : '')

export const patient = {
  name: 'Ruth Adeyemi', born: 'June 4, 1962', age: 64, doctor: 'Dr. Hale', phone: '+1 555 0142', allergy: 'penicillin. Rash in 2009.',
  conditions: ['Type 2 diabetes, since 2016', 'High blood pressure, since 2012'],
  medicines: [['Metformin', '1 g, twice a day', '18 days left'], ['Amlodipine', '5 mg, mornings', '18 days left'], ['Atorvastatin', '20 mg, evenings', '4 days left']],
  months: ['Apr', 'Jun', 'Aug', 'Oct', 'Dec', 'Jan', 'Feb', 'Mar'],
  upper: [158, 154, 149, 151, 146, 141, 138, 134],
  lower: [94, 92, 90, 91, 88, 86, 84, 82],
  history: [
    ['Today, 9:30', 'Dr. Hale', 'Diabetes review. Blood pressure 134 over 82, the lowest in a year. Walks every morning. Keep the dose.'],
    ['January 12', 'Nurse Lind', 'Foot check, all normal. Flu vaccine given.'],
    ['December 3', 'Dr. Hale', 'HbA1c still 63. Metformin raised to 1 g twice a day.'],
    ['August 19', 'Dr. Osei', 'Sprained left ankle. Rest and ice, no X-ray needed.'],
  ],
}
