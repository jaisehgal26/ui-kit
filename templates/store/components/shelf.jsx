import Link from 'next/link'
import { categories, colors, products } from '@/data/products'
import { Icon } from './icons'
import { Card } from './parts'

/* The list with its filters. Used by the shop, each department and the search page. */
export function Goods({ category, search }) {
  const list = category ? products.filter((p) => p.category === category) : products
  const shades = Object.entries(colors).filter(([name]) => list.some((p) => p.colors.includes(name)))
  const top = Math.max(...list.map((p) => p.price))
  return (
    <form className="goods" data-goods-list role="search" aria-label="Find goods">
      {search && <input className="input xl mb-6 w-full max-w-2xl" type="search" name="q" placeholder="Bag, blue, blanket" aria-label="Search" autoComplete="off" data-query />}
      <div className="filters">
        {!category && !search && <nav className="flex flex-wrap gap-2" aria-label="Departments">{categories.map(({ id, name }) => <Link className="btn" href={`/shop/${id}`} key={id}>{name}</Link>)}</nav>}
        <button className="btn sm:hidden" type="button" data-show-filters aria-expanded="false"><Icon name="sliders" />Filters</button>
        <div className="filter-set">
          <fieldset className="dots big"><legend className="sr-only">Color</legend>{shades.map(([name, hex]) => <label style={{ '--dot': hex }} title={name} key={name}><input className="sr-only" type="checkbox" name="color" value={name} /><span className="sr-only">{name}</span></label>)}</fieldset>
          <label className="flex items-center gap-3">Up to<input className="range w-32" type="range" name="price" min="10" max={top} defaultValue={top} step="1" /><output className="w-10 tabular-nums" data-price-out>${top}</output></label>
          <label className="flex items-center gap-2.5"><input className="checkbox" type="checkbox" name="new" />New only</label>
          <label className="flex items-center gap-2.5"><input className="checkbox" type="checkbox" name="stock" />In stock</label>
        </div>
        <div className="ms-auto flex items-center gap-3"><p className="text-muted whitespace-nowrap" aria-live="polite" data-found>{list.length} things</p><select className="select w-44" name="sort" aria-label="Sort"><option value="best">Most loved</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option><option value="name">Name</option></select></div>
      </div>
      <h2 className="sr-only">Goods</h2>
      <ul className="products">{list.map((product) => <Card product={product} wide={product.wide} key={product.id} />)}</ul>
      <div className="empty my-10" data-none hidden><h2 className="empty-title">Nothing like that on the island</h2><p>Take a filter away, or try another word.</p><button className="btn" type="reset">Clear the filters</button></div>
    </form>
  )
}
