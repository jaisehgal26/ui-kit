import { BarChart, RowChart } from '@/components/charts'
import { names, tableOf } from '@/components/parts'
import { spending } from '@/data/finance'
import { joined, left, months, revenue } from '@/data/sales'
import { dollars, sum } from '@/lib/format'

const money = [{ name: 'Revenue', color: 'var(--chart-1)', values: revenue }]
const trend = { name: 'Average of 3 months', color: 'var(--ui-ink)', line: true, values: revenue.map((_, i) => sum(revenue.slice(Math.max(0, i - 2), i + 1)) / Math.min(3, i + 1)) }
const trials = [{ name: 'New subscribers', color: 'var(--chart-1)', values: joined }]
const people = [{ name: 'Joined', color: 'var(--chart-1)', values: joined }, { name: 'Left', color: 'var(--chart-2)', values: left.map((n) => -n) }]
const net = { name: 'Difference', color: 'var(--ui-ink)', line: true, values: joined.map((n, i) => n - left[i]) }

export const combined = [
  { id: 'with-a-goal', name: 'Columns with a goal', use: 'One goal for every month. The columns that cross the line reached it.', table: tableOf('Month', months, trials), chart: (p) => <BarChart label="New subscribers by month, with a goal of 4,000" labels={months} series={trials} scaleUnit="short" target={{ value: 4000, text: 'Goal, 4,000' }} {...p} /> },
  { id: 'with-an-average', name: 'Columns with an average', use: 'A line over the columns shows the direction when single months jump around. Both use the same scale.', items: names([...money, trend]), table: tableOf('Month', months, [...money, trend], 'dollars'), chart: (p) => <BarChart label="Revenue by month with a three month average" labels={months} series={money} lines={[trend]} unit="dollars" scaleUnit="cash" {...p} /> },
  { id: 'budget', name: 'Results against a budget', use: 'Each row has its own limit, drawn as a dark line. A second color marks what went past it.', table: { head: ['For', 'Spent', 'Budget'], rows: spending.map((s) => [s.name, dollars(s.value), dollars(s.target)]) }, chart: () => <RowChart unit="dollars" rows={spending.slice(0, 5).map((s) => ({ ...s, color: s.value > s.target ? 'var(--chart-2)' : 'var(--chart-1)' }))} /> },
  { id: 'above-and-below', name: 'Above and below zero', use: 'Two things that work against each other, with the difference as a line.', items: names([...people, net]), table: tableOf('Month', months, [...people, net]), chart: (p) => <BarChart label="People who joined and left, with the difference" labels={months} series={people} lines={[net]} scaleUnit="short" {...p} /> },
]
