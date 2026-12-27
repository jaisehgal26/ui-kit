import Link from 'next/link'
import { Bag, Wrap } from '@/components/parts'
import { Route } from '@/components/route'
import { orders } from '@/data/shop'

export const metadata = { title: 'Thank you' }

export default function Thanks() {
  return (
    <Wrap className="pt-10 pb-24 sm:pt-14">
      <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1fr_24rem]">
        <div>
          <h1 className="title">Thank you. We are packing.</h1>
          <p className="mt-5 max-w-[46ch] text-lg text-muted">Order <b className="font-medium text-ink" data-order-number>{orders[0].number}</b> is on its way to the quay. We sent the details to <span className="text-ink" data-order-email>your email address</span>.</p>
          <div className="mt-8 flex flex-wrap gap-2"><Link className="btn primary lg" href="/track">Follow your order</Link><Link className="btn lg" href="/shop">Keep looking around</Link></div>
        </div>
        <Bag live="order" />
      </div>
      <Route step={0} className="mt-14" />
    </Wrap>
  )
}
