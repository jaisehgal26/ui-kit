import { names, tableOf } from '@/components/parts'
import { Gauge, Radar } from '@/components/charts'
import { kinds, tastes } from '@/data/reading'

const one = [{ name: 'This book', color: 'var(--chart-1)', values: [88, 74, 91, 62, 80] }]
const marks = ['Story', 'Pace', 'Style', 'Ending', 'Cover']

export const gauge = [
  { id: 'with-goal', name: 'Gauge with a goal', use: 'One number that ends at 100. The short dark line is the goal.', chart: () => <Gauge label="92% of invoices were paid on time. The goal is 95%." value={92} goal={95} small="paid on time" /> },
  { id: 'ticks', name: 'Gauge in ticks', use: 'The same reading, lighter on the page. Good beside a large photo or a dark panel.', chart: () => <Gauge label="Speed score 94 out of 100" value={94} unit="score" small="out of 100" shape="ticks" /> },
  { id: 'radar', name: 'Radar', use: 'Five to eight marks for one thing, all on the same scale.', table: tableOf('Mark', marks, one, 'score'), chart: () => <Radar label="How readers rate one book, out of 100" axes={marks} series={one} /> },
  { id: 'radar-two', name: 'Radar for two', use: 'Compares two shapes at a glance. With three or more it turns into a tangle, so use rows.', items: names(tastes), table: tableOf('Kind', kinds, tastes, 'score'), chart: () => <Radar label="What people read on phones and on tablets" axes={kinds} series={tastes} /> },
]
