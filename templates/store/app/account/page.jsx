import Link from 'next/link'
import { Art } from '@/components/art'
import { colorOf, productOf } from '@/data/products'
import { orders } from '@/data/shop'
import { money, priceOf } from '@/lib/format'

export const metadata = { title: 'Your orders' }

export default function Orders() {
  return (
    <ul className="grid gap-4">
      {orders.map((order) => {
        const total = order.lines.reduce((sum, [id, , size, count]) => sum + priceOf(productOf(id), size) * count, order.delivery)
        return (
          <li className="past" style={{ '--c': colorOf(order.lines[0][1]) }} key={order.number}>
            <div className="past-goods" aria-hidden="true">{order.lines.map(([id, color]) => <Art id={id} color={colorOf(color)} key={id} />)}</div>
            <div className="min-w-0 flex-1">
              <h2 className="text-2xl font-semibold">{order.state}</h2><p className="text-muted">{order.step === 4 ? `Arrived ${order.arrives}` : `Arrives ${order.arrives}`}</p>
              <ul className="mt-4 grid gap-1">{order.lines.map(([id, color, size, count]) => <li key={id}>{count} × <Link className="hover:underline" href={`/products/${id}`}>{productOf(id).name}</Link>, <span className="text-muted">{[color, size].filter(Boolean).join(', ')}</span></li>)}</ul>
            </div>
            <div className="grid content-between gap-6 sm:text-end"><p><span className="block text-xl font-medium tabular-nums">{money(total)}</span><span className="text-muted">Order {order.number}, {order.placed}</span></p><div className="flex flex-wrap gap-2 sm:justify-end">{order.step < 4 && <Link className="btn primary" href="/track">Follow it</Link>}<button className="btn" type="button" data-again={JSON.stringify(order.lines)}>Order it again</button></div></div>
          </li>
        )
      })}
    </ul>
  )
}
