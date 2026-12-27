import { BarChart, HeatChart, Key, LineChart, Numbers, RowChart } from '@/components/charts'
import { Receipt } from '@/components/goods'
import { Icon } from '@/components/icons'
import { PageHead, Section } from '@/components/parts'
import { products } from '@/data/products'
import { busy, inBuckets, period, shortDate, takings } from '@/data/sales'
import { shops, store } from '@/data/store'
import { dollars, number, percent } from '@/lib/format'

export const metadata = { title: 'Reports' }

const hours = Array.from({ length: 12 }, (_, i) => `${(i + 8) % 12 || 12} ${i + 8 < 12 ? 'am' : 'pm'}`)

function Period({ n }) {
  const { now, before, total, change, orders, byShop } = period(n)
  const size = n === 91 ? 7 : n === 28 ? 2 : 1
  const span = n === 7 ? 'week' : `${n / 7} weeks`
  const buckets = inBuckets(now, size)
  const labels = now.map((day) => shortDate(day.date))
  const best = now.reduce((a, b) => (takings(b) > takings(a) ? b : a))
  return (
    <>
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <Section>
        <p className="big">{dollars(total)}</p>
        <p className="mt-2 mb-6 text-muted">{percent(change)} {change > 0 ? 'more' : 'less'} than the {span} before</p>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Key items={[[`Last ${span}`, 'var(--chart-1)', 'line'], [n === 7 ? 'The week before' : `${span} before`, 'var(--ui-muted)', 'line']]} />
          <Numbers title={`Takings, ${span}`} head={['Day', 'Taken', 'Before']} rows={now.map((day, i) => [labels[i], dollars(takings(day)), dollars(takings(before[i]))])} />
        </div>
        <LineChart
          height="18rem" label={`Takings by day, ${dollars(total)} in ${span}`} labels={labels} unit="dollars"
          series={[{ name: `Last ${span}`, color: 'var(--chart-1)', values: now.map(takings) }, { name: 'Before', color: 'var(--ui-muted)', values: before.map(takings), faint: true }]}
        />
      </Section>
      <section className="tile tint till" aria-label="Till roll">
        <Receipt title={store.name} text={`Last ${span}`} rows={[['Orders', number(orders)], ['A day', number(orders / n)], ['Average order', dollars(total / orders)], [`Best day, ${shortDate(best.date)}`, dollars(takings(best))]]} total={['Total', dollars(total)]} foot="Thank you, come again" />
      </section>
      </div>
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
        <Section title="Takings by shop" text={size === 1 ? 'Each day' : size === 2 ? 'Every two days' : 'Each week'} action={<Numbers title={`Takings by shop, ${span}`} head={['From', ...shops.map((s) => s.name)]} rows={buckets.map((b) => [shortDate(b.date), ...shops.map((s) => dollars(b[s.id]))])} />}>
          <div className="mb-5"><Key items={shops.map((shop) => [shop.name, shop.color])} /></div>
          <BarChart
            label={`Takings by shop over ${span}`} labels={buckets.map((b) => shortDate(b.date))} unit="dollars" every={Math.ceil(buckets.length / 5)}
            series={shops.map((shop) => ({ name: shop.name, color: shop.color, values: buckets.map((b) => b[shop.id]) }))}
          />
        </Section>
        <Section title="Share of each shop" text={`${dollars(total)} in total`}>
          <RowChart rows={[...byShop].sort((a, b) => b.total - a.total).map((shop) => [shop.name, shop.total, shop.color, `${Math.round((shop.total / total) * 100)}%`])} unit="dollars" />
        </Section>
      </div>
    </>
  )
}

export default function Reports() {
  const best = [...products].sort((a, b) => b.sold * b.price - a.sold * a.price)
  return (
    <>
      <PageHead title="Reports" text="Up to the end of yesterday.">
        <div className="tabs" role="tablist" aria-label="Period">
          {[7, 28, 91].map((n) => <button className="tab" role="tab" aria-selected={n === 28} aria-controls={`period-${n}`} tabIndex={n === 28 ? 0 : -1} key={n}>{n === 7 ? '1 week' : `${n / 7} weeks`}</button>)}
        </div>
      </PageHead>
      {[7, 28, 91].map((n) => <div id={`period-${n}`} role="tabpanel" aria-label={`${n / 7} weeks`} hidden={n !== 28} key={n}><div className="grid grid-cols-1 gap-3"><Period n={n} /></div></div>)}

      <Section title="When orders come in" text="Last 4 weeks, by weekday and hour" action={<Numbers title="Orders by hour and day" head={['Hour', ...busy.map((row) => row.day)]} rows={hours.map((hour, i) => [hour, ...busy.map((row) => row.hours[i])])} />}>
        <HeatChart label="Weekends around 11 am are the busiest. Weekdays peak around noon and again in the evening." rows={busy} columns={hours} unit="orders" />
      </Section>
      <Section title="Products by takings" text="Last 4 weeks" action={<button className="btn sm" data-csv="product-report"><Icon name="download" />Download</button>}>
        <div className="-mx-5 relative overflow-x-auto">
          <table className="table" id="product-report">
            <thead><tr><th aria-sort="none"><button className="sort">Product</button></th><th className="text-end" aria-sort="none"><button className="sort">Sold</button></th><th className="text-end" aria-sort="descending"><button className="sort">Taken</button></th><th className="text-end max-sm:hidden" aria-sort="none"><button className="sort">Kept after costs</button></th></tr></thead>
            <tbody>
              {best.map((p) => (
                <tr key={p.id}><td className="font-medium">{p.name}</td><td className="text-end tabular-nums">{number(p.sold)}</td><td className="text-end tabular-nums" data-sort={p.sold * p.price}>{dollars(p.sold * p.price)}</td><td className="text-end tabular-nums max-sm:hidden" data-sort={p.sold * (p.price - p.cost)}>{dollars(p.sold * (p.price - p.cost))}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </>
  )
}
