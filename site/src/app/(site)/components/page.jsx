import { components } from '@jaisehgal26/ui-kit/docs'
import Article from '@/components/article'
import Finder from '@/components/finder'
import Link from '@/components/link'
import { cx, meta } from '@/lib/react'
import { componentLinks } from '@/lib/links'

// Shrunk so the whole thing fits its tile.
const large = ['calendar', 'kanban', 'toolbar', 'fieldset', 'wizard', 'hero', 'mockup', 'swatches', 'countdown', 'gallery', 'tilt', 'timeline', 'compare', 'list', 'empty', 'footer', 'split', 'carousel', 'dropzone', 'navbar', 'panels', 'wheels']
const small = (c) => {
  if (['modal', 'drawer', 'dropdown'].includes(c.id)) return `<span class="btn">${c.name}</span>`
  const color = c.uses.includes('color') && !['input', 'select', 'tabs', 'table', 'rating', 'tags', 'stat', 'countdown', 'chat', 'rotator'].includes(c.id) ? ' primary' : ''
  return c.template.replace('{class}', c.base + color + (c.id === 'pagination' ? ' xs' : '')).replace('w-56', 'w-48').replace(/ (id|name)="[^"]*"/g, '')
}
const groups = [...new Set(components.map((c) => c.group))]

export const metadata = meta(`${components.length} components`, 'Open one to change its color, style and size, and copy the code.')

export default function Page() {
  return (
    <Article path="/components/" title={`${components.length} components`} description="Open one to change its color, style and size, and copy the code." links={componentLinks} label="Components" aside={<Finder label="Find a component" />}>
      {groups.map((group) => (
        <section key={group} className="mt-16" data-find-group="">
          <h2 className="text-3xl font-semibold tracking-[-0.03em]">{group}</h2>
          <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
            {components.filter((c) => c.group === group).map((c) => (
              <article key={c.id} className="showcase" data-find={`${c.name} ${c.id} ${c.summary}`.toLowerCase()}>
                <div className="h-40 sm:h-52 **:[scrollbar-width:none]" inert aria-hidden="true"><div className={cx('max-w-full', { 'w-full': ['stack', 'wide'].includes(c.layout) || c.id === 'swatches', 'zoom-60': large.includes(c.id) })} dangerouslySetInnerHTML={{ __html: small(c) }} /></div>
                <h3><Link href={`/components/${c.id}/`}>{c.name}</Link></h3>
                <p>{c.summary}</p>
              </article>
            ))}
          </div>
        </section>
      ))}
    </Article>
  )
}
