import { LineChart } from '@/components/charts'
import { names, tableOf } from '@/components/parts'
import { months, revenue, streams } from '@/data/sales'
import { visits } from '@/data/traffic'
import { day } from '@/lib/format'

const four = visits.slice(-28)
const days = four.map((d) => day(d.date))
const single = [{ name: 'Visitors', color: 'var(--chart-1)', values: four.map((d) => d.value) }]
const quarter = months.slice(0, 12)
const year = [{ name: '2026', color: 'var(--chart-1)', values: revenue.slice(0, 12) }, { name: '2025', color: 'var(--ui-muted)', faint: true, values: [221, 228, 236, 239, 255, 251, 262, 268, 271, 290, 344, 402].map((n) => n * 1000) }]
/* Growth since the first month, so sources of very different size can be compared. */
const grown = streams.slice(0, 3).map((s, i) => ({ name: ['Monthly', 'Yearly', 'Audio'][i], color: i === 2 ? 'var(--chart-1)' : 'var(--ui-muted)', faint: i !== 2, values: s.values.map((v) => (v / s.values[0]) * 100) }))
const price = [{ name: 'Price of the yearly plan', color: 'var(--chart-1)', shape: 'step', area: true, values: [48, 48, 48, 60, 60, 60, 60, 60, 60, 72, 72, 72, 72, 72] }]

export const line = [
  { id: 'one-line', name: 'One line', use: 'One thing over time. Point at it, or use the arrow keys, to read each day.', table: tableOf('Day', days, single), chart: (p) => <LineChart label="Visitors a day over four weeks" labels={days} series={single} scaleUnit="short" {...p} /> },
  { id: 'then-and-now', name: 'Now and then', use: 'The same months a year apart. The older year stays gray, so it reads as background.', items: names(year), table: tableOf('Month', quarter, year, 'dollars'), chart: (p) => <LineChart label="Revenue by month in 2026 and 2025" labels={quarter} series={year} unit="dollars" scaleUnit="cash" {...p} /> },
  { id: 'many-lines', name: 'Many lines, one that matters', use: 'Growth since January 2026, which counts as 100. Names sit at the end of each line, so there is no key to look up.', table: tableOf('Month', months, grown, 'score'), chart: (p) => <LineChart label="Growth of three sources of revenue since January 2026. Audiobooks grew the fastest." labels={months} series={grown} unit="score" from={80} names {...p} /> },
  { id: 'steps', name: 'Steps', use: 'For values that stay the same until someone changes them, such as a price or a limit.', table: tableOf('Month', months, price, 'dollars'), chart: (p) => <LineChart label="Price of the yearly plan, which rose twice" labels={months} series={price} unit="dollars" notes={p.bare ? [] : [{ at: 3, text: 'To $60' }, { at: 9, text: 'To $72' }]} {...p} /> },
]
