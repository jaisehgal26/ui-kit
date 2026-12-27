import Link from 'next/link'
import { Curtain, PageHead, Wrap } from '@/components/parts'
import { story } from '@/data/company'

export const metadata = { title: 'About' }

const beliefs = [['No is a fine answer', 'People who may say no without a reason say yes more often. That is why we ask one person at a time, and never twice.'], ['The phone should not ring', 'Every call at 4:52 pm is one that someone did not want to make and another did not want to get.'], ['We go and look', 'Each of us works one evening a month at a customer’s place. It is the best meeting we have.']]

export default function About() {
  return (
    <>
      <PageHead title="It began with three sick bartenders" text="Understudy is a small company from Lisbon. We make one thing, and we use it ourselves when someone in support has a cold." />
      <Wrap className="pb-24">
        <ol className="border-b border-line">
          {story.map(([year, text]) => <li className="grid gap-x-12 gap-y-3 border-t border-line py-8 sm:grid-cols-[12rem_minmax(0,1fr)] sm:py-10" key={year}><span className="font-display text-5xl leading-none font-medium tracking-tighter">{year}</span><p className="max-w-[54ch] text-xl">{text}</p></li>)}
        </ol>
      </Wrap>
      <section className="stage" data-mode="dark">
        <Wrap className="py-20 sm:py-28">
          <h2 className="mb-14 max-w-[16ch] text-4xl sm:text-6xl">Three things we hold on to</h2>
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-3">{beliefs.map(([title, text]) => <div key={title}><h3 className="font-display text-2xl font-medium tracking-tight">{title}</h3><p className="mt-3 text-muted">{text}</p></div>)}</div>
        </Wrap>
      </section>
      <Wrap className="grid gap-10 py-20 sm:py-28 lg:grid-cols-2">
        <div><h2 className="text-4xl">Sixteen people</h2><p className="mt-4 max-w-[44ch] text-lg text-muted">In Lisbon, Copenhagen and a few spare bedrooms. Everyone is on one page, in order of appearance.</p><Link className="btn lg mt-6" href="/team">Meet the team</Link></div>
        <div><h2 className="text-4xl">Six open parts</h2><p className="mt-4 max-w-[44ch] text-lg text-muted">If you have ever covered a shift for a friend, you know most of the job already.</p><Link className="btn lg mt-6" href="/jobs">See the jobs</Link></div>
      </Wrap>
      <Curtain title="Come and see an evening." />
    </>
  )
}
