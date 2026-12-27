import Link from 'next/link'
import { BarChart, Key, LineChart, Numbers, Spark } from '@/components/charts'
import { Icon } from '@/components/icons'
import { Avatar, Badge, PageHead, Photo, Section } from '@/components/parts'
import { returns, statusColor, today } from '@/data/orders'
import { conversations } from '@/data/people'
import { products } from '@/data/products'
import { days, period, shortDate, takings } from '@/data/sales'
import { events, store, todayDate } from '@/data/store'
import { dollars, percent, plural, sum } from '@/lib/format'

const open = 8
const hours = Array.from({ length: 10 }, (_, i) => i + open)
const hourName = (h) => `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`
const done = ['Ready', 'Collected']

export default function Today() {
  const left = today.filter((order) => !done.includes(order.status))
  const packed = today.filter((order) => done.includes(order.status))
  const perHour = (list) => hours.map((h) => list.filter((order) => Math.floor(order.hour) === h).length)
  const total = sum(today.map((order) => order.total))
  const month = period(28)
  const low = products.filter((p) => p.stock < p.low)
  const asks = returns.filter((r) => r.state === 'Waiting')
  const unread = conversations.filter((c) => c.unread)
  const minutes = Math.round((store.courier - store.now) * 60)
  const queue = [...left].sort((a, b) => Boolean(b.express) - Boolean(a.express) || a.hour - b.hour)

  const needs = [
    ['/returns', 'back', `${plural(asks.length, 'return')} to answer`, asks.map((r) => r.reason).join(', ')],
    ['/stock', 'box', `${plural(low.length, 'product')} running out`, low.map((p) => p.name).join(', ')],
    ['/messages', 'chat', `${plural(unread.length, 'message')} without an answer`, 'The oldest came in at 12:50 pm'],
  ]

  return (
    <>
      <PageHead title={`${left.length} orders to pack before five`} text={`${store.today}. The courier comes in ${Math.floor(minutes / 60)} hours and ${minutes % 60} minutes.`}>
        <Link className="btn primary" href="/live">Start packing</Link>
      </PageHead>

      <Section>
        <div className="mb-9 flex flex-wrap items-start justify-between gap-4">
          <dl className="flex flex-wrap gap-x-10 gap-y-3">
            {[['Taken today', dollars(total)], ['Orders', today.length], ['Packed', `${packed.length} of ${today.length}`]].map(([name, value]) => (
              <div key={name}>
                <dt className="text-sm text-muted">{name}</dt>
                <dd className="text-xl font-semibold tracking-tight">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex items-center gap-3">
            <Key items={[['Packed', 'var(--chart-1)'], ['Still to pack', 'color-mix(in oklab, var(--chart-1) 32%, var(--ui-surface))']]} />
            <Numbers title="Orders by hour" head={['Hour', 'Packed', 'To pack']} rows={hours.map((h, i) => [hourName(h), perHour(packed)[i], perHour(left)[i]])} />
          </div>
        </div>
        <BarChart
          bare every={1} height="11rem"
          label={`Orders by hour today. ${packed.length} are packed and ${left.length} are not.`}
          labels={hours.map(hourName)}
          series={[
            { name: 'Packed', color: 'var(--chart-1)', values: perHour(packed) },
            { name: 'Still to pack', color: 'color-mix(in oklab, var(--chart-1) 32%, var(--ui-surface))', values: perHour(left) },
          ]}
          marks={[
            { at: (store.now - open) / hours.length, text: 'Now', now: true },
            { at: (store.courier - open) / hours.length, text: 'Courier', side: 'left' },
          ]}
        />
      </Section>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <Section title="Next to pack" text="Express first, then the oldest" action={<Link className="btn sm" href="/orders">All orders</Link>}>
          <ul className="list plain">
            {queue.slice(0, 6).map((order) => (
              <li key={order.number}>
                <Avatar person={order.customer} />
                <div className="min-w-0 flex-1">
                  <p><Link className="font-medium hover:underline" href={`/orders/${order.number}`}>{order.customer.name}</Link>{order.express && <span className="badge danger xs ms-2">Express</span>}</p>
                  <p className="truncate text-sm text-muted">{order.lines.map((line) => plural(line.count, line.product.name.toLowerCase())).join(', ')}</p>
                </div>
                <span className="text-sm text-muted tabular-nums max-sm:hidden">{order.time}</span>
                <Badge color={statusColor[order.status]}>{order.status}</Badge>
              </li>
            ))}
          </ul>
        </Section>
        <Section title="Waiting for you" className="xl:border-s">
          <ul className="list plain">
            {needs.map(([href, icon, title, text]) => (
              <li key={href}>
                <Link className="flex min-w-0 flex-1 items-center gap-3" href={href}>
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-hover"><Icon name={icon} className="size-4" /></span>
                  <span className="min-w-0 flex-1"><span className="block font-medium">{title}</span><span className="block truncate text-sm text-muted">{text}</span></span>
                  <Icon name="right" className="size-3.5 text-muted" />
                </Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-8 mb-4 text-lg font-semibold tracking-tight">Later today</h2>
          <ul className="grid gap-3.5">
            {events.filter(([date]) => date === todayDate).reverse().map(([, title, time, color]) => (
              <li className="flex items-center gap-3" key={title}><span className={`status ${color}`} /><span className="flex-1">{title}</span><span className="text-sm text-muted">{time}</span></li>
            ))}
          </ul>
        </Section>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <Section
          title={`${dollars(month.total)} in 4 weeks`}
          text={`${percent(month.change)} ${month.change > 0 ? 'more' : 'less'} than the 4 weeks before`}
          action={<div className="flex items-center gap-3"><Key items={[['Last 4 weeks', 'var(--chart-1)', 'line'], ['4 weeks before', 'var(--ui-muted)', 'line']]} /><Numbers title="Takings by day" head={['Day', 'Taken', 'Before']} rows={month.now.map((day, i) => [shortDate(day.date), dollars(takings(day)), dollars(takings(month.before[i]))])} /></div>}
        >
          <LineChart
            label={`Takings by day. ${dollars(month.total)} in the last 4 weeks.`}
            labels={month.now.map((day) => shortDate(day.date))} format={dollars}
            series={[
              { name: 'Last 4 weeks', color: 'var(--chart-1)', values: month.now.map(takings) },
              { name: '4 weeks before', color: 'var(--ui-muted)', values: month.before.map(takings), faint: true },
            ]}
          />
        </Section>
        <Section title="Shops" text="Takings in the last 4 weeks" className="xl:border-s">
          <ul className="grid gap-4">
            {month.byShop.map((shop) => (
              <li className="flex items-center gap-3" key={shop.id}>
                <span className="size-2.5 shrink-0 rounded-[3px]" style={{ background: shop.color }} />
                <div className="min-w-0 flex-1"><p className="font-medium">{shop.name}</p><p className="truncate text-sm text-muted">{shop.note}</p></div>
                <span className="max-sm:hidden"><Spark color={shop.color} values={[5, 4, 3, 2, 1, 0].map((w) => sum(days.slice(-7 * (w + 1), w ? -7 * w : undefined).map((day) => day[shop.id])))} /></span>
                <p className="w-20 text-end font-medium tabular-nums">{dollars(shop.total)}</p>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <Section title="Best sellers" text="Pieces sold in the last 4 weeks" action={<Link className="btn sm" href="/reports">Open reports</Link>}>
        <ul className="grid grid-cols-2 gap-5 lg:grid-cols-5">
          {products.slice(0, 5).map((product) => (
            <li className="max-lg:last:hidden" key={product.id}>
              <Link className="group block" href={`/products/${product.id}`}>
                <Photo product={product} className="aspect-[4/3] w-full rounded-box" />
                <span className="mt-3 flex justify-between gap-2 font-medium group-hover:underline">{product.name}<span className="tabular-nums">{product.sold}</span></span>
                <span className="text-sm text-muted">{product.stock < product.low ? `Only ${product.stock} left` : `${product.stock} in stock`}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
