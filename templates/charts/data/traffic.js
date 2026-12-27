import { sum } from '@/lib/format'

/* Sample visitors: 26 weeks up to March 17, 2027. The last four weeks add up to 330,000. */
const last = Date.UTC(2027, 2, 17)
const raw = Array.from({ length: 182 }, (_, i) => {
  const date = new Date(last - (181 - i) * 864e5)
  const evening = [0, 6].includes(date.getUTCDay()) ? 0.22 : 0
  return { date, n: (0.78 + (i / 182) * 0.3) * (1 + Math.sin(i * 0.9) * 0.05 + Math.sin(i * 2.3) * 0.04 + evening) }
})
const size = 330000 / sum(raw.slice(-28).map((d) => d.n))
export const visits = raw.map(({ date, n }) => ({ date, value: Math.round(n * size) }))
visits.at(-1).value += 330000 - sum(visits.slice(-28).map((d) => d.value)) // rounding

export const now = [31, 28, 34, 40, 38, 42, 37, 35, 44, 47, 41, 39, 46, 52, 49, 45, 51, 58, 54, 50, 47, 55, 61, 57, 53, 59, 64, 60, 56, 62]

/* Where people come from, where they land and what they do. Last four weeks. */
const node = (id, name, value, color = 'var(--ui-muted)') => ({ id, name, value: value * 1000, color })
export const columns = [
  [node('search', 'Search', 140, 'var(--chart-1)'), node('direct', 'Direct', 90, 'var(--chart-2)'), node('social', 'Social', 60, 'var(--chart-3)'), node('mail', 'Newsletter', 40, 'var(--chart-4)')],
  [node('home', 'Home', 108), node('books', 'Book pages', 120), node('journal', 'Journal', 76), node('pricing', 'Pricing', 26)],
  [node('trial', 'Started a trial', 26, 'var(--chart-1)'), node('more', 'Kept looking', 149), node('gone', 'Left', 155)],
]
export const links = [
  ['search', 'home', 34], ['search', 'books', 72], ['search', 'journal', 28], ['search', 'pricing', 6],
  ['direct', 'home', 62], ['direct', 'books', 14], ['direct', 'journal', 4], ['direct', 'pricing', 10],
  ['social', 'home', 12], ['social', 'books', 18], ['social', 'journal', 30],
  ['mail', 'books', 16], ['mail', 'journal', 14], ['mail', 'pricing', 10],
  ['home', 'trial', 9], ['home', 'more', 51], ['home', 'gone', 48],
  ['books', 'trial', 8], ['books', 'more', 64], ['books', 'gone', 48],
  ['journal', 'trial', 2], ['journal', 'more', 26], ['journal', 'gone', 48],
  ['pricing', 'trial', 7], ['pricing', 'more', 8], ['pricing', 'gone', 11],
].map(([from, to, value]) => ({ from, to, value: value * 1000 }))

export const funnel = [['Visited', 330000], ['Opened a book', 149000], ['Started a trial', 26000], ['Read three days', 11400], ['Subscribed', 4210]].map(([name, value]) => ({ name, value }))
export const devices = [['Phone', 201300, 1], ['Computer', 95700, 2], ['Tablet', 33000, 3]].map(([name, value, c]) => ({ name, value, color: `var(--chart-${c})` }))

export const pages = [
  ['Home', '/', 108000, 41, [21, 22, 24, 23, 26, 25, 27]],
  ['The Salt Road', '/books/the-salt-road', 38200, 128, [2, 3, 3, 5, 8, 9, 10]],
  ['Best of winter', '/journal/best-of-winter', 31400, 164, [9, 11, 10, 8, 7, 5, 4]],
  ['Pricing', '/pricing', 26000, 57, [5, 6, 6, 7, 6, 7, 8]],
  ['A House of Nine Doors', '/books/a-house-of-nine-doors', 22900, 112, [6, 5, 6, 6, 5, 6, 6]],
  ['How to read more', '/journal/how-to-read-more', 18700, 203, [4, 4, 5, 4, 5, 5, 6]],
  ['Slow Mornings', '/books/slow-mornings', 14300, 96, [5, 5, 4, 4, 4, 3, 3]],
].map(([name, path, visitors, seconds, trend]) => ({ name, path, visitors, seconds, trend }))

export const hours = Array.from({ length: 24 }, (_, h) => `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`)
export const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((name, d) => ({
  name,
  cells: hours.map((_, h) => {
    const bump = (at, wide, high) => high * Math.exp(-((h - at) ** 2) / wide)
    const n = d > 4 ? bump(10.5, 9, 560) + bump(21, 8, 620) : bump(8, 2.5, 420) + bump(13, 5, 330) + bump(21.5, 6, 780)
    return Math.round(n + 45 + Math.sin(d * 5 + h * 1.9) * 22)
  }),
}))
