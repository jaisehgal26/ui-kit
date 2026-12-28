import { templates } from '@jaisehgal26/ui-kit/docs'
import Article from '@/components/article'
import Link from '@/components/link'
import projects from '@/generated/templates.json'
import { cx, meta } from '@/lib/react'
import { templateLinks } from '@/lib/links'

/* Every project gets a jewel color of its own. */
const looks = { admin: 'wine', charts: 'royal', startup: 'amethyst', accounts: 'peacock', dashboards: 'emerald', blog: 'onyx', docs: 'royal', store: 'wine' }
const wide = ['admin', 'store']

export const metadata = meta('Templates', `${projects.length} full projects to download, and ${templates.length} single pages to copy.`)

export default function Page() {
  return (
    <Article path="/templates/" title="Templates" description={`${projects.length} full projects to download, and ${templates.length} single pages to copy.`} links={templateLinks} label="Templates">
      <h2 className="mt-16 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Full projects</h2>
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.id} data-theme={looks[p.id] ?? 'wine'} className={cx('poster cut card primary relative isolate gap-6 overflow-hidden rounded-[2rem] p-6 pb-0 sm:p-8 sm:pb-0', wide.includes(p.id) && 'md:col-span-2')}>
            <div className={cx(wide.includes(p.id) && 'grid gap-x-10 gap-y-3 md:grid-cols-2 md:items-end')}>
              <h3 className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl"><Link href={`/templates/${p.id}/`} className="after:absolute after:inset-0 after:z-1 after:rounded-[2rem]">{p.name}</Link></h3>
              <div className={cx(!wide.includes(p.id) && 'mt-3')}><p>{p.summary}</p><p className="mt-3 font-medium">{p.count} pages, in Next.js or HTML</p></div>
            </div>
            <div className="poster-shot @container relative mt-auto aspect-[16/10] overflow-hidden rounded-t-[1rem] bg-page"><iframe className="pointer-events-none absolute top-0 left-0 h-[900px] w-[1440px] origin-top-left scale-[calc(100cqw/1440px)]" src={p.groups[0].pages[0].url} title={`${p.name} preview`} tabIndex="-1" loading="lazy" data-frame-theme={looks[p.id] ?? 'wine'}></iframe></div>
          </article>
        ))}
      </div>
      <h2 className="mt-20 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Single pages</h2>
      <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2">
        {templates.map((t) => (
          <article key={t.id} className="showcase">
            <div className="p-0 pt-6 ps-6"><div className="@container relative aspect-[16/10] w-full overflow-hidden rounded-tl-[1rem] bg-page shadow-[0_0_0_1px_var(--ui-edge)]"><iframe className="pointer-events-none absolute top-0 left-0 h-[800px] w-[1280px] origin-top-left scale-[calc(100cqw/1280px)]" src={`/preview/${t.id}/`} title={`${t.name} preview`} tabIndex="-1" loading="lazy"></iframe></div></div>
            <h3><Link href={`/templates/${t.id}/`}>{t.name}</Link></h3>
            <p>{t.summary}</p>
          </article>
        ))}
      </div>
    </Article>
  )
}
