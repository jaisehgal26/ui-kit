import Link from 'next/link'
import { Bag, PageHead, Sums, Wrap } from '@/components/parts'
import { addresses, deliveries, me } from '@/data/shop'
import { money } from '@/lib/format'

export const metadata = { title: 'Check out' }

export default function Checkout() {
  return (
    <>
      <PageHead title="Check out" />
      <Wrap className="pb-24">
        <div className="checkout" data-bag-full hidden>
          <form className="wizard" data-checkout data-go="/thanks">
            <ol className="steps"><li aria-current="step">Address</li><li>Delivery</li><li>Payment</li></ol>
            <fieldset>
              <legend>Where should it go?</legend>
              <button className="btn justify-self-start" type="button" data-fill={JSON.stringify({ email: me.email, name: me.name, street: addresses[0].lines[1], city: 'Portland', postal: '04101' })}>Use my home address</button>
              <label className="validate">Email<input className="input lg" type="email" name="email" autoComplete="email" required /><small>Enter an email address, like name@example.com</small></label>
              <label className="validate">Name<input className="input lg" name="name" autoComplete="name" required /><small>Enter the name on the door</small></label>
              <label className="validate">Street and number<input className="input lg" name="street" autoComplete="street-address" required /><small>Enter a street and a number</small></label>
              <div className="grid gap-4 sm:grid-cols-[1fr_10rem]"><label className="validate">City<input className="input lg" name="city" autoComplete="address-level2" required /><small>Enter a city</small></label><label className="validate">Postal code<input className="input lg" name="postal" autoComplete="postal-code" required /><small>Enter a postal code</small></label></div>
              <div className="wizard-actions"><button className="btn primary lg" type="button" data-step="next">Go to delivery</button></div>
            </fieldset>
            <fieldset hidden>
              <legend>How fast?</legend>
              <div className="grid gap-2">{deliveries.map((way, i) => <label className="pick" key={way.id}><input className="radio" type="radio" name="delivery" value={way.id} defaultChecked={i === 0} /><span className="flex-1"><b>{way.name}</b><small>{way.text}</small></span><span data-way={way.id}>{way.price ? money(way.price) : 'Free'}</span></label>)}</div>
              <label className="field">Note for a gift, if it is one<textarea className="textarea" name="note" rows={2} placeholder="We write it by hand and leave out the price" /></label>
              <div className="wizard-actions"><button className="btn lg" type="button" data-step="back">Back</button><button className="btn primary lg" type="button" data-step="next">Go to payment</button></div>
            </fieldset>
            <fieldset hidden>
              <legend>Last step</legend>
              {/* Your turn: put your payment provider's form here. Never collect card numbers yourself. */}
              <div className="pay-here"><p className="text-lg font-medium">Your payment provider goes here</p><p className="text-muted">This template has no card fields on purpose. The README shows where to connect Stripe, Adyen or another provider. Until then, the button places a test order.</p></div>
              <p className="text-muted">Goes to <span className="text-ink" data-goes-to /></p>
              <div className="wizard-actions"><button className="btn lg" type="button" data-step="back">Back</button><button className="btn primary lg">Place a test order, <span data-sum="total" /></button></div>
            </fieldset>
          </form>
          <aside className="checkout-side" aria-label="Your order"><Bag live="now" className="mx-auto w-52" /><ul className="lines small" data-live="lines" /><Sums /></aside>
        </div>
        <div className="grid justify-items-center gap-5 py-10 text-center" data-bag-empty hidden><Bag className="w-64" /><h2 className="text-3xl font-semibold">Your bag is empty</h2><Link className="btn primary lg" href="/shop">See everything</Link></div>
      </Wrap>
    </>
  )
}
