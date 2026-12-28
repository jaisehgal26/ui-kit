import Link from 'next/link'
import { Cloth, openIn } from '@/components/cloth'
import { Footer, Header, Mark, Panels } from '@/components/shared'
import { examples } from '@/data/examples'
import { releases, site } from '@/data/site'
import { codeBlock, editor } from '@/lib/blocks'
import { dateOf, pagesIn } from '@/lib/pages'

const first = 'use twill\nwarp main*12 metal*2 main*4 white*2 main*4 metal*2\nweft main*12 metal*2 main*4 white*2 main*4 metal*2'
const same = 'warp white*4 indigo*4\nweft white*4 indigo*4'

export default function Home() {
  const [start, ...guides] = pagesIn('guides')
  const [latest] = releases
  return (
    <>
      <Header />
      <main id="content">
        {/* The page opens on cloth. The label is sewn on, and what you type in it is what is woven behind it. */}
        <section className="bolt" data-loom data-view="cloth" data-size="15" data-id="bolt" data-go="/reference/errors">
          <Cloth code={first} id="bolt" size={15} className="bolt-cloth" data-cloth="true" />
          <div className="label">
            <h1>Write cloth</h1>
            <p>Heddle is a small language for weaving. Change a line and watch what is behind this label.</p>
            <div dangerouslySetInnerHTML={{ __html: editor(first, { label: 'The cloth behind this label' }) }} />
            <p className="loom-note" role="status" data-note hidden />
            <div className="flex flex-wrap gap-2"><Link className="btn primary lg" href={start.href}>Weave your first cloth</Link><button className="btn lg" type="button" data-reset hidden>Undo changes</button></div>
          </div>
        </section>

        <div className="mx-auto max-w-[78rem] px-5 sm:px-8">
          <section className="mt-24">
            <h2 className="max-w-[24ch] text-4xl leading-tight font-bold tracking-tight sm:text-5xl">Same yarn, one word different</h2>
            <p className="mt-4 max-w-[54ch] text-lg text-muted">Four white threads, four blue ones, both ways. Only the first line changes.</p>
            <ul className="strip mt-9">{['plain', 'basket', 'twill', 'satin'].map((name) => <li key={name}><Link href={openIn(`use ${name}\n${same}`)}><Cloth code={`use ${name}\n${same}`} id={`one-${name}`} size={9} /><code><span className="t-word">use</span> {name}</code></Link></li>)}</ul>
          </section>

          <section className="mt-24 grid grid-cols-1 gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
            <div><h2 className="text-4xl font-bold tracking-tight">Find your way in</h2><p className="mt-3 max-w-[40ch] text-lg text-muted">Never touched a loom? Start at the top. Weavers can go straight to the <Link className="link" href="/reference">reference</Link>.</p></div>
            <ol className="wayin">{guides.slice(0, 6).map((page) => <li key={page.slug}><Link href={page.href}><b>{page.title}</b><span>{page.summary}</span></Link></li>)}</ol>
          </section>

          <section className="mt-24 grid grid-cols-1 items-center gap-x-16 gap-y-8 lg:grid-cols-2">
            <div><h2 className="text-4xl font-bold tracking-tight">It is text, so it goes anywhere</h2><p className="mt-3 max-w-[46ch] text-lg text-muted">Keep patterns next to your code and see every change in a diff. Draw them on a server, in a browser, or send them to a loom.</p><div className="mt-6 flex flex-wrap gap-2"><Link className="btn" href="/guides/web">Use it on a web page</Link><Link className="btn" href="/guides/export">Send it to a loom</Link></div></div>
            <div dangerouslySetInnerHTML={{ __html: codeBlock("import { weave, clothSvg } from '@example/heddle'\n\nconst cloth = weave(`\n  use twill\n  warp white*4 indigo*4\n  weft white*4 indigo*4\n`)\n\ncloth.float      // 2 threads\nclothSvg(cloth)  // a picture", 'js') }} />
          </section>

          <section className="mt-24">
            <div className="flex flex-wrap items-end justify-between gap-4"><h2 className="text-4xl font-bold tracking-tight">From the sample book</h2><Link className="btn" href="/examples">See all {examples.length}</Link></div>
            <ul className="samples mt-8">{['herringbone', 'logcabin', 'tartan'].map((id) => examples.find((one) => one.id === id)).map((one) => <li key={one.id}><Link href={openIn(one.code)}><Cloth code={one.code} id={`home-${one.id}`} size={8} className="sample" /><b>{one.name}</b></Link></li>)}</ul>
          </section>

          <section className="mt-24 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-7"><Mark className="size-8" /><p className="me-auto text-lg"><b>Heddle {latest.name}</b> <span className="text-muted">came out on {dateOf(latest.date)}. {latest.text}</span></p><Link className="btn" href="/changelog">What changed</Link></section>
        </div>
      </main>
      <Footer />
      <Panels />
    </>
  )
}
