import Link from 'next/link'
import { PageHead } from '@/components/parts'
import { families } from '@/data/store'
import { examples } from '@/examples'

export const metadata = { title: 'All charts' }

export default function Charts() {
  return (
    <>
      <PageHead title="Forty charts, one look" text="They all use your theme, work with the keyboard and need no chart library. Open one to see when to use it.">
        <Link className="btn" href="/charts/states">When there is no data</Link>
        <Link className="btn primary" href="/make">Make your own</Link>
      </PageHead>
      <div className="grid gap-14">
        {families.map(([id, name, use]) => (
          <section className="grid grid-cols-1 gap-x-12 gap-y-6 border-t border-line pt-8 lg:grid-cols-[15rem_minmax(0,1fr)]" key={id}>
            <div><h2 className="text-xl font-semibold tracking-tight"><Link className="hover:underline hover:underline-offset-4" href={`/charts/${id}`}>{name}</Link></h2><p className="mt-2 text-sm text-muted">{use}</p></div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-8 xl:grid-cols-4">
              {examples[id].map((e) => (
                <li className="group relative min-w-0" key={e.id}>
                  <div className="thumb grid h-40 grid-cols-1 items-center overflow-hidden rounded-card bg-page p-4 transition-shadow group-hover:shadow-[0_0_0_1.5px_var(--ui-primary-text)]" inert aria-hidden="true">{e.chart({ height: '7rem', bare: true })}</div>
                  <Link className="mt-2.5 block text-sm font-medium after:absolute after:inset-0" href={`/charts/${id}#${e.id}`}>{e.name}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
