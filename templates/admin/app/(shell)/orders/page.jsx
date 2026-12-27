import Link from 'next/link'
import { Contents } from '@/components/goods'
import { Icon } from '@/components/icons'
import { Badge, More, PageHead } from '@/components/parts'
import { orders, statusColor } from '@/data/orders'
import { shopOf, shops } from '@/data/store'
import { money, plural } from '@/lib/format'

export const metadata = { title: 'Orders' }

export default function Orders() {
  return (
    <>
      <PageHead title="Orders" text="Every order from every shop, newest first.">
        <button className="btn" data-csv="orders"><Icon name="download" />Download</button>
        <Link className="btn primary sm:hidden" href="/orders/new"><Icon name="plus" />New order</Link>
      </PageHead>
      <div className="tile">
        <div className="toolbar px-5 sm:px-8" data-table="orders">
          <input className="input" type="search" placeholder="Search by name, number or product" aria-label="Search orders" />
          <select className="select" data-column="4" aria-label="Status">
            <option value="">Any status</option>
            {Object.keys(statusColor).map((status) => <option key={status}>{status}</option>)}
          </select>
          <select className="select" data-column="5" aria-label="Shop">
            <option value="">Every shop</option>
            {shops.map((shop) => <option key={shop.id}>{shop.name}</option>)}
          </select>
          <div data-selected hidden>
            <p><span data-count>0</span> selected</p>
            <button className="btn sm primary" data-bulk="Ready" data-color="primary">Mark as ready</button>
            <button className="btn sm" data-bulk="Collected" data-color="success">Mark as collected</button>
            <button className="btn sm ghost" data-clear>Clear</button>
          </div>
        </div>
        <div className="relative overflow-x-auto sm:px-3">
          <table className="table" id="orders">
            <thead>
              <tr>
                <th><input type="checkbox" className="checkbox" aria-label="Select all orders" /></th>
                <th aria-sort="none"><button className="sort">Order</button></th>
                <th aria-sort="none"><button className="sort">Customer</button></th>
                <th>Status</th>
                <th className="max-lg:hidden">Shop</th>
                <th className="max-md:hidden" aria-sort="none"><button className="sort">Placed</button></th>
                <th className="text-end" aria-sort="none"><button className="sort">Total</button></th>
                <th><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.number}>
                  <td><input type="checkbox" className="checkbox" aria-label={`Select order ${order.number}`} /></td>
                  <td className="tabular-nums"><Link className="font-medium hover:underline" href={`/orders/${order.number}`}>{order.number}</Link></td>
                  <td><div className="flex items-center gap-4"><span className="flex h-10 w-20 shrink-0 items-end max-md:hidden"><Contents order={order} tall={36} /></span><div><p className="whitespace-nowrap font-medium">{order.customer.name}</p><p className="max-w-64 truncate text-sm text-muted max-md:hidden">{order.lines.map((line) => line.product.name).join(', ')}</p></div></div></td>
                  <td><Badge color={statusColor[order.status]} data-status>{order.status}</Badge></td>
                  <td className="max-lg:hidden">{shopOf(order.shop).name}</td>
                  <td className="whitespace-nowrap text-muted max-md:hidden" data-sort={order.number}>{order.day}, {order.time}</td>
                  <td className="text-end tabular-nums" data-sort={order.total}>{money(order.total)}</td>
                  <td className="text-end">
                    <More id={`order-${order.number}`} label={`More for order ${order.number}`}>
                      <li><Link href={`/orders/${order.number}`}>Open</Link></li>
                      <li><Link href={`/customers/${order.customer.id}`}>See customer</Link></li>
                      <li><hr /></li>
                      <li><button className="danger" data-remove="tr" data-said={`Order ${order.number} archived`}>Archive</button></li>
                    </More>
                  </td>
                </tr>
              ))}
              <tr data-empty hidden><td className="py-14 text-center text-muted" colSpan={8}>No order matches. Try fewer words, or another status.</td></tr>
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-4 sm:px-8">
          <p className="text-sm text-muted">{plural(orders.length, 'recent order')}</p>
        </div>
      </div>
    </>
  )
}
