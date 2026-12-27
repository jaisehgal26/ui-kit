import { Icon } from '@/components/icons'
import { PageHead, Section } from '@/components/parts'
import { customers } from '@/data/people'
import { products } from '@/data/products'
import { shops } from '@/data/store'
import { initials, money } from '@/lib/format'

export const metadata = { title: 'New order' }

export default function NewOrder() {
  const first = products[1]
  return (
    <form data-order-form data-done="Order created" data-go="/orders">
      <PageHead back={['/orders', 'Orders']} title="New order" text="For orders by phone, by email or at the counter.">
        <button className="btn primary">Create order</button>
      </PageHead>
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div>
          <Section title="Who is it for?">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="field">
                <label htmlFor="customer">Customer</label>
                <div className="combobox">
                  <input className="input" id="customer" name="customer" role="combobox" aria-expanded="false" aria-controls="customer-list" placeholder="Search by name" autoComplete="off" required />
                  <div id="customer-list" role="listbox" popover="manual" aria-label="Customers">
                    {customers.map((person) => (
                      <button type="button" role="option" tabIndex={-1} data-value={person.name} key={person.id}><span className={`avatar ${person.color} sm`} aria-hidden="true">{initials(person.name)}</span>{person.name}</button>
                    ))}
                    <p data-empty hidden>Nobody has that name. Keep typing to add them.</p>
                  </div>
                </div>
              </div>
              <label className="field">Shop
                <select className="select" name="shop" defaultValue="harbor">{shops.map((shop) => <option value={shop.id} key={shop.id}>{shop.name}</option>)}</select>
              </label>
            </div>
          </Section>
          <Section title="Products">
            <div className="grid gap-3" data-lines>
              <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-hover p-3" data-line>
                <select className="select min-w-44 flex-1" name="product" defaultValue={first.id} aria-label="Product">
                  {products.map((product) => <option value={product.id} data-price={product.price} disabled={product.stock === 0} key={product.id}>{product.name}{product.stock === 0 ? ', sold out' : ''}</option>)}
                </select>
                <div className="join">
                  <button className="btn" type="button" data-step-by="-1" aria-label="One less"><Icon name="minus" /></button>
                  <input className="input w-14 text-center [appearance:textfield]" type="number" name="count" min="1" defaultValue="1" aria-label="How many" />
                  <button className="btn" type="button" data-step-by="1" aria-label="One more"><Icon name="plus" /></button>
                </div>
                <span className="w-20 text-end font-medium tabular-nums" data-line-total>{money(first.price)}</span>
                <button className="btn icon ghost sm" type="button" data-drop-line aria-label="Remove this product"><Icon name="close" /></button>
              </div>
            </div>
            <button className="btn sm mt-3" type="button" data-add-line><Icon name="plus" />Add a product</button>
          </Section>
          <Section title="Delivery">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="field sm:col-span-2">Street and number<input className="input" name="street" autoComplete="off" /></label>
              <label className="field">City<input className="input" name="city" autoComplete="off" /></label>
              <label className="field">Postal code<input className="input" name="postal" autoComplete="off" /></label>
              <label className="field sm:col-span-2">Note<textarea className="textarea" name="note" rows={2} placeholder="Shown to whoever packs it" /></label>
            </div>
          </Section>
        </div>
        <div className="grid content-start gap-3">
          <Section title="Total" className="xl:sticky xl:top-20">
            <dl className="grid grid-cols-2 gap-y-2.5 text-sm">
              <dt className="text-muted">Goods</dt><dd className="text-end tabular-nums" data-goods>{money(first.price)}</dd>
              <dt className="text-muted">Delivery</dt><dd className="text-end tabular-nums" data-delivery>Free</dd>
              <dt className="mt-2 border-t border-line pt-3 text-base font-medium">Total</dt><dd className="mt-2 border-t border-line pt-3 text-end text-base font-semibold tabular-nums" data-total>{money(first.price)}</dd>
            </dl>
            <fieldset className="mt-6 grid gap-3 text-sm">
              <legend className="mb-3 font-medium">Payment</legend>
              {['Paid already', 'Send a payment link', 'Pay in 30 days'].map((text, i) => <label className="flex items-center gap-2.5" key={text}><input className="radio" type="radio" name="payment" value={text} defaultChecked={i === 0} />{text}</label>)}
            </fieldset>
          </Section>
        </div>
      </div>
    </form>
  )
}
