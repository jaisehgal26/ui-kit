import Link from 'next/link'
import { Numbers, RowChart } from '@/components/charts'
import { Icon } from '@/components/icons'
import { Badge, PageHead, Photo, Section } from '@/components/parts'
import { orderOf, returnReasons, returns } from '@/data/orders'
import { productOf } from '@/data/products'
import { money, plural } from '@/lib/format'

export const metadata = { title: 'Returns' }

const tabs = [['Waiting', 'warning'], ['On its way back', 'info'], ['Refunded', 'success'], ['Declined', 'neutral']]

export default function Returns() {
  return (
    <>
      <PageHead title="Returns" text="Answer within two days. After that, a return is accepted automatically." />
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <Section>
          <div className="-mx-1 mb-5 relative overflow-x-auto px-1 py-1">
            <div className="tabs" role="tablist" aria-label="Returns">
              {tabs.map(([name], i) => <button className="tab" role="tab" aria-selected={i === 0} aria-controls={`returns-${i}`} tabIndex={i ? -1 : 0} key={name}>{name}</button>)}
            </div>
          </div>
          {tabs.map(([name, color], i) => {
            const list = returns.filter((item) => item.state === name)
            return (
              <div id={`returns-${i}`} role="tabpanel" aria-label={name} hidden={i > 0} key={name}>
                {list.length === 0 && <div className="empty"><Icon name="back" /><h3 className="empty-title">Nothing declined</h3><p>Returns you say no to are kept here, with your reason.</p></div>}
                <ul className="grid gap-3">
                  {list.map((item) => {
                    const order = orderOf(item.order)
                    const product = productOf(item.product)
                    return (
                      <li className="flex flex-wrap items-center gap-4 rounded-box p-4 shadow-[0_0_0_1px_var(--ui-line)]" key={item.id}>
                        <Photo product={product} className="size-14" />
                        <div className="min-w-44 flex-1">
                          <p className="font-medium">{product.name}, {item.reason.toLowerCase()}</p>
                          <p className="text-sm text-muted">{order.customer.name}, <Link className="link quiet" href={`/orders/${order.number}`}>order {order.number}</Link></p>
                          <p className="text-sm text-muted">Asked {item.asked}</p>
                        </div>
                        <p className="font-medium tabular-nums">{money(item.refund)}</p>
                        {name === 'Waiting' ? (
                          <div className="flex gap-2">
                            <button className="btn sm" data-remove="li" data-said={`Return ${item.id} declined`}>Decline</button>
                            <button className="btn sm primary" data-remove="li" data-said={`Return ${item.id} accepted`}>Accept</button>
                          </div>
                        ) : <Badge color={color}>{name}</Badge>}
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </Section>
        <Section title="Why things come back" text="Last 90 days" className="xl:border-s" action={<Numbers title="Reasons for returns" head={['Reason', 'Returns']} rows={returnReasons} />}>
          <RowChart rows={returnReasons} />
          <p className="mt-6 text-sm text-muted">23 of {returnReasons.reduce((n, r) => n + r[1], 0)} returns are about size. {plural(2, 'shirt')} have no size table yet: <Link className="link" href="/products/linen-shirt/edit">add one</Link>.</p>
        </Section>
      </div>
    </>
  )
}
