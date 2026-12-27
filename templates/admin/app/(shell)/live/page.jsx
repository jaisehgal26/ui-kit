import Link from 'next/link'
import { Contents } from '@/components/goods'
import { Icon } from '@/components/icons'
import { Avatar, PageHead } from '@/components/parts'
import { today } from '@/data/orders'
import { shopOf, store, team } from '@/data/store'

export const metadata = { title: 'Board' }

const columns = [
  ['To pack', 'warning', 'Everything is packed'],
  ['Packing', 'info', 'Nobody is packing'],
  ['Ready', 'primary', 'Nothing is ready yet'],
  ['Collected', 'success', 'The courier has not been'],
]

export default function Live() {
  return (
    <>
      <PageHead title="Board" text="Drag an order to where it belongs. The courier comes at 5 pm.">
        <span className="inline-flex items-center gap-2 text-sm text-muted"><span className="status success pulse" />{store.today}</span>
      </PageHead>
      <div className="kanban" id="board">
        {columns.map(([status, color, empty]) => {
          const list = today.filter((order) => order.status === status)
          return (
            <section aria-label={status} data-name={status} key={status}>
              <h2 className="kanban-title"><span className={`status ${color}`} />{status}<span data-count>{list.length}</span></h2>
              <ul data-empty={empty}>
                {list.map((order) => (
                  <li className="group" tabIndex={0} data-order={order.number} key={order.number}>
                    <div className="mb-3 flex h-12 items-end"><Contents order={order} tall={44} /></div>
                    <div className="flex items-baseline justify-between gap-2">
                      <Link className="truncate font-medium hover:underline" href={`/orders/${order.number}`}>{order.customer.name}</Link>
                      <span className="shrink-0 text-xs text-muted tabular-nums">{order.time}</span>
                    </div>
                    <ul className="mt-1.5 text-sm text-muted">
                      {order.lines.map((line) => <li key={line.product.id}>{line.count} × {line.product.name}, {line.variant}</li>)}
                    </ul>
                    {order.note && <p className="mt-2.5 border-s-2 border-warning ps-2.5 text-sm">{order.note}</p>}
                    <div className="mt-3 flex min-h-6 items-center gap-2 text-xs text-muted">
                      <span className="size-2 shrink-0 rounded-[2px]" style={{ background: shopOf(order.shop).color }} />{shopOf(order.shop).name}
                      {order.express && <span className="badge danger xs">Express</span>}
                      {order.packer && <span className="ms-auto"><Avatar person={{ ...team.find((p) => p.id === order.packer), online: false }} size="xs" /></span>}
                    </div>
                    <button className="btn icon sm absolute end-2 bottom-2 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 [section:last-child_&]:hidden" data-move="next" aria-label={`Move order ${order.number} to the next column`}><Icon name="right" /></button>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </>
  )
}
