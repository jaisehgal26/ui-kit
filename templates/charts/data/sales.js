import { day, sum } from '@/lib/format'

/* Sample sales, in dollars. Months run from January 2026 to February 2027. */
export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'].map((m, i) => (i === 0 ? 'Jan 26' : i === 12 ? 'Jan 27' : m))
const k = (list) => list.map((n) => n * 1000)
export const streams = [
  { name: 'Monthly plan', color: 'var(--chart-1)', values: k([182, 185, 189, 192, 196, 201, 205, 208, 214, 219, 225, 231, 236, 240]) },
  { name: 'Yearly plan', color: 'var(--chart-2)', values: k([96, 98, 101, 103, 106, 108, 111, 114, 119, 123, 130, 139, 144, 147]) },
  { name: 'Audiobooks', color: 'var(--chart-3)', values: k([38, 37, 41, 42, 44, 47, 52, 51, 49, 52, 55, 63, 60, 61]) },
  { name: 'Gift cards', color: 'var(--chart-4)', values: k([9, 14, 8, 10, 22, 9, 8, 8, 10, 13, 41, 74, 12, 23]) },
]
export const revenue = months.map((_, i) => sum(streams.map((s) => s.values[i])))

/* This quarter day by day: January and February are done, March runs to the 17th. */
const spread = (days, total, first) => {
  const weight = Array.from({ length: days }, (_, i) => 1 + Math.sin((i + first) * 1.7) * 0.16 + ([0, 1].includes((i + first) % 7) ? 0.3 : 0))
  return weight.map((w) => Math.round((w / sum(weight)) * total))
}
export const quarter = Array.from({ length: 90 }, (_, i) => day(new Date(Date.UTC(2027, 0, 1 + i))))
export const daily = [...spread(31, revenue[12], 0), ...spread(28, revenue[13], 3), ...spread(17, 268000, 3)]
const grow = (list) => { let all = 0; return list.map((n) => (all += n)) }
export const soFar = grow(daily)
export const plan = grow([...Array(31).fill(440000 / 31), ...Array(28).fill(455000 / 28), ...Array(31).fill(505000 / 31)]).map(Math.round)

/* Subscribers */
export const joined = [2900, 3050, 3120, 3000, 3260, 3340, 3480, 3390, 3510, 3720, 4280, 5140, 4630, 4210]
export const left = [2150, 2190, 2280, 2260, 2330, 2420, 2480, 2560, 2520, 2590, 2640, 2800, 3290, 3010]
export const subscribers = grow(joined.map((n, i) => n - left[i])).map((n) => n + 38970)

export const countries = [['United States', 171], ['United Kingdom', 78], ['India', 62], ['Germany', 48], ['Canada', 41], ['Everywhere else', 71]].map(([name, v]) => ({ name, value: v * 1000 }))
