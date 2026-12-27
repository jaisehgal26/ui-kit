import Link from 'next/link'
import { Cast, PageHead, Wrap } from '@/components/parts'
import { jobs } from '@/data/company'

export const metadata = { title: 'Jobs' }

const offers = [['Vacation', '30 days, and we check that you take them'], ['When you are ill', 'Stay in bed. Someone covers'], ['Parents', '20 weeks, full pay'], ['One evening a month', 'At a customer’s place, paid as work'], ['Pay', 'Written on every job, the same for the same work']]

export default function Jobs() {
  return (
    <>
      <PageHead title="Six parts are open" text="We are sixteen people, and we hire slowly. You talk to three of us, do a paid half day, and hear back within a week.">
        <form className="chips" data-filter="jobs" aria-label="Team">
          {[...new Set(jobs.map((j) => j.team))].map((name) => <label key={name}><input type="radio" name="kind" value={name} />{name}</label>)}
          <button type="reset" aria-label="Show all">×</button>
        </form>
        <span className="text-sm text-muted" role="status" data-left="jobs" data-one="job" data-many="jobs">6 jobs</span>
      </PageHead>
      <Wrap className="pb-28">
        <ul className="border-b border-line" id="jobs">
          {jobs.map((j) => (
            <li className="group relative grid items-baseline gap-x-8 gap-y-1 border-t border-line py-6 transition-colors hover:bg-hover sm:grid-cols-[1.4fr_1fr_1fr] sm:px-3" data-kind={j.team} key={j.id}>
              <h2 className="text-2xl"><Link className="after:absolute after:inset-0" href={`/jobs/${j.id}`}>{j.title}</Link></h2>
              <span>{j.where}</span><span className="text-muted sm:text-end">{j.pay}</span>
            </li>
          ))}
        </ul>
        <div className="mt-24 grid gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]"><h2 className="text-4xl sm:text-5xl">What you get</h2><Cast items={offers} className="text-lg" /></div>
      </Wrap>
    </>
  )
}
