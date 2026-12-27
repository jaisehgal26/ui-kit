import { FlowChart, Funnel, Treemap, Waterfall } from '@/components/charts'
import { spending, steps } from '@/data/finance'
import { columns, funnel, links } from '@/data/traffic'
import { dollars, number } from '@/lib/format'

export const flow = [
  { id: 'funnel', name: 'Funnel', use: 'How many people are left after each step. The largest drop is where to look first.', table: { head: ['Step', 'People'], rows: funnel.map((s) => [s.name, number(s.value)]) }, chart: () => <Funnel label="Visitors at each step" steps={funnel} unit="short" /> },
  { id: 'treemap', name: 'Boxes', use: 'Many parts of one total, where the large ones matter most.', table: { head: ['For', 'Spent'], rows: spending.map((s) => [s.name, dollars(s.value)]) }, chart: () => <Treemap label="Spending in February" items={spending} height="17rem" /> },
  { id: 'paths', name: 'Paths', wide: true, use: 'Where people come from and where they end up. Point at a ribbon to see how many took that way.', table: { head: ['From', 'To', 'Visitors'], rows: links.map((l) => [...[l.from, l.to].map((id) => columns.flat().find((n) => n.id === id).name), number(l.value)]) }, chart: () => <FlowChart label="Visitors from source to page to what they did" columns={columns} links={links} unit="short" height="24rem" /> },
  { id: 'waterfall', name: 'Waterfall', wide: true, use: 'How one total became another, step by step.', chart: (p) => <Waterfall label="Cash from October to December" steps={steps} {...p} /> },
]
