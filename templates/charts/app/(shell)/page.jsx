import Link from 'next/link'
import { BarChart, Donut, LineChart, RowChart, Spark } from '@/components/charts'
import { Figures, names, Plot, tableOf } from '@/components/parts'
import { books } from '@/data/reading'
import { countries, daily, joined, left, months, plan, quarter, revenue, soFar, streams, subscribers } from '@/data/sales'
import { cash, change, dollars, number, show, sum } from '@/lib/format'

const today = soFar.length - 1
const ahead = soFar[today] - plan[today]
const february = streams.map((s) => ({ name: s.name, color: s.color, value: s.values.at(-1) }))
const plans = [
  { name: 'Monthly', price: '$8 a month', people: 29980, values: streams[0].values },
  { name: 'Yearly', price: '$72 a year', people: 24500, values: streams[1].values },
]
const net = joined.map((n, i) => n - left[i])
const people = [{ name: 'Joined', color: 'var(--chart-1)', values: joined }, { name: 'Left', color: 'var(--chart-2)', values: left.map((n) => -n) }]
const netLine = { name: 'Difference', color: 'var(--ui-ink)', values: net, line: true }

export default function Sales() {
  return (
    <>
      <section className="on-primary mt-5 rounded-card bg-primary px-5 pt-7 pb-6 text-primary-content sm:px-9 sm:pt-10 sm:pb-8" data-plot>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="max-w-[20ch] text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]">{cash(ahead)} ahead of plan this quarter</h1>
            <p className="mt-3 max-w-[52ch] opacity-90">Up to March 17. The line is revenue a day, the dashes are the plan. Drag across the chart to add up any days.</p>
          </div>
          <Link className="btn neutral" href="/report">February report</Link>
        </div>
        <div className="mt-8" data-chart-box>
          <LineChart
            label={`Revenue a day this quarter, ${dollars(soFar[today])} in all by March 17. The plan was ${dollars(plan[today])}.`} labels={quarter} unit="dollars" scaleUnit="cash" height="19rem" every={18}
            range={{ name: 'Revenue', values: [...daily, ...Array(90 - daily.length).fill(null)] }}
            series={[{ name: 'Revenue', color: 'var(--ui-primary-content)', values: [...daily, ...Array(90 - daily.length).fill(null)], area: true }, { name: 'Plan', color: 'var(--ui-primary-content)', values: plan.map((n, i) => n - (plan[i - 1] ?? 0)), dashed: true, shape: 'step' }]}
          />
        </div>
        <Figures className="mt-7 border-t border-current/20 pt-6" items={[['This quarter', dollars(soFar[today])], ['March so far', dollars(sum(daily.slice(59)))], ['Subscribers', number(subscribers.at(-1)), 'at the end of February'], ['Left in the quarter', '14 days']]} />
      </section>

      <div className="mt-14 grid grid-cols-1 gap-x-14 gap-y-16 lg:grid-cols-3">
        <Plot
          className="lg:col-span-2" title={`February brought in ${dollars(revenue.at(-1))}, ${change(revenue.at(-1), revenue[1])} than a year ago`} text="Gift cards made December the best month."
          items={names(streams)} table={tableOf('Month', months, streams, 'dollars')}
        >
          <BarChart label="Revenue by month and by source. It grows steadily, with a peak in December." labels={months} series={streams} unit="dollars" scaleUnit="cash" height="21rem" />
        </Plot>
        <Plot title="Half of it is the monthly plan" text="February, by source" items={names(streams)} table={{ head: ['Source', 'February'], rows: february.map((s) => [s.name, dollars(s.value)]) }}>
          <div className="pt-4"><Donut label="Revenue in February by source" parts={february} unit="dollars" big={cash(revenue.at(-1))} small="in February" /></div>
        </Plot>

        <Plot
          className="lg:col-span-2" title="More people join than leave, but the gap shrank in January" text="Many gift subscriptions from December ended after one month."
          items={names([...people, netLine])} table={tableOf('Month', months, [...people, netLine], 'number')}
        >
          <BarChart label="People who joined and left by month, with the difference" labels={months} series={people} lines={[netLine]} unit="number" scaleUnit="short" height="19rem" />
        </Plot>
        <Plot title="Where readers pay" text="February, by country" table={{ head: ['Country', 'Revenue'], rows: countries.map((c) => [c.name, dollars(c.value)]) }}>
          <RowChart unit="dollars" rows={countries} />
        </Plot>

        <section className="min-w-0 lg:col-span-3">
          <h2 className="mb-4 text-lg font-semibold tracking-tight">Plans and best sellers</h2>
          <div className="relative -mx-5 overflow-x-auto sm:mx-0">
            <table className="table">
              <thead><tr><th>Name</th><th className="max-sm:hidden">Price</th><th className="text-end">Readers</th><th className="text-end">14 months</th></tr></thead>
              <tbody>
                {plans.map((p) => <tr key={p.name}><td className="font-medium">{p.name} plan</td><td className="text-muted max-sm:hidden">{p.price}</td><td className="text-end tabular-nums">{number(p.people)}</td><td><Spark values={p.values} area /></td></tr>)}
                {[...books].sort((a, b) => b.readers - a.readers).slice(0, 4).map((b, i) => <tr key={b.name}><td><span className="font-medium">{b.name}</span><span className="block text-sm text-muted">{b.author}</span></td><td className="text-muted max-sm:hidden">Audiobook, {show(12.5 + i, 'price')}</td><td className="text-end tabular-nums">{number(b.readers)}</td><td><Spark color="var(--chart-3)" values={revenue.map((_, m) => 20 + m * (4 - i) + Math.sin(m * 1.4 + i * 2) * 9)} area /></td></tr>)}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  )
}
