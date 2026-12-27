import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Icon } from '@/components/icons'
import { Avatar, Badge, Figure, PageHead, Photo, Section } from '@/components/parts'
import { orders, statusColor } from '@/data/orders'
import { customerOf, customers, groups } from '@/data/people'
import { dollars, money } from '@/lib/format'

export const generateStaticParams = () => customers.map(({ id }) => ({ id }))
export const generateMetadata = async ({ params }) => ({ title: customerOf((await params).id)?.name })

export default async function CustomerPage({ params }) {
  const person = customerOf((await params).id)
  if (!person) notFound()
  const list = orders.filter((order) => order.customer === person)
  const bought = [...new Set(list.flatMap((order) => order.lines.map((line) => line.product)))]
  return (
    <>
      <PageHead back={['/customers', 'Customers']} title={<span className="inline-flex items-center gap-4"><Avatar person={person} size="lg" />{person.name}</span>}>
        <a className="btn" href={`mailto:${person.email}`}><Icon name="mail" />Email</a>
        <Link className="btn primary" href="/orders/new"><Icon name="plus" />New order</Link>
      </PageHead>
      <Section>
        <dl className="flex flex-wrap gap-x-14 gap-y-5">
          <Figure name="Spent" value={dollars(person.spent)} />
          <Figure name="Orders" value={person.orders} />
          <Figure name="Average order" value={dollars(person.spent / person.orders)} />
          <Figure name="Customer since" value={person.since} />
        </dl>
      </Section>
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div>
          <Section title="Latest orders">
            <div className="-mx-5 relative overflow-x-auto">
              <table className="table">
                <thead><tr><th>Order</th><th>Status</th><th className="max-sm:hidden">Placed</th><th className="text-end">Total</th></tr></thead>
                <tbody>{list.map((order) => <tr key={order.number}><td><Link className="font-medium hover:underline" href={`/orders/${order.number}`}>{order.number}</Link></td><td><Badge color={statusColor[order.status]}>{order.status}</Badge></td><td className="text-muted max-sm:hidden">{order.day}, {order.time}</td><td className="text-end tabular-nums">{money(order.total)}</td></tr>)}</tbody>
              </table>
            </div>
          </Section>
          <Section title="Bought lately">
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {bought.map((product) => <li key={product.id}><Link href={`/products/${product.id}`}><Photo product={product} className="aspect-square w-full rounded-box" /><p className="mt-2 text-sm font-medium">{product.name}</p></Link></li>)}
            </ul>
          </Section>
        </div>
        <div className="grid content-start gap-3">
          <Section title="Contact">
            <ul className="grid gap-2.5 text-sm">
              <li className="flex items-center gap-2.5"><Icon name="mail" className="size-4 text-muted" />{person.email}</li>
              <li className="flex items-center gap-2.5"><Icon name="pin" className="size-4 text-muted" />{person.city}</li>
            </ul>
          </Section>
          <Section title="Groups">
            {person.groups.length ? <div className="flex flex-wrap gap-2">{person.groups.map((name) => <span className={`badge ${groups.find((g) => g.name === name).color}`} key={name}>{name}</span>)}</div> : <p className="text-sm text-muted">Not in a group. Five orders make a regular.</p>}
          </Section>
          <Section title="Note">
            <form className="grid gap-3" data-done="Note saved">
              <textarea className="textarea" name="note" rows={3} defaultValue={person.note} placeholder="Anything worth remembering" aria-label="Note" />
              <button className="btn sm justify-self-start">Save note</button>
            </form>
          </Section>
        </div>
      </div>
    </>
  )
}
