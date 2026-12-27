import { BarChart, RowChart } from '@/components/charts'
import { names, tableOf } from '@/components/parts'
import { countries, joined, left, months, streams } from '@/data/sales'
import { dollars } from '@/lib/format'

const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const minutes = [{ name: 'Minutes read', color: 'var(--chart-1)', values: [21, 18, 24, 22, 15, 34, 41] }]
const both = [{ name: 'Joined', color: 'var(--chart-1)', values: joined.slice(-6) }, { name: 'Left', color: 'var(--chart-2)', values: left.slice(-6) }]
const six = months.slice(-6)

export const bar = [
  { id: 'one-stands-out', name: 'One that stands out', use: 'Color the column you talk about, and let the others step back.', table: tableOf('Day', week, minutes, 'minutes'), chart: (p) => <BarChart label="Minutes read by weekday. Sunday is the highest with 41." labels={week} series={minutes} unit="minutes" scaleUnit="score" pick={6} numbers={!p.bare} {...p} /> },
  { id: 'side-by-side', name: 'Side by side', use: 'Compares two or three things within each month.', items: names(both), table: tableOf('Month', six, both), chart: (p) => <BarChart label="People who joined and left by month" labels={six} series={both} group scaleUnit="short" {...p} /> },
  { id: 'stacked-columns', name: 'Stacked', use: 'Totals first, parts second. Only the bottom part is easy to compare, so put the important one there.', items: names(streams), table: tableOf('Month', months, streams, 'dollars'), chart: (p) => <BarChart label="Revenue by month and source" labels={months} series={streams} unit="dollars" scaleUnit="cash" {...p} /> },
  { id: 'ranking', name: 'Ranking', use: 'Best for long names. Sort by size, unless the order means something. A row for the rest goes last.', table: { head: ['Country', 'Revenue'], rows: countries.map((c) => [c.name, dollars(c.value)]) }, chart: () => <RowChart unit="dollars" rows={countries} /> },
]
