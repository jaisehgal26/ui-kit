/* Halden House, solar panels and a battery. Made-up Tuesday, March 16, 13:20. Power in kW for each half hour of the day. */
export const now = 13.33
export const slots = Array.from({ length: 48 }, (_, i) => i / 2)
const bump = (h, at, wide, high) => high * Math.exp(-(((h - at) / wide) ** 2))
export const made = slots.map((h) => (h < 6.5 || h > 18.5 ? 0 : Math.max(0, 4.9 * Math.sin(((h - 6.5) / 12) * Math.PI) ** 1.4 - bump(h, 11, 0.6, 1.5))))
export const base = slots.map((h) => 0.32 + bump(h, 7.25, 0.8, 1.5) + bump(h, 12.75, 0.7, 1.1) + bump(h, 19, 1.4, 2.1) + bump(h, 21.5, 1, 0.7))
export const total = (list, until = 24) => list.reduce((sum, kw, i) => sum + (slots[i] < until ? kw / 2 : 0), 0)
export const at = (hour) => Math.min(47, Math.floor(hour * 2))

/* What a kilowatt-hour costs from the grid, and what you get for one you send there */
export const price = { buy: 0.34, sell: 0.08 }
/* power in kW, long and start in hours */
export const devices = [
  { id: 'car', name: 'Car', power: 2.6, long: 4, start: 18, note: '40 km for tomorrow' },
  { id: 'washer', name: 'Washing machine', power: 0.9, long: 2, start: 20, note: 'Towels, 60 degrees' },
  { id: 'water', name: 'Hot water', power: 1.5, long: 2.5, start: 5.5, note: '200 liters' },
  { id: 'dishes', name: 'Dishwasher', power: 0.8, long: 1.5, start: 21, note: 'Half full' },
]
/* Each device takes the sun that is left after the house and the devices before it. */
export const costs = (starts) => {
  const spare = made.map((kw, i) => Math.max(0, kw - base[i]))
  return devices.map((device, d) => {
    let cost = 0, sun = 0
    for (let h = starts[d]; h < starts[d] + device.long; h += 0.5) {
      const i = at(h)
      const free = Math.min(spare[i], device.power)
      spare[i] -= free
      sun += free / 2
      cost += (free * price.sell + (device.power - free) * price.buy) / 2
    }
    return { cost, sun: sun / (device.power * device.long) }
  })
}
/* Until now: the house comes first, the rest of the sun fills the battery, and the grid helps before sunrise. */
const direct = total(made.map((kw, i) => Math.min(kw, base[i])), now)
export const flows = [['Roof', 'House', direct], ['Roof', 'Battery', total(made, now) - direct], ['Grid', 'House', total(base, now) - direct]].map(([from, to, value]) => ({ from, to, value: Math.round(value * 10) / 10 }))

export const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar']
export const monthly = { made: [486, 572, 611, 634, 548, 421, 268, 142, 98, 121, 214, 197], used: [342, 311, 296, 318, 305, 322, 371, 428, 497, 512, 438, 224] }
/* One value a day from April 1, 2026 to March 16, 2027 */
export const yearDays = Array.from({ length: 350 }, (_, i) => {
  const season = 0.55 + 0.45 * Math.cos(((i - 81) / 365) * 2 * Math.PI)
  const cloud = 0.62 + 0.38 * Math.sin(i * 1.93) * Math.cos(i * 0.71)
  return Math.round((2 + 23 * season * cloud) * 10) / 10
})
