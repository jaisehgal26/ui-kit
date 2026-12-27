import { Donut, FlowChart, Funnel, Gauge, HeatChart, LineChart, Spark, SparkBars } from '@/components/charts'
import { Figures, names, PageHead, Plot } from '@/components/parts'
import { columns, devices, funnel, hours, links, now, pages, visits, week } from '@/data/traffic'
import { change, day, number, sum } from '@/lib/format'

export const metadata = { title: 'Traffic' }

const spans = [[7, '1 week'], [28, '4 weeks'], [91, '13 weeks']]

function Visits({ n, name }) {
  const list = visits.slice(-n)
  const before = visits.slice(-2 * n, -n)
  const [total, was] = [list, before].map((l) => sum(l.map((d) => d.value)))
  const best = list.reduce((a, b) => (b.value > a.value ? b : a))
  const series = [{ name: 'Visitors', color: 'var(--chart-1)', values: list.map((d) => d.value), area: true }, { name: 'Before', color: 'var(--ui-muted)', values: before.map((d) => d.value), faint: true }]
  return (
    <Plot title={`${number(total)} visitors in ${name}, ${change(total, was)} than before`} items={names(series)} table={{ head: ['Day', 'Visitors', 'Before'], rows: list.map((d, i) => [day(d.date), number(d.value), number(before[i].value)]) }}>
      <LineChart label={`Visitors per day over ${name}`} labels={list.map((d) => day(d.date))} series={series} scaleUnit="short" height="22rem" range={{ name: 'Visitors', values: list.map((d) => d.value) }} />
      <Figures className="mt-6" items={[['A day', number(total / n)], ['Best day', day(best.date), `${number(best.value)} visitors`], ['Started a trial', number(total * 0.0788), '7.9% of visitors']]} />
    </Plot>
  )
}

export default function Traffic() {
  const landed = sum(funnel.slice(0, 1).map((s) => s.value))
  return (
    <>
      <PageHead title="Traffic" text="Who visits nightstand.example, where they come from and what they do next.">
        <div className="tabs" role="tablist" aria-label="Period">
          {spans.map(([n, name]) => <button className="tab" role="tab" aria-selected={n === 28} aria-controls={`span-${n}`} tabIndex={n === 28 ? 0 : -1} key={n}>{name}</button>)}
        </div>
      </PageHead>
      <div className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="min-w-0">{spans.map(([n, name]) => <div id={`span-${n}`} role="tabpanel" aria-label={name} hidden={n !== 28} key={n}><Visits n={n} name={name} /></div>)}</div>
        <aside className="self-start rounded-card bg-page p-6" data-live={Math.max(...now)}>
          <h2 className="flex items-center gap-2.5 font-medium"><span className="status success pulse" />On the site right now</h2>
          <p className="mt-2 text-6xl font-semibold tracking-tighter tabular-nums" data-live-now>{now.at(-1)}</p>
          <div className="mt-6"><SparkBars values={now} live /></div>
          <p className="mt-2 text-sm text-muted">Each column is one minute, for half an hour.</p>
        </aside>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-x-14 gap-y-16 lg:grid-cols-3">
        <Plot
          className="lg:col-span-3" title="One in four who open the pricing page starts a trial" text="Four weeks, from where people came to what they did. Point at a ribbon to see its size."
          table={{ head: ['From', 'To', 'Visitors'], rows: links.map((l) => [l.from, l.to].map((id) => columns.flat().find((n) => n.id === id).name).concat(number(l.value))) }}
        >
          <FlowChart label="Visitors from source to landing page to what they did" columns={columns} links={links} unit="short" height="26rem" />
        </Plot>
        <Plot className="lg:col-span-2" title={`${((funnel.at(-1).value / landed) * 100).toFixed(1)}% of visitors end up subscribing`} text="Of the people who open a book, only 17 in 100 go on to start a trial." table={{ head: ['Step', 'People'], rows: funnel.map((s) => [s.name, number(s.value)]) }}>
          <Funnel label="Visitors at each step, from the first visit to a subscription" steps={funnel} unit="short" />
        </Plot>
        <Plot title="Six in ten visit on a phone" items={names(devices)} table={{ head: ['Device', 'Visitors'], rows: devices.map((d) => [d.name, number(d.value)]) }}>
          <div className="pt-6"><Donut shape="half" label="Visitors by device" parts={devices} unit="short" big="61%" small="on a phone" /></div>
        </Plot>
        <Plot className="lg:col-span-2" title="Weekdays peak before bed, weekends start with coffee" text="Visitors per hour, average of four weeks" table={{ head: ['Hour', ...week.map((d) => d.name)], rows: hours.map((h, i) => [h, ...week.map((d) => number(d.cells[i]))]) }}>
          <HeatChart label="Visitors by weekday and hour. Weekday evenings around 10 pm are the busiest." rows={week} columns={hours} word="visitors" every={3} />
        </Plot>
        <Plot title="Pages open quickly" text="Speed score, with the goal of 90 marked">
          <Gauge label="Speed score 94 out of 100. The goal is 90." value={94} unit="score" goal={90} small="out of 100" shape="ticks" />
        </Plot>
        <section className="min-w-0 lg:col-span-3">
          <h2 className="mb-4 text-lg font-semibold tracking-tight">Most visited pages</h2>
          <div className="relative -mx-5 overflow-x-auto sm:mx-0">
            <table className="table">
              <thead><tr><th>Page</th><th className="text-end">Visitors</th><th className="text-end max-sm:hidden">Time on page</th><th className="text-end">7 weeks</th></tr></thead>
              <tbody>{pages.map((p) => <tr key={p.path}><td><span className="font-medium">{p.name}</span><span className="block text-sm text-muted">{p.path}</span></td><td className="text-end tabular-nums">{number(p.visitors)}</td><td className="text-end tabular-nums max-sm:hidden">{Math.floor(p.seconds / 60)} min {p.seconds % 60} s</td><td><Spark values={p.trend} /></td></tr>)}</tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  )
}
