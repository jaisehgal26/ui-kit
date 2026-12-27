import Link from 'next/link'
import { Cast, Curtain, Quote, Scene, Wrap } from '@/components/parts'
import { Poster } from '@/components/poster'
import { AskOrder, CallSheet } from '@/components/sheet'
import { customerOf, customers } from '@/data/customers'
import { rules, speed } from '@/data/shifts'
import { site } from '@/data/site'
import { Chart } from '@/ui-kit/react'

export default function Home() {
  const marrow = customerOf('marrow')
  return (
    <>
      <section className="stage" data-mode="dark">
        <Wrap className="pt-10 pb-16 sm:pt-16 sm:pb-20">
          <div className="mb-12 grid items-end gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <h1 className="text-5xl sm:text-7xl xl:text-[5.25rem]">Someone always calls in sick.</h1>
            <div>
              <p className="max-w-[44ch] text-lg text-muted">Understudy texts the people who can step in, one at a time, until the shift is covered. Half the time that takes six minutes.</p>
              <div className="mt-6 flex flex-wrap gap-3"><Link className="btn neutral lg" href="/start">Start free</Link><Link className="btn ghost lg" href="/home/evening">See a whole evening</Link></div>
            </div>
          </div>
          <CallSheet auto />
        </Wrap>
      </section>

      <Wrap className="py-20 sm:py-28">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 className="max-w-[20ch] text-4xl sm:text-5xl">Tonight it is on duty in {site.places} places</h2>
          <Link className="link" href="/customers">All stories</Link>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {customers.map((c) => (
            <li className="group relative" key={c.id}>
              <div className="overflow-hidden rounded-md"><Poster kind={c.poster} className="transition-transform duration-500 group-hover:scale-[1.04]" /></div>
              <Link className="mt-3 block font-medium after:absolute after:inset-0" href={`/customers/${c.id}`}>{c.name}</Link>
              <p className="text-sm text-muted">{c.kind}, {c.city}</p>
            </li>
          ))}
        </ul>
      </Wrap>

      <Scene title="You decide who is asked first" text={<><p>Ask the person with the fewest hours, the lowest cost or the shortest way. Understudy keeps to your order and texts one person at a time.</p><p>That way nobody races to answer, and nobody gets a message about a shift that is already gone.</p></>}><AskOrder /></Scene>

      <Scene flip title="It knows when not to ask" text={<><p>Rest, overtime and age limits are checked before a text goes out. You set them once.</p><p>If only people who break a rule are left, it stops and asks you.</p></>}><Cast items={rules} className="text-lg" /></Scene>

      <Scene title="Half are covered in six minutes" text={<><p>In 2026, places using Understudy lost 431,000 shifts to a cold, a flat tire or a late train. 412,000 of them were covered.</p><p>If nobody can come, you know within the hour, while there is still time to change the plan.</p></>}>
        <Chart type="columns" label="Minutes until a shift was covered. 51 percent took six minutes or less." labels={speed.labels} unit="percent" height="19rem" every={1} numbers series={[{ name: 'Share of shifts', color: 1, values: speed.values }]} />
      </Scene>

      <section className="border-t border-line"><Wrap className="py-24 sm:py-32"><Quote text={marrow.quote} name={marrow.by} role={marrow.role} href="/customers/marrow" /></Wrap></section>
      <Curtain title="Tonight could be covered." text="Free for the first 30 days. It takes about ten minutes to add your people." />
    </>
  )
}
