import Link from 'next/link'
import { Good } from '@/components/goods'
import { Icon } from '@/components/icons'
import { Badge, More, PageHead } from '@/components/parts'
import { categories, products, stockState } from '@/data/products'
import { money, number } from '@/lib/format'

export const metadata = { title: 'Products' }

export default function Products() {
  return (
    <>
      <PageHead title="Products" text={`${products.length} products in ${new Set(products.map((p) => p.category)).size} categories.`}>
        <button className="btn" data-csv="products"><Icon name="download" />Download</button>
        <Link className="btn primary" href="/products/new"><Icon name="plus" />New product</Link>
      </PageHead>
      <div className="tile">
        <div className="toolbar px-5 sm:px-8" data-table="products">
          <input className="input" type="search" placeholder="Search products" aria-label="Search products" />
          <select className="select" data-column="3" aria-label="Category">
            <option value="">Every category</option>
            {categories.map((category) => <option key={category.name}>{category.name}</option>)}
          </select>
          <select className="select" data-column="4" aria-label="Stock">
            <option value="">Any stock</option><option>In stock</option><option>Low</option><option>Sold out</option>
          </select>
          <div data-selected hidden>
            <p><span data-count>0</span> selected</p>
            <button className="btn sm" data-bulk="Hidden" data-color="neutral">Hide from shops</button>
            <button className="btn sm ghost" data-clear>Clear</button>
          </div>
        </div>
        <div className="relative overflow-x-auto sm:px-3">
          <table className="table" id="products">
            <thead>
              <tr>
                <th><input type="checkbox" className="checkbox" aria-label="Select all products" /></th>
                <th aria-sort="none"><button className="sort">Product</button></th>
                <th className="max-md:hidden">Category</th>
                <th>Stock</th>
                <th className="text-end max-lg:hidden" aria-sort="none"><button className="sort">Sold, 4 weeks</button></th>
                <th className="text-end" aria-sort="none"><button className="sort">Price</button></th>
                <th><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => {
                const [text, color] = stockState(product)
                return (
                  <tr key={product.id}>
                    <td><input type="checkbox" className="checkbox" aria-label={`Select ${product.name}`} /></td>
                    <td className="py-2.5" data-sort={product.name}>
                      <div className="flex items-center gap-3">
                        <span className="grid size-14 shrink-0 place-items-center max-sm:hidden"><Good id={product.id} tall={54} /></span>
                        <div><Link className="font-medium hover:underline" href={`/products/${product.id}`}>{product.name}</Link><p className="text-sm text-muted">{product.sku}</p></div>
                      </div>
                    </td>
                    <td className="max-md:hidden">{product.category}</td>
                    <td><Badge color={color} data-status>{text}</Badge></td>
                    <td className="text-end tabular-nums max-lg:hidden">{number(product.sold)}</td>
                    <td className="text-end tabular-nums" data-sort={product.price}>{money(product.price)}</td>
                    <td className="text-end">
                      <More id={`product-${product.id}`} label={`More for ${product.name}`}>
                        <li><Link href={`/products/${product.id}`}>Open</Link></li>
                        <li><Link href={`/products/${product.id}/edit`}>Edit</Link></li>
                        <li><hr /></li>
                        <li><button className="danger" data-remove="tr" data-said={`${product.name} deleted`}>Delete</button></li>
                      </More>
                    </td>
                  </tr>
                )
              })}
              <tr data-empty hidden><td className="py-14 text-center text-muted" colSpan={7}>No product matches. Try another word or category.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
