import Link from 'next/link'
import { Icon } from './icons'
import { site } from '@/data/site'
import { contentOf, markdownOf, pagesIn } from '@/lib/pages'

/* One page of Markdown, with its contents list and the way on. */
export function Doc({ page }) {
  const { html, headings } = contentOf(page)
  const list = page.section === 'v2' ? pagesIn('v2') : [...pagesIn('guides'), ...pagesIn('reference')]
  const at = list.findIndex((one) => one.href === page.href)
  const [before, after] = [list[at - 1], list[at + 1]]
  return (
    <div className="docpage" data-major={page.section === 'v2' ? '2' : '3'}>
      <article className="min-w-0">
        {page.section === 'v2' && <div className="aside warning mb-8" role="note"><strong>You are reading version 2</strong><p>It gets fixes until December 31, 2027. <Link href={page.now}>Go to this page in version 3</Link></p></div>}
        <header className="mb-9">
          <h1 className="text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl">{page.title}</h1>
          <p className="mt-3 max-w-[52ch] text-xl leading-snug text-muted">{page.summary}</p>
        </header>
        {headings.length > 1 && <details className="smallcontents"><summary>On this page</summary><ul>{headings.map((one) => <li key={one.id}><a href={`#${one.id}`}>{one.title}</a></li>)}</ul></details>}
        <div className="prose" data-body dangerouslySetInnerHTML={{ __html: html }} />
        <form className="useful" data-useful>
          <fieldset className="flex flex-wrap items-center gap-2"><legend className="float-start me-3 font-medium">Did this page help?</legend><button className="btn sm" type="button" data-answer="yes">Yes</button><button className="btn sm" type="button" data-answer="no">No</button></fieldset>
          <div className="grid gap-3" hidden data-more><label className="field">What was missing?<textarea className="textarea" name="text" rows="3" required /></label><button className="btn primary justify-self-start" type="submit">Send</button></div>
          <p role="status" data-thanks />
        </form>
        <nav className="nextpages" aria-label="Next pages">
          {before && <Link href={before.href} rel="prev"><span>Before this</span>{before.title}</Link>}
          {after && <Link className="ms-auto text-end" href={after.href} rel="next"><span>Read next</span>{after.title}</Link>}
        </nav>
      </article>
      <aside className="pagetools">
        {headings.length > 1 && <nav aria-label="On this page" data-contents>{headings.map((one) => <a href={`#${one.id}`} key={one.id}>{one.title}</a>)}</nav>}
        <button className="btn ghost sm" type="button" data-copy-page><Icon name="copy" />Copy as Markdown</button>
        {site.repo && <a className="btn ghost sm" href={`${site.repo}/${page.section}/${page.slug}.md`}>Edit this page</a>}
        <template data-markdown dangerouslySetInnerHTML={{ __html: markdownOf(page).replaceAll('&', '&amp;').replaceAll('<', '&lt;') }} />
      </aside>
    </div>
  )
}
