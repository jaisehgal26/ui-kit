import { Icon } from '@/components/icons'
import { Badge, Dialog, More, PageHead, Photo } from '@/components/parts'
import { categories, products } from '@/data/products'
import { plural } from '@/lib/format'

export const metadata = { title: 'Categories' }

export default function Categories() {
  return (
    <>
      <PageHead title="Categories" text="Shown in this order in your online shop.">
        <button className="btn primary" command="show-modal" commandfor="new-category"><Icon name="plus" />New category</button>
      </PageHead>
      <ol className="divide-y divide-line border-y border-line">
        {categories.map((category) => {
          const list = products.filter((p) => p.category === category.name)
          return (
            <li className="flex flex-wrap items-center gap-x-5 gap-y-3 px-5 py-4 sm:px-8" key={category.name}>
              <div className="grid">
                <button className="btn icon ghost xs" data-shift="up" aria-label={`Move ${category.name} up`}><Icon name="up" /></button>
                <button className="btn icon ghost xs" data-shift="down" aria-label={`Move ${category.name} down`}><Icon name="down" /></button>
              </div>
              <div className="min-w-40 flex-1">
                <h2 className="font-medium">{category.name}</h2>
                <p className="text-sm text-muted">{category.text}</p>
              </div>
              <div className="flex -space-x-3 max-sm:hidden">{list.slice(0, 4).map((product) => <Photo product={product} className="size-12 ring-2 ring-surface" key={product.id} />)}</div>
              <p className="w-24 text-sm text-muted">{list.length ? plural(list.length, 'product') : 'Empty'}</p>
              <Badge color={category.live ? 'success' : 'neutral'}>{category.live ? 'Shown' : 'Hidden'}</Badge>
              <More id={`category-${category.name.toLowerCase()}`} label={`More for ${category.name}`}>
                <li><button command="show-modal" commandfor="new-category">Rename</button></li>
                <li><button className="danger" data-remove="ol > li" data-said={`${category.name} deleted. Its products stay.`}>Delete</button></li>
              </More>
            </li>
          )
        })}
      </ol>
      <Dialog id="new-category" title="Category">
        <form className="mt-5 grid gap-5" data-done="Category saved">
          <label className="validate">Name<input className="input" name="name" required /><small>Give it a name</small></label>
          <label className="field">Description<textarea className="textarea" name="text" rows={2} /></label>
          <label className="flex items-center justify-between gap-4 text-sm">Show in the online shop<input className="toggle" type="checkbox" role="switch" name="live" defaultChecked /></label>
          <div className="modal-actions"><button className="btn" type="button" command="close" commandfor="new-category">Cancel</button><button className="btn primary">Save category</button></div>
        </form>
      </Dialog>
    </>
  )
}
