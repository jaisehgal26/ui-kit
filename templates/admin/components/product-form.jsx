import Link from 'next/link'
import { categories } from '@/data/products'
import { shops } from '@/data/store'
import { money } from '@/lib/format'
import { Icon } from './icons'
import { PageHead, Photo, Section } from './parts'

/* Used for a new product and for editing one. */
export function ProductForm({ product }) {
  const { name, about, price, cost, stock, low, sku, category, variants = [] } = product ?? {}
  return (
    <form data-product-form data-done={product ? `${name} saved` : 'Product added'} data-go={product ? `/products/${product.id}` : '/products'}>
      <PageHead back={product ? [`/products/${product.id}`, name] : ['/products', 'Products']} title={product ? `Edit ${name.toLowerCase()}` : 'New product'}>
        <Link className="btn" href={product ? `/products/${product.id}` : '/products'}>Cancel</Link>
        <button className="btn primary">{product ? 'Save changes' : 'Add product'}</button>
      </PageHead>
      <div className="grid xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div>
          <Section title="Basics">
            <div className="grid gap-5">
              <label className="validate">Name<input className="input" name="name" defaultValue={name} required /><small>Give the product a name</small></label>
              <label className="field">Description<textarea className="textarea" name="about" rows={3} defaultValue={about} /><small>Two or three sentences. Say what it is made of.</small></label>
            </div>
          </Section>
          <Section title="Photos" text="The first one is shown in lists.">
            {product && (
              <div className="mb-4 flex flex-wrap gap-3">
                <div className="relative" data-photo>
                  <Photo product={product} className="size-28 rounded-box" />
                  <button className="btn icon xs absolute end-1.5 top-1.5" type="button" data-remove="[data-photo]" data-said="Photo removed" aria-label="Remove this photo"><Icon name="close" /></button>
                </div>
              </div>
            )}
            <div className="dropzone">
              <label><input type="file" name="photos" accept="image/*" multiple /><Icon name="upload" /><strong>Drop photos here, or choose them</strong><small>PNG or JPG, at least 1,200 pixels wide</small></label>
            </div>
          </Section>
          <Section title="Price">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="field">Price<input className="input" type="number" name="price" min="0" step="0.01" defaultValue={price?.toFixed(2)} required /></label>
              <label className="field">Costs you<input className="input" type="number" name="cost" min="0" step="0.01" defaultValue={cost?.toFixed(2)} /></label>
            </div>
            <p className="mt-3 text-sm text-muted" role="status" data-margin>{price ? `You keep ${money(price - cost)} on each, ${Math.round((1 - cost / price) * 100)}% of the price` : 'Enter a price to see what you keep'}</p>
          </Section>
          <Section title="Options" text="Sizes or colors people can choose.">
            <div className="tags" data-name="variants">
              {variants.map((variant) => (
                <span data-tag={variant} key={variant}>{variant}<button type="button" aria-label={`Remove ${variant}`}><Icon name="close" className="size-4" /></button><input type="hidden" name="variants" value={variant} readOnly /></span>
              ))}
              <input type="text" placeholder="Add an option" aria-label="Add an option" />
            </div>
          </Section>
        </div>
        <div className="xl:border-s xl:border-line">
          <Section title="Stock">
            <div className="grid grid-cols-2 gap-5">
              <label className="field">In stock<input className="input" type="number" name="stock" min="0" defaultValue={stock ?? 0} /></label>
              <label className="field">Order more below<input className="input" type="number" name="low" min="0" defaultValue={low ?? 10} /></label>
              <label className="field col-span-2">Code<input className="input" name="sku" defaultValue={sku} placeholder="BAG-03" /></label>
            </div>
          </Section>
          <Section title="Category">
            <select className="select" name="category" defaultValue={category} aria-label="Category">{categories.map((c) => <option key={c.name}>{c.name}</option>)}</select>
          </Section>
          <Section title="Sold in">
            <div className="grid gap-3.5">
              {shops.map((shop) => <label className="flex items-center justify-between gap-4 text-sm" key={shop.id}>{shop.name}<input className="toggle" type="checkbox" role="switch" name="shops" value={shop.id} defaultChecked={Boolean(product) || shop.id === 'web'} /></label>)}
            </div>
          </Section>
        </div>
      </div>
    </form>
  )
}
