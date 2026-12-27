import Link from 'next/link'
import { Curtain, PageHead, Wrap } from '@/components/parts'
import { Poster } from '@/components/poster'
import { customers } from '@/data/customers'

export const metadata = { title: 'Customers' }

export default function Customers() {
  return (
    <>
      <PageHead title="Now playing in 1,840 places" text="Six of them told us what their evenings were like before, and what changed.">
        <form className="chips" data-filter="stories" aria-label="Show">
          {customers.map(({ kind }) => <label key={kind}><input type="radio" name="kind" value={kind} />{kind}</label>)}
          <button type="reset" aria-label="Show all">×</button>
        </form>
        <span className="text-sm text-muted" role="status" data-left="stories" data-one="story" data-many="stories">6 stories</span>
      </PageHead>
      <Wrap className="pb-28">
        <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" id="stories">
          {customers.map((c) => (
            <li className="group relative" data-kind={c.kind} key={c.id}>
              <div className="overflow-hidden rounded-md"><Poster kind={c.poster} className="transition-transform duration-500 group-hover:scale-[1.03]" /></div>
              <h2 className="mt-5 text-2xl leading-tight"><Link className="after:absolute after:inset-0" href={`/customers/${c.id}`}>{c.line}</Link></h2>
              <p className="mt-2 text-muted">{c.name}, {c.city}</p>
            </li>
          ))}
        </ul>
      </Wrap>
      <Curtain title="Your name could be up here." />
    </>
  )
}
