import { BarChart, Gauge, LineChart, RowChart, Treemap, Waterfall } from '@/components/charts'
import { Figures, names, PageHead, Plot, tableOf } from '@/components/parts'
import { cash as bank, cashMonths, costs, income, invoices, profit, quarters, spending, spent, steps, taken } from '@/data/finance'
import { cash, dollars, sum } from '@/lib/format'

export const metadata = { title: 'Finance' }

const over = spending.filter((s) => s.value > s.target)
const lines = [{ name: 'In the bank', color: 'var(--chart-1)', values: bank.past }, { name: 'Expected', color: 'var(--chart-1)', values: bank.next, dashed: true }]
const row = (name, values, strong) => (
  <tr key={name}><td className={strong ? 'font-semibold' : ''}>{name}</td>{values.map((v, i) => <td className={`text-end tabular-nums ${strong ? 'font-semibold' : ''}`} key={i}>{v < 0 ? '−' : ''}{dollars(Math.abs(v))}</td>)}</tr>
)

export default function Finance() {
  return (
    <>
      <PageHead title="The first quarter with a profit" text={`October to December 2026 ended ${dollars(profit[3])} above zero, after three quarters below it.`} />
      <Plot title="What came in and what went out" text="October 1 to December 31, 2026" table={{ head: ['Step', 'Amount'], rows: steps.map((s) => [s.name, s.value === undefined ? dollars(steps[0].value + profit[3]) : dollars(s.value)]) }}>
        <Waterfall label="From 2.84 million dollars on October 1 to 2.87 million on December 31" steps={steps} height="24rem" />
      </Plot>

      <div className="mt-16 grid grid-cols-1 gap-x-14 gap-y-16 lg:grid-cols-5">
        <Plot className="lg:col-span-3" title={`We expect ${cash(bank.next.at(-1))} in the bank by August`} text="The scale starts at $2.6M, so small changes stay visible. The pale band is how far off we may be." items={names(lines)} table={{ head: ['Month', 'In the bank', 'Expected'], rows: cashMonths.map((m, i) => [m, bank.past[i] ? dollars(bank.past[i]) : '', bank.next[i] ? dollars(bank.next[i]) : '']) }}>
          <LineChart label="Money in the bank fell until September 2026 and rises since" labels={cashMonths} series={lines} unit="dollars" scaleUnit="cash" from={2600000} height="20rem" band={{ name: 'Expected', color: 'var(--chart-1)', low: bank.low, high: bank.high }} />
        </Plot>
        <Plot className="lg:col-span-2" title="Profit by quarter" text="2026" table={tableOf('Quarter', quarters, [{ name: 'Profit', values: profit }], 'dollars')}>
          <BarChart label="Profit by quarter. The first three were below zero, the fourth above." labels={quarters} series={[{ name: 'Profit', color: 'var(--chart-1)', values: profit }]} unit="dollars" scaleUnit="cash" height="21.5rem" />
        </Plot>
        <Plot className="lg:col-span-3" title={`February cost ${dollars(sum(spending.map((s) => s.value)))}`} text="Larger boxes cost more" table={{ head: ['For', 'Spent'], rows: spending.map((s) => [s.name, dollars(s.value)]) }}>
          <Treemap label="Spending in February by area" items={spending} height="21rem" />
        </Plot>
        <Plot className="lg:col-span-2" title={`${over.map((s) => s.name).join(' and ')} went over budget`} text="Spent in February. The dark line is the budget." table={{ head: ['For', 'Spent', 'Budget'], rows: spending.map((s) => [s.name, dollars(s.value), dollars(s.target)]) }}>
          <RowChart unit="dollars" rows={spending.map((s) => ({ ...s, color: s.value > s.target ? 'var(--chart-2)' : 'var(--chart-1)', note: s.value > s.target ? `${dollars(s.value - s.target)} over` : undefined }))} />
        </Plot>

        <section className="min-w-0 lg:col-span-5">
          <h2 className="mb-4 text-lg font-semibold tracking-tight">Profit and loss, 2026</h2>
          <div className="relative -mx-5 overflow-x-auto sm:mx-0">
            <table className="table">
              <thead><tr><th>In dollars</th>{quarters.map((q) => <th className="text-end" key={q}>{q}</th>)}</tr></thead>
              <tbody>
                {income.map((r) => row(r.name, r.values))}
                {row('Taken', taken, true)}
                {costs.map((r) => row(r.name, r.values))}
                {row('Spent', spent, true)}
                {row('Profit', profit, true)}
              </tbody>
            </table>
          </div>
        </section>

        <section className="min-w-0 lg:col-span-3">
          <h2 className="mb-4 text-lg font-semibold tracking-tight">Latest invoices</h2>
          <ul className="list plain">
            {invoices.map((n) => <li key={n.name}><div className="min-w-0 flex-1"><p className="truncate font-medium">{n.name}</p><p className="text-sm text-muted">{n.kind}, {n.date}</p></div><span className={`badge dot whitespace-nowrap ${n.color}`}>{n.status}</span><span className="w-20 text-end font-medium tabular-nums">{dollars(n.amount)}</span></li>)}
          </ul>
        </section>
        <Plot className="lg:col-span-2" title="Invoices paid on time" text="Last 90 days, with the goal of 95% marked">
          <Gauge label="92% of invoices were paid on time. The goal is 95%." value={92} goal={95} small="on time" />
        </Plot>
      </div>
    </>
  )
}
