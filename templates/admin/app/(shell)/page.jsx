import Link from 'next/link'
import { LineChart, Numbers } from '@/components/charts'
import { Barcode, Dial, Good, Parcel, Receipt, Shelf, Van } from '@/components/goods'
import { Icon } from '@/components/icons'
import { Avatar, Section } from '@/components/parts'
import { orders, returns, today } from '@/data/orders'
import { conversations, customerOf } from '@/data/people'
import { productOf, products } from '@/data/products'
import { days, period, shortDate, takings } from '@/data/sales'
import { events, shopOf, store, todayDate } from '@/data/store'
import { dollars, percent, plural, sum } from '@/lib/format'
import { lasts } from '@/lib/shelf'

const first = (person) => person.name.split(' ')[0]

/* An order on the bench. Choosing it puts its slip on the table. */
function OnBench({ order, chosen }) {
  return (
    <li data-order={order.number}>
      <label>
        <input className="sr-only" type="radio" name="order" value={order.number} defaultChecked={chosen} />
        <Parcel order={order} />
        <span className="sr-only">Order {order.number}, {order.customer.name}, {plural(order.pieces, 'piece')}{order.express ? ', express' : ''}</span>
      </label>
    </li>
  )
}

function Slip({ order, open, packed }) {
  return (
    <article className="slip" data-slip={order.number} data-packed={packed ? 'true' : undefined} hidden={!open} aria-label={`Slip for order ${order.number}`}>
      <header className="flex items-start justify-between gap-4">
        <div><h2 className="big">{order.number}</h2><p className="mt-1 text-sm text-muted">{order.time}, {shopOf(order.shop).name}</p></div>
        <Barcode value={order.number} />
      </header>
      <div className="flex items-center gap-3"><Avatar person={{ ...order.customer, online: false }} size="sm" /><p className="min-w-0 flex-1 truncate"><Link className="font-medium hover:underline" href={`/customers/${order.customer.id}`}>{order.customer.name}</Link> <span className="text-muted">{order.customer.city}</span></p>{order.express && <span className="badge danger">Express</span>}</div>
      <ul className="slip-goods">
        {order.lines.map((line) => (
          <li key={line.product.id}><label><span className="slip-good"><Good id={line.product.id} tall={70} /></span><span className="min-w-0 flex-1"><b className="block font-medium">{line.product.name}</b><span className="text-sm text-muted">{line.variant}</span></span><span className="text-lg tabular-nums">{line.count}</span><input className="checkbox" type="checkbox" defaultChecked={packed} aria-label={`${line.product.name} is in the box`} /></label></li>
        ))}
      </ul>
      {order.note && <p className="slip-note">{order.note}</p>}
      <footer className="mt-auto flex flex-wrap gap-2">
        <button className="btn primary lg flex-1" type="button" data-hold="pack"><span>Hold to pack</span></button>
        <button className="btn lg flex-1" type="button" data-unpack>Open the box again</button>
        <Link className="btn lg" href={`/orders/${order.number}`}>Details</Link>
      </footer>
    </article>
  )
}

export default function Today() {
  const left = today.filter((order) => ['To pack', 'Packing'].includes(order.status)).sort((a, b) => Boolean(b.express) - Boolean(a.express) || a.hour - b.hour)
  const ready = today.filter((order) => order.status === 'Ready')
  const month = period(28)
  const low = products.filter((p) => p.stock < p.low)

  const week = [...days.slice(-6).map((day) => [day.date.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' }), shortDate(day.date), takings(day)]), ['Today', store.today, sum(today.map((order) => order.total))]]
  const most = Math.max(...week.map(([, , value]) => value))

  const waiting = [
    ...returns.filter((r) => r.state === 'Waiting').map((r) => { const { customer } = orders.find((order) => order.number === r.order); return { id: r.id, customer, kind: 'Return', text: `${productOf(r.product).name}. ${r.reason}.`, when: r.asked, action: `Refund ${dollars(r.refund)}` } }),
    ...conversations.filter((c) => c.unread).map((c) => ({ id: c.id, customer: customerOf(c.customer), kind: 'Message', text: c.messages.at(-1)[1], when: c.time, href: '/messages', action: 'Answer' })),
  ]

  const dates = Array.from({ length: 7 }, (_, i) => new Date(Date.UTC(2027, 2, 15 + i)))

  return (
    <div className="home">
      <section className="tile wall bench" data-mode="dark" data-bench aria-label="Packing bench">
        <div className="p-6 sm:p-7">
          <h1 className="title"><span data-some-left><span data-left>{left.length}</span> to pack before <span data-courier>five</span></span><span data-none-left hidden>All packed</span></h1>
          <p className="mt-2 text-muted">{store.today}. Pick a box, tick what goes in, then hold to close it.</p>
        </div>
        <div role="radiogroup" aria-label="Orders">
          <ul className="queue" data-queue>{left.map((order, i) => <OnBench order={order} chosen={i === 0} key={order.number} />)}</ul>
          <div className="bench-floor">
          <ul className="pile" data-pile>{ready.map((order) => <OnBench order={order} key={order.number} />)}</ul>
          <Van aboard={today.filter((order) => order.status === 'Collected').length} />
          </div>
        </div>
      </section>

      <section className="tile paper slips" data-mode="light" aria-label="Slip">
        {[...left, ...ready].map((order, i) => <Slip order={order} open={i === 0} packed={order.status === 'Ready'} key={order.number} />)}
        <div className="m-auto max-w-64 text-center" data-all-packed hidden><p className="text-2xl font-semibold tracking-tight">Everything is packed</p><p className="mt-2 text-muted">Print the courier list, or put the kettle on.</p><button className="btn mt-5" type="button" data-print>Print the list</button></div>
      </section>

      <section className="tile dial-tile" aria-labelledby="courier-title">
        <h2 className="tile-name" id="courier-title">Courier</h2>
        <Dial left={left.length} />
        <p className="text-center" aria-live="polite" data-pace />
      </section>

      <section className="tile paint takings" aria-labelledby="takings-title" data-takings>
        <h2 className="tile-name" id="takings-title">Taken <span data-day-name>today</span></h2>
        <p className="big" data-day-total>{dollars(week.at(-1)[2])}</p>
        <div className="day-bars" role="radiogroup" aria-label="Day">
          {week.map(([name, date, value]) => <label key={date} title={`${date}, ${dollars(value)}`}><input className="sr-only" type="radio" name="day" value={dollars(value)} data-name={name === 'Today' ? 'today' : `on ${date}`} defaultChecked={name === 'Today'} /><i style={{ height: `${Math.round((value / most) * 100)}%` }} /><span>{name === 'Today' ? 'Now' : name}</span></label>)}
        </div>
      </section>

      <section className="tile low" aria-labelledby="low-title" data-low-stock>
        <div className="flex items-baseline justify-between"><h2 className="tile-name" id="low-title">Running low</h2><Link className="text-sm text-muted hover:text-ink" href="/stock">All shelves</Link></div>
        <div className="low-pick" role="radiogroup" aria-label="Product">{low.map((p, i) => <label key={p.id}><input className="sr-only" type="radio" name="low" value={p.id} defaultChecked={i === 0} /><Good id={p.id} tall={42} /><span className="sr-only">{p.name}</span></label>)}</div>
        {low.map((p, i) => {
          const amount = Math.ceil((p.sold - p.stock - p.coming) / 10) * 10
          return (
            <div className="grid gap-3" data-low={p.id} data-stock={p.stock} data-sold={p.sold} data-coming={p.coming} hidden={i > 0} key={p.id}>
              <Shelf product={p} tall={44} />
              <p className="flex justify-between gap-3"><b className="font-medium">{p.name}</b><span className="text-sm text-muted"><span>{p.stock ? `${p.stock} left, ${lasts(p).toLowerCase()}` : 'Sold out'}</span></span></p>
              <button className="btn" type="button" data-hold="restock" data-amount={amount}><span>Hold to order {amount}</span></button>
            </div>
          )
        })}
      </section>

      <section className="tile deck-tile" aria-labelledby="waiting-title">
        <h2 className="tile-name" id="waiting-title">Waiting for you</h2>
        <ul className="deck" data-deck>
          {waiting.map((item) => (
            <li key={item.id}>
              <div className="flex items-center gap-3"><Avatar person={{ ...item.customer, online: false }} size="sm" /><p className="min-w-0 flex-1"><b className="block truncate font-medium">{item.customer.name}</b><span className="text-sm text-muted">{item.kind}, {item.when}</span></p></div>
              <p className="deck-text">{item.text}</p>
              <div className="mt-auto flex gap-2">
                {item.href ? <Link className="btn primary sm flex-1" href={item.href}>{item.action}</Link> : <button className="btn primary sm flex-1" type="button" data-deck-done={`${item.action.replace('Refund', 'Refunded')} to ${first(item.customer)}`}>{item.action}</button>}
                <button className="btn sm" type="button" data-deck-later>Later</button>
              </div>
            </li>
          ))}
        </ul>
        <p className="m-auto text-center text-muted" data-deck-empty hidden>Nobody is waiting.</p>
      </section>

      <section className="tile week" aria-labelledby="week-title">
        <div className="flex items-baseline justify-between"><h2 className="tile-name" id="week-title">This week</h2><Link className="text-sm text-muted hover:text-ink" href="/calendar">Calendar</Link></div>
        <div className="week-days" role="radiogroup" aria-label="Day">
          {dates.map((date) => {
            const key = date.toISOString().slice(0, 10)
            const count = events.filter(([day]) => day === key).length
            return <label key={key}><input className="sr-only" type="radio" name="week" value={key} defaultChecked={key === todayDate} /><b>{date.getUTCDate()}</b><span>{date.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' })}</span><i data-count={Math.min(count, 3)} /></label>
          })}
        </div>
        {dates.map((date) => {
          const key = date.toISOString().slice(0, 10)
          const list = events.filter(([day]) => day === key)
          return <ul className="week-list" data-week-day={key} hidden={key !== todayDate} key={key}>{list.length ? [...list].reverse().map(([, title, time, color]) => <li key={title}><span className={`status ${color}`} /><span className="flex-1">{title}</span><span className="text-muted">{time}</span></li>) : <li className="text-muted">Nothing planned.</li>}</ul>
        })}
      </section>

      <Section
        className="month" title={`${dollars(month.total)} in 4 weeks`} text={`${percent(month.change)} ${month.change > 0 ? 'more' : 'less'} than the 4 weeks before`}
        action={<Numbers title="Takings by day" head={['Day', 'Taken', 'Before']} rows={month.now.map((day, i) => [shortDate(day.date), dollars(takings(day)), dollars(takings(month.before[i]))])} />}
      >
        <LineChart
          height="13rem" label={`Takings by day. ${dollars(month.total)} in the last 4 weeks.`} labels={month.now.map((day) => shortDate(day.date))} unit="dollars"
          series={[{ name: 'Last 4 weeks', color: 'var(--ui-primary-text)', values: month.now.map(takings) }, { name: '4 weeks before', color: 'var(--ui-muted)', values: month.before.map(takings), faint: true }]}
        />
      </Section>

      <section className="tile tint till" aria-label="Takings by shop">
        <Receipt title={store.name} text="Last 4 weeks" rows={month.byShop.map((shop) => [shop.name, dollars(shop.total)])} total={['Total', dollars(month.total)]} foot={`${month.orders} orders, ${dollars(month.total / month.orders)} each`} />
        <Link className="btn icon till-open" href="/reports" aria-label="Open reports"><Icon name="right" /></Link>
      </section>
    </div>
  )
}
