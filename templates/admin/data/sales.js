import { sum } from '@/lib/format'
import { shops } from './store'

/* Sample takings: 26 weeks up to yesterday, for each shop. Replace `days` with your own numbers. */
const last = Date.UTC(2027, 2, 17)
const wave = (i, a, b) => Math.sin(i * a + b) * 0.5 + Math.sin(i * a * 2.7 + b * 3) * 0.3

export const days = Array.from({ length: 182 }, (_, i) => {
  const date = new Date(last - (181 - i) * 864e5)
  const weekend = [0, 6].includes(date.getUTCDay())
  const growth = 0.78 + (i / 182) * 0.44
  return {
    date,
    web: Math.round((520 + wave(i, 0.9, 1) * 140 + (weekend ? 110 : 0)) * growth),
    harbor: Math.round((310 + wave(i, 1.3, 2) * 85 + (weekend ? 140 : 0)) * growth),
    market: weekend ? Math.round((640 + wave(i, 0.5, 3) * 180) * growth) : 0,
    trade: date.getUTCDay() === 2 ? Math.round((820 + wave(i, 0.3, 1) * 260) * growth) : 0,
  }
})

export const takings = (day) => sum(shops.map((shop) => day[shop.id]))
export const shortDate = (date) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })

/* The last n days, and the n days before them. */
export const period = (n) => {
  const now = days.slice(-n)
  const before = days.slice(-2 * n, -n)
  const [total, was] = [now, before].map((list) => sum(list.map(takings)))
  return { now, before, total, was, change: total / was - 1, orders: Math.round(total / 58.2), byShop: shops.map((shop) => ({ ...shop, total: sum(now.map((day) => day[shop.id])) })) }
}

/* Adds neighbouring days together, so long periods stay readable as columns. */
export const inBuckets = (list, size) => Array.from({ length: Math.ceil(list.length / size) }, (_, i) => {
  const part = list.slice(i * size, (i + 1) * size)
  return { date: part[0].date, ...Object.fromEntries(shops.map((shop) => [shop.id, sum(part.map((day) => day[shop.id]))])) }
})

/* Orders for each weekday and hour, 8 am to 7 pm, over 4 weeks. */
export const busy = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, d) => ({
  day,
  hours: Array.from({ length: 12 }, (_, h) => Math.max(1, Math.round((d > 4 ? 21 : 11) * Math.exp(-((h - (d > 4 ? 3.5 : 4.5)) ** 2) / 14) + (h > 8 ? 4 : 0) + wave(d * 12 + h, 1.7, 1) * 3))),
}))
