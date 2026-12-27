import Link from 'next/link'
import { Good, Shelf } from '@/components/goods'
import { Icon } from '@/components/icons'
import { Badge, Dialog, PageHead, Photo } from '@/components/parts'
import { products, stockState } from '@/data/products'
import { number } from '@/lib/format'
import { lasts } from '@/lib/shelf'

export const metadata = { title: 'Shelves' }

function Count({ product }) {
  return (
    <div className="join ms-auto flex w-fit">
      <button className="btn sm" type="button" data-step-by="-1" aria-label={`One less ${product.name}`}><Icon name="minus" /></button>
      <input className="input sm w-16 text-center [appearance:textfield]" type="number" min="0" defaultValue={product.stock} aria-label={`${product.name} in stock`} data-quiet-save />
      <button className="btn sm" type="button" data-step-by="1" aria-label={`One more ${product.name}`}><Icon name="plus" /></button>
    </div>
  )
}

export default function Stock() {
  const low = products.filter((p) => p.stock < p.low)
  const list = [...products].sort((a, b) => a.stock / a.low - b.stock / b.low)
  return (
    <>
      <PageHead title="Shelves" text="Each picture is two days of selling. The faded ones are on their way.">
        <div className="tabs" role="tablist" aria-label="View"><button className="tab" role="tab" aria-selected="true" aria-controls="view-shelves">Shelves</button><button className="tab" role="tab" aria-selected="false" aria-controls="view-list" tabIndex={-1}>List</button></div>
        <button className="btn" data-csv="stock"><Icon name="download" />Download</button>
        <button className="btn primary" command="show-modal" commandfor="reorder">Order more</button>
      </PageHead>
      <section className="tile wall" data-mode="dark" id="view-shelves" role="tabpanel" aria-label="Shelves">
        <ul className="bays">
          {list.map((product) => {
            const [text, color] = stockState(product)
            return (
              <li className="bay" data-stock-row={product.id} data-low={product.low} data-sold={product.sold} data-coming={product.coming} key={product.id}>
                <Shelf product={product} tall={64} />
                <div className="rail" data-mode="light">
                  <p className="min-w-36 flex-1"><Link className="font-semibold hover:underline" href={`/products/${product.id}`}>{product.name}</Link><span className="block text-sm text-muted" data-lasts>{lasts(product)}</span></p>
                  <Badge color={color}>{text}</Badge>
                  <Count product={product} />
                </div>
              </li>
            )
          })}
        </ul>
      </section>
      <div className="tile" id="view-list" role="tabpanel" aria-label="List" hidden>
        <div className="toolbar px-5 sm:px-8" data-table="stock">
          <input className="input" type="search" placeholder="Search by name or code" aria-label="Search stock" />
          <select className="select" data-column="2" aria-label="State"><option value="">Any state</option><option>In stock</option><option>Low</option><option>Sold out</option></select>
        </div>
        <div className="relative overflow-x-auto sm:px-3">
          <table className="table" id="stock">
            <thead><tr><th aria-sort="none"><button className="sort">Product</button></th><th>State</th><th className="text-end max-md:hidden" aria-sort="none"><button className="sort">Lasts</button></th><th className="text-end max-md:hidden" aria-sort="none"><button className="sort">On the way</button></th><th className="text-end">In stock</th></tr></thead>
            <tbody>
              {list.map((product) => {
                const [text, color] = stockState(product)
                return (
                  <tr data-stock-row={product.id} data-low={product.low} data-sold={product.sold} data-coming={product.coming} key={product.id}>
                    <td className="py-2.5" data-sort={product.name}><div className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center max-sm:hidden"><Good id={product.id} tall={38} /></span><div><Link className="font-medium hover:underline" href={`/products/${product.id}`}>{product.name}</Link><p className="text-sm text-muted">{product.sku}</p></div></div></td>
                    <td><Badge color={color}>{text}</Badge></td>
                    <td className="text-end tabular-nums max-md:hidden" data-sort={Math.round((product.stock / product.sold) * 280)} data-lasts>{lasts(product)}</td>
                    <td className="text-end tabular-nums max-md:hidden">{number(product.coming)}</td>
                    <td>
                      <Count product={product} />
                    </td>
                  </tr>
                )
              })}
              <tr data-empty hidden><td className="py-14 text-center text-muted" colSpan={5}>Nothing matches.</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <Dialog id="reorder" size="md" title="Order more" text="Amounts cover about a month. Change them if you like.">
        <form className="mt-5 grid gap-4" data-done="Order sent to your suppliers">
          <ul className="grid gap-3">
            {low.map((product) => (
              <li className="flex items-center gap-3" key={product.id}>
                <Photo product={product} />
                <div className="flex-1"><p className="font-medium">{product.name}</p><p className="text-sm text-muted">{product.stock} left{product.coming ? `, ${product.coming} on the way` : ''}</p></div>
                <input className="input sm w-20" type="number" min="0" name={product.id} defaultValue={Math.max(0, Math.ceil((product.sold - product.stock - product.coming) / 10) * 10)} aria-label={`How many ${product.name}`} />
              </li>
            ))}
          </ul>
          <div className="modal-actions"><button className="btn" type="button" command="close" commandfor="reorder">Cancel</button><button className="btn primary">Send order</button></div>
        </form>
      </Dialog>
    </>
  )
}
