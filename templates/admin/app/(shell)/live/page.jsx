import Link from 'next/link'
import { Icon } from '@/components/icons'
import { Avatar, PageHead } from '@/components/parts'
import { today } from '@/data/orders'
import { shopOf, store, team } from '@/data/store'

export const metadata = { title: 'Live orders' }

const columns = [
  ['To pack', 'warning'],
  ['Packing', 'info'],
  ['Ready', 'primary'],
  ['Collected', 'success'],
]

export default function Live() {
  return (
    <>
      <PageHead title="Live orders" text="Drag an order to the next column, or use its button. The courier comes at 5 pm.">
        <span className="inline-flex items-center gap-2 text-sm text-muted"><span className="status success pulse" />{store.today}</span>
      </PageHead>
      <div className="flex snap-x gap-3 relative overflow-x-auto border-t border-line px-5 py-5 sm:px-8 xl:grid xl:grid-cols-4">
        {columns.map(([status, color]) => {
          const list = today.filter((order) => order.status === status)
          return (
            <section className="flex min-h-96 w-72 shrink-0 snap-start scroll-ms-5 flex-col rounded-box bg-page p-2 xl:w-auto" data-column={status} key={status}>
              <h2 className="flex items-center gap-2 px-2 pt-1.5 pb-3 text-sm font-medium">
                <span className={`status ${color}`} />{status}<span className="ms-auto text-muted tabular-nums" data-count>{list.length}</span>
              </h2>
              <div className="grid content-start gap-2" data-cards>
                {list.map((order) => (
                  <article className="cursor-grab rounded-2xl bg-surface p-3.5 shadow-[0_0_0_1px_var(--ui-line)] active:cursor-grabbing" draggable="true" data-order={order.number} key={order.number}>
                    <div className="flex items-baseline justify-between gap-2">
                      <Link className="font-medium hover:underline" href={`/orders/${order.number}`} draggable="false">{order.customer.name}</Link>
                      <span className="text-xs text-muted tabular-nums">{order.time}</span>
                    </div>
                    <ul className="mt-1.5 grid gap-0.5 text-sm text-muted">
                      {order.lines.map((line) => <li key={line.product.id}>{line.count} × {line.product.name}, {line.variant}</li>)}
                    </ul>
                    {order.note && <p className="mt-2.5 rounded-lg bg-warning/15 px-2.5 py-1.5 text-sm">{order.note}</p>}
                    <div className="mt-3 flex items-center gap-2">
                      <span className="size-2 rounded-[2px]" style={{ background: shopOf(order.shop).color }} />
                      <span className="text-xs text-muted">{shopOf(order.shop).name}</span>
                      {order.express && <span className="badge danger xs">Express</span>}
                      <span className="ms-auto flex items-center gap-1.5">
                        {order.packer && <Avatar person={{ ...team.find((p) => p.id === order.packer), online: false }} size="xs" />}
                        <button className="btn icon sm ghost [[data-column]:last-child_&]:hidden" data-move aria-label={`Move order ${order.number} to the next column`}><Icon name="right" /></button>
                      </span>
                    </div>
                  </article>
                ))}
              </div>
              <p className="px-3 py-10 text-center text-sm text-muted" data-none hidden={list.length > 0}>Nothing here right now</p>
            </section>
          )
        })}
      </div>
    </>
  )
}
