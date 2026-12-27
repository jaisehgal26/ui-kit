import Link from 'next/link'
import { groupsIn } from '@/lib/pages'
import { highlight } from '@/lib/highlight'

export const metadata = { title: 'Reference', description: 'Every word Heddle knows, on one page.' }

export default function Reference() {
  return (
    <div className="max-w-[56rem]">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Reference</h1>
      <p className="mt-3 text-xl text-muted">Every word Heddle knows, on one page.</p>
      {groupsIn('reference').map(([group, pages]) => (
        <section className="mt-11" key={group}>
          <h2 className="mb-2 text-2xl font-bold tracking-tight">{group}</h2>
          <ul>{pages.map((page) => <li key={page.slug}><Link className="refrow" href={page.href}><b>{page.title}</b><span>{page.summary}</span><code dangerouslySetInnerHTML={{ __html: highlight(page.example, page.slug === 'javascript' ? 'js' : page.slug === 'command' ? 'sh' : 'heddle') }} /></Link></li>)}</ul>
        </section>
      ))}
    </div>
  )
}
