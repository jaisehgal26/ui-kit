import { goals, spare } from '@/data/money'
import { arrival } from '@/lib/money-dates'
import { dollars } from '@/lib/tools'

export const metadata = { title: 'Money, goals' }

export default function Goals() {
  const planned = goals.reduce((sum, goal) => sum + goal.month, 0)
  return (
    <div data-goals data-spare={spare}>
      <h1 className="display text-4xl font-medium tracking-tight sm:text-5xl">You have {dollars(spare)} a month to share out</h1>
      <p className="mt-3 text-lg text-muted" role="status" data-goals-left>{dollars(spare - planned)} of it has no goal yet.</p>
      <div className="mt-14 grid gap-16">
        {goals.map((goal) => (
          <section className="grid items-center gap-x-10 gap-y-6 sm:grid-cols-[8.5rem_1fr]" data-goal data-have={goal.have} data-want={goal.want} key={goal.id}>
            <div className="moneyjar" style={{ '--have': goal.have, '--want': goal.want }} aria-hidden="true"><div><i /></div></div>
            <div>
              <h2 className="display text-3xl font-medium">{goal.name}</h2>
              <p className="mt-1 text-muted"><span data-goal-have>{dollars(goal.have)}</span> of {dollars(goal.want)}</p>
              <label className="mt-6 grid gap-3"><span className="flex justify-between"><span>A month</span><b className="font-medium tabular-nums" data-goal-month>{dollars(goal.month)}</b></span><input className="range" type="range" min="0" max={spare} step="5" defaultValue={goal.month} data-goal-range /></label>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><p data-goal-date>{arrival(goal.have, goal.want, goal.month)}</p><button className="btn sm" type="button" data-goal-add>Put in $20 now</button></div>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
