import { names } from '@/components/parts'
import { Donut, Rings } from '@/components/charts'
import { streams } from '@/data/sales'
import { devices } from '@/data/traffic'
import { cash, number, sum } from '@/lib/format'

const february = streams.map((s) => ({ name: s.name, color: s.color, value: s.values.at(-1) }))
const goals = [{ name: 'Read three days', value: 82, color: 'var(--chart-1)' }, { name: 'Finish a book', value: 61, color: 'var(--chart-2)' }, { name: 'Tell a friend', value: 34, color: 'var(--chart-3)' }]
const split = [{ name: 'Members', value: 212, color: 'var(--chart-1)' }, { name: 'Guests', value: 76, color: 'var(--chart-2)' }]
const rows = (parts) => ({ head: ['Part', 'Value'], rows: parts.map((p) => [p.name, number(p.value)]) })

export const round = [
  { id: 'ring', name: 'Ring', use: 'Two to four parts of one total. The total goes in the middle.', items: names(february), table: rows(february), chart: () => <Donut label="Revenue in February by source" parts={february} unit="dollars" big={cash(sum(february.map((f) => f.value)))} small="in February" /> },
  { id: 'half-ring', name: 'Half ring', use: 'The same in less height, for a narrow column.', items: names(devices), table: rows(devices), chart: () => <Donut shape="half" label="Visitors by device" parts={devices} unit="short" big="61%" small="on a phone" /> },
  { id: 'pie', name: 'Pie', use: 'Only when one part is clearly larger than the other. With two similar parts, use columns.', items: names(split), table: rows(split), chart: () => <Donut shape="pie" label="Readers at the spring event: 212 members and 76 guests" parts={split} /> },
  { id: 'progress-rings', name: 'Progress rings', use: 'Two or three goals that each end at 100%. They are not parts of one total.', items: names(goals), table: { head: ['Goal', 'Reached'], rows: goals.map((g) => [g.name, `${g.value}%`]) }, chart: () => <Rings label="Goals for new readers" rows={goals} /> },
]
