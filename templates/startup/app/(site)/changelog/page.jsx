import Link from 'next/link'
import { PageHead, Wrap } from '@/components/parts'
import { releases } from '@/data/company'

export const metadata = { title: 'Changelog' }

const color = { New: 'primary', Better: 'info', Fixed: 'warning' }
const day = (date) => new Date(`${date}T00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

export default function Changelog() {
  return (
    <>
      <PageHead title="What is new" text="Something small every few weeks. Mistakes are on this list too."><Link className="btn lg" href="/roadmap">What comes next</Link></PageHead>
      <Wrap className="pb-28">
        {releases.map((r) => (
          <article className="grid gap-x-16 gap-y-4 border-t border-line py-12 lg:grid-cols-[16rem_minmax(0,1fr)]" id={r.date} key={r.date}>
            <p className="flex items-center gap-3 self-start text-muted lg:sticky lg:top-8"><time dateTime={r.date}>{day(r.date)}</time><span className={`badge soft sm ${color[r.tag]}`}>{r.tag}</span></p>
            <div className="prose"><h2 className="!mt-0 !text-3xl">{r.title}</h2><p>{r.text}</p>{r.more.length > 0 && <ul>{r.more.map((text) => <li key={text}>{text}</li>)}</ul>}</div>
          </article>
        ))}
      </Wrap>
    </>
  )
}
