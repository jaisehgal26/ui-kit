import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Barcode, Parcel } from '@/components/goods'
import { Icon } from '@/components/icons'
import { Badge, Dialog, Facts, More, PageHead, Person, Photo, Section } from '@/components/parts'
import { clock, orderOf, orders, statusColor } from '@/data/orders'
import { shopOf, team } from '@/data/store'
import { money, plural } from '@/lib/format'

export const generateStaticParams = () => orders.map((order) => ({ id: String(order.number) }))
export const generateMetadata = async ({ params }) => ({ title: `Order ${(await params).id}` })

const stages = [
  ['To pack', 'Mark as packing'],
  ['Packing', 'Mark as ready'],
  ['Ready', 'Mark as collected'],
  ['Collected', 'Mark as delivered'],
  ['Delivered'],
]

export default async function OrderPage({ params }) {
  const order = orderOf((await params).id)
  if (!order) notFound()
  const { customer } = order
  const packer = team.find((person) => person.id === order.packer)
  const stage = stages.findIndex(([name]) => name === order.status)
  const log = [
    [order.time, `${customer.name} placed the order`, shopOf(order.shop).name],
    [clock(order.hour + 0.02), `${money(order.total)} paid`, order.shop === 'trade' ? 'On account, 30 days' : 'Card ending 4242'],
    packer && [clock(order.hour + 0.3), `${packer.name} started packing`],
    packer && stage > 1 && [clock(order.hour + 0.55), 'Packed and ready', plural(order.pieces, 'piece')],
    stage > 2 && ['5:04 pm', 'Collected by the courier'],
    order.status === 'Refunded' && ['March 11', `${money(order.goods)} refunded`, 'Arrived damaged'],
  ].filter(Boolean)

  return (
    <>
      <PageHead back={['/orders', 'Orders']} title={<span className="inline-flex flex-wrap items-center gap-3">Order {order.number}<Badge color={statusColor[order.status]} data-status>{order.status}</Badge></span>} text={`${order.day} at ${order.time}, ${shopOf(order.shop).name}`}>
        <button className="btn" data-print><Icon name="print" />Print</button>
        {stages[stage]?.[1] && <button className="btn primary" data-next-step>{stages[stage][1]}</button>}
        <More id="order-more" label="More actions">
          <li><button command="show-modal" commandfor="refund">Refund</button></li>
          <li><Link href="/orders/new">Order again</Link></li>
        </More>
      </PageHead>

      {stage >= 0 && (
        <section className="tile wall order-top" data-mode="dark">
          <Parcel order={order} scale={1.5} />
          <ol className="steps min-w-[30rem] flex-1" id="order-steps">
            {stages.map(([name, next], i) => <li key={name} aria-current={i === stage ? 'step' : undefined} data-status={name} data-color={statusColor[name]} data-next={next}>{name}</li>)}
          </ol>
          <div className="order-label" data-mode="light"><Barcode value={order.number} /><p className="font-medium">{customer.name}</p><p className="text-sm">{customer.city}</p></div>
        </section>
      )}

      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div>
          <Section title={plural(order.pieces, 'piece')}>
            {order.note && <div className="alert warning mb-5"><div><strong>Note from {customer.name.split(' ')[0]}.</strong> {order.note}</div></div>}
            <ul className="grid gap-4">
              {order.lines.map((line) => (
                <li className="flex items-center gap-3 sm:gap-4" key={line.product.id}>
                  <Photo product={line.product} className="size-14" />
                  <div className="min-w-0 flex-1">
                    <Link className="font-medium hover:underline" href={`/products/${line.product.id}`}>{line.product.name}</Link>
                    <p className="text-sm text-muted">{line.variant}, {line.product.sku}</p>
                  </div>
                  <p className="text-sm text-muted tabular-nums">{line.count} × {money(line.product.price)}</p>
                  <p className="min-w-14 text-end font-medium tabular-nums sm:w-20">{money(line.total)}</p>
                </li>
              ))}
            </ul>
            <div className="ms-auto mt-6 max-w-64 border-t border-line pt-4">
              <Facts items={[['Goods', money(order.goods)], ['Delivery', order.delivery ? money(order.delivery) : 'Free'], ['Total', <strong className="text-base" key="total">{money(order.total)}</strong>]]} />
            </div>
          </Section>
          <Section title="What happened">
            <ol className="timeline">
              {log.map(([time, text, more]) => <li key={text}><time>{time}</time><div><p className="font-medium">{text}</p>{more && <p className="text-sm text-muted">{more}</p>}</div></li>)}
            </ol>
          </Section>
        </div>
        <div className="grid content-start gap-3">
          <Section title="Customer">
            <Person person={customer} text={plural(customer.orders, 'order')} href={`/customers/${customer.id}`} />
            <ul className="mt-5 grid gap-2.5 text-sm">
              <li className="flex items-center gap-2.5"><Icon name="mail" className="size-4 text-muted" /><a className="link quiet" href={`mailto:${customer.email}`}>{customer.email}</a></li>
              <li className="flex items-center gap-2.5"><Icon name="pin" className="size-4 text-muted" />{customer.city}</li>
            </ul>
          </Section>
          <Section title="Delivery">
            <Facts items={[['Method', order.express ? 'Express, next day' : 'Standard, 2 to 4 days'], ['Courier', '5 pm pickup'], ['Packed by', packer?.name ?? 'Nobody yet'], ['Parcels', order.pieces > 12 ? 2 : 1]]} />
          </Section>
          <Section title="Notes for the team">
            <form className="grid gap-3" data-done="Note saved">
              <textarea className="textarea" name="note" rows={3} placeholder="Only your team sees this" aria-label="Note for the team" required />
              <button className="btn sm justify-self-start">Save note</button>
            </form>
          </Section>
        </div>
      </div>

      <Dialog id="refund" title={`Refund order ${order.number}`} text={`The money goes back to ${customer.name} within five days.`}>
        <form className="mt-5 grid gap-4" data-done="Refund sent">
          <label className="field">Amount<input className="input" type="number" name="amount" defaultValue={order.goods.toFixed(2)} min="0.01" max={order.total} step="0.01" required /><small>Up to {money(order.total)}</small></label>
          <label className="flex items-center gap-2.5 text-sm"><input className="checkbox" type="checkbox" name="restock" defaultChecked />Put the pieces back in stock</label>
          <div className="modal-actions"><button className="btn" type="button" command="close" commandfor="refund">Cancel</button><button className="btn danger">Refund</button></div>
        </form>
      </Dialog>
    </>
  )
}
