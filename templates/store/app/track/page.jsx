import Link from 'next/link'
import { PageHead, Wrap } from '@/components/parts'
import { Route } from '@/components/route'
import { me, orders, stages } from '@/data/shop'

export const metadata = { title: 'Where is my order' }

export default function Track() {
  const order = orders[0]
  return (
    <>
      <PageHead title="Where is my order?" />
      <Wrap className="grid gap-12 pb-24">
        <form className="grid max-w-3xl gap-3 sm:grid-cols-[1fr_1.4fr_auto] sm:items-start" data-track={JSON.stringify(orders.map(({ number, step, state, arrives }) => ({ number, step, state, arrives })))}>
          <label className="validate">Order number<input className="input lg" name="number" inputMode="numeric" pattern="[0-9]{5}" defaultValue={order.number} required /><small>Five digits, from your email</small></label>
          <label className="validate">Email<input className="input lg" type="email" name="email" defaultValue={me.email} autoComplete="email" required /><small>The address you ordered with</small></label>
          <button className="btn primary lg sm:mt-7">Find it</button>
        </form>
        <section aria-live="polite">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3"><h2 className="text-3xl font-semibold" data-track-state>{stages[order.step]}</h2><p className="text-lg text-muted" data-track-when>Arrives {order.arrives}</p></div>
          <Route step={order.step} />
          <p className="mt-6 text-muted" data-track-note>Something wrong? <Link className="link" href="/help">Write to us</Link> with your order number.</p>
        </section>
      </Wrap>
    </>
  )
}
