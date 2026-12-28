import Link from './link'
import { PageMenu } from './side'
import Toc from './toc'

/* One page in a section. aside sits next to the title, stage inside the big panel. */
export default function Article({ path, title, description, links, label, toc = [], aside, stage, children }) {
  const at = links.findIndex(([href]) => href === path)
  const [prev, next] = [links[at - 1], links[at + 1]]
  return (
    <>
      <main id="main" className="pt-4 pb-20">
        <PageMenu links={links} label={label} />
        <header className="cut card primary relative isolate gap-8 rounded-[2rem] p-3 sm:p-4">
          <div className="flex flex-wrap items-end justify-between gap-6 px-3 pt-6 pb-3 sm:px-6 sm:pt-10 sm:pb-4">
            <div className="min-w-0">
              <h1 className="text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-6xl">{title}</h1>
              <p className="mt-4 max-w-[56ch] text-lg text-pretty">{description}</p>
            </div>
            {aside}
          </div>
          {stage}
        </header>
        {children}
        {(prev || next) && (
          <nav className="mt-20 grid gap-4 sm:grid-cols-2" aria-label="Previous and next page">
            {prev ? <Link className="onward" href={prev[0]}><span>Previous</span>{prev[1]}</Link> : <span className="max-sm:hidden" />}
            {next && <Link className="onward text-end" href={next[0]}><span>Next</span>{next[1]}</Link>}
          </nav>
        )}
      </main>
      {toc.length > 0 && <Toc items={toc} />}
    </>
  )
}
