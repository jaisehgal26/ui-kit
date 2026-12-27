/* Sample reading habits. */
const last = Date.UTC(2027, 2, 17)

/* People who opened a book, each day for a year. */
export const year = Array.from({ length: 365 }, (_, i) => {
  const date = new Date(last - (364 - i) * 864e5)
  const month = date.getUTCMonth()
  const season = 1 + Math.cos(((month + date.getUTCDate() / 30) / 12) * Math.PI * 2) * 0.13
  const sunday = { 0: 0.24, 6: 0.14, 5: -0.08 }[date.getUTCDay()] ?? 0
  const holiday = month === 11 && date.getUTCDate() > 23 ? 0.32 : 0
  return { date, value: Math.round(16800 * (1 + (i / 365) * 0.42) * (season + sunday + holiday + Math.sin(i * 1.3) * 0.05)) }
})

/* Of the people who joined in a month, how many still read in the months after. */
export const months = ['At start', 'Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5']
export const stay = [
  { name: 'Sep', cells: [100, 71, 60, 54, 51, 49] },
  { name: 'Oct', cells: [100, 72, 62, 56, 53, null] },
  { name: 'Nov', cells: [100, 74, 65, 60, null, null] },
  { name: 'Dec', cells: [100, 63, 52, null, null, null] },
  { name: 'Jan', cells: [100, 78, null, null, null, null] },
  { name: 'Feb', cells: [100, null, null, null, null, null] },
]

export const spans = ['1 to 5', '6 to 10', '11 to 15', '16 to 20', '21 to 25', '26 to 30', '31 to 40', '41 to 50', '51 to 60', '61 to 90', '91 and up']
export const minutes = [1600, 2860, 3950, 4290, 3870, 3280, 2770, 1600, 920, 590, 250]

export const kinds = ['Novels', 'Mystery', 'History', 'Science', 'Poetry', 'Comics']
export const tastes = [
  { name: 'On a phone', color: 'var(--chart-1)', values: [62, 88, 34, 41, 73, 90] },
  { name: 'On a tablet', color: 'var(--chart-2)', values: [91, 64, 82, 70, 38, 47] },
]

/* finished: share of readers who reach the last page */
export const books = [
  ['The Salt Road', 'Ilse Marten', 412, 61, 9800, 1, 'right'],
  ['A House of Nine Doors', 'Tomi Adeyo', 318, 68, 7400, 1],
  ['Slow Mornings', 'Hana Brandt', 146, 84, 6900, 2],
  ['Small Gods of the River', 'Arjun Vale', 524, 43, 5200, 1],
  ['The Last Lamplighter', 'Ro Castell', 268, 77, 8100, 1, 'right'],
  ['What the Tide Kept', 'Mara Quill', 386, 52, 3900, 1],
  ['A Short Walk Home', 'Ben Osei', 98, 91, 4600, 2, 'right'],
  ['The Map Room', 'Lena Fjord', 640, 34, 4300, 3, 'left'],
  ['How Bridges Sing', 'Petra Lind', 356, 47, 2800, 3],
  ['Winter Bees', 'Omar Reyes', 212, 72, 3300, 3],
  ['Letters to a Lighthouse', 'Ines Roca', 174, 80, 3700, 2],
  ['The Quiet Engine', 'Sam Whitlock', 472, 39, 3100, 3],
].map(([name, author, length, finished, readers, kind, tag]) => ({ name, author, length, finished, readers, kind, tag }))
export const bookKinds = ['Novels', 'Short reads', 'True stories']

/* Finish rate before and after chapters were split into short parts. */
export const split = [['Mystery', 62, 74], ['Novels', 51, 60], ['Poetry', 70, 75], ['History', 34, 49], ['Science', 31, 44], ['Comics', 83, 82]].map(([name, a, b]) => ({ name, a, b }))
