import Link from 'next/link'
import { Bag, Free, PageHead, Sums, Wrap } from '@/components/parts'

export const metadata = { title: 'Your bag' }

export default function BagPage() {
  return (
    <>
      <PageHead title="Your bag" />
      <Wrap className="pb-24">
        <div className="bag-page" data-bag-full hidden>
          <div className="bag-stage"><Bag live="now" /><p className="text-center" data-bag-room /></div>
          <div className="min-w-0">
            <ul className="lines big" data-live="lines" />
            <div className="mt-8 grid gap-2"><Free /></div>
            <form className="mt-8 flex gap-2" data-code><input className="input min-w-0 flex-1" name="code" placeholder="Discount code" aria-label="Discount code" autoComplete="off" /><button className="btn">Use it</button></form>
            <p className="mt-2 text-sm text-muted" data-code-note role="status">Try HARBOR10.</p>
            <div className="mt-8"><Sums /></div>
            <Link className="btn primary xl wide mt-6 w-full" href="/checkout">Check out</Link>
          </div>
        </div>
        <div className="grid justify-items-center gap-5 py-10 text-center" data-bag-empty hidden><Bag className="w-64" /><h2 className="text-3xl font-semibold">It is empty</h2><p className="text-lg text-muted">That is easy to change.</p><Link className="btn primary lg" href="/shop">See everything</Link></div>
      </Wrap>
    </>
  )
}
