import { Spark, SparkBars, Streak } from '@/components/charts'
import { countries } from '@/data/sales'
import { now, pages } from '@/data/traffic'
import { number } from '@/lib/format'

const people = [['Ines', '11101111011111'], ['Tomas', '01110110111011'], ['Priya', '11111111101111'], ['Marco', '10010100110100']].map(([name, days]) => ({ name, days: [...days].map((d) => d === '1') }))
const places = countries.slice(0, 6).map((c, i) => ({ ...c, trend: Array.from({ length: 12 }, (_, m) => 40 + m * [3, 1, 6, 0.4, 2, 4][i] + Math.sin(m * 1.1 + i * 2) * 5) }))

export const small = [
  { id: 'in-a-table', name: 'Lines in a table', use: 'The direction of each row, without leaving the table.', chart: () => <ul className="list plain">{pages.slice(0, 5).map((p) => <li key={p.path}><span className="min-w-0 flex-1 truncate">{p.name}</span><Spark values={p.trend} area /><span className="w-16 text-end tabular-nums in-[.thumb]:hidden">{number(p.visitors)}</span></li>)}</ul> },
  { id: 'columns', name: 'Small columns', use: 'Beside one large number, to show what led up to it.', chart: (p) => <div>{!p.bare && <p className="mb-4"><span className="block text-4xl font-semibold tracking-tight">{now.at(-1)}</span><span className="text-sm text-muted">on the site, last half hour</span></p>}<SparkBars values={now} live /></div> },
  { id: 'streaks', name: 'Streaks', use: 'Yes or no, day by day. Up means the goal was reached.', chart: () => <ul className="list plain">{people.map((p) => <li key={p.name}><span className="flex-1">{p.name}</span><Streak values={p.days} label={`${p.name} read on ${p.days.filter(Boolean).length} of 14 days`} /><span className="w-16 text-end text-muted tabular-nums in-[.thumb]:hidden">{p.days.filter(Boolean).length} of 14</span></li>)}</ul> },
  { id: 'many-small', name: 'Many small charts', use: 'Better than ten lines in one chart. Each has its own scale, so compare the shapes and not the heights.', chart: () => <div className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3">{places.map((c) => <div key={c.name}><p className="mb-2 truncate text-sm in-[.thumb]:hidden">{c.name}</p><Spark values={c.trend} area /></div>)}</div> },
]
