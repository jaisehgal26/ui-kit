import { Chart } from '@/components/chart'
import { balance, bills, groups, monthChart, plan, saving, spending } from '@/data/money'
import { dollars } from '@/lib/tools'

export const metadata = { title: 'Money, this month' }

export default function Month() {
  const { owed, left, daily, days } = plan(balance, bills)
  return (
    <div data-month>
      <h1 className="display text-2xl font-normal sm:text-3xl">You can spend <span className="mt-9 mb-5 block text-[clamp(6rem,26vw,11rem)] leading-[0.82] font-medium tracking-tighter text-primary-text tabular-nums" data-daily>{dollars(daily)}</span> a day until Friday, March 26</h1>
      <p className="mt-4 text-sm text-danger-text" role="status" data-month-warning />

      <form className="mt-10 grid gap-3 sm:grid-cols-[7rem_1fr_10rem_auto] sm:items-end" data-spend>
        <label className="field">Dollars<input className="input lg" name="amount" type="number" min="1" step="1" inputMode="numeric" required /></label>
        <label className="field">Spent on<input className="input lg" name="name" required autoComplete="off" /></label>
        <label className="field">Group<select className="select lg" name="group" defaultValue="Food">{groups.map((group) => <option key={group.name}>{group.name}</option>)}</select></label>
        <button className="btn primary lg" type="submit">Add</button>
      </form>

      <section className="mt-16">
        <h2 className="display text-2xl font-medium">How that adds up</h2>
        <dl className="display mt-4 grid grid-cols-[1fr_auto] text-lg *:border-t *:border-line *:py-2.5">
          <dt>In the account</dt><dd className="text-end tabular-nums" data-balance>{dollars(balance)}</dd>
          <dt>Bills still to come</dt><dd className="text-end tabular-nums" data-owed>{dollars(-owed)}</dd>
          <dt>Set aside for goals</dt><dd className="text-end tabular-nums">{dollars(-saving)}</dd>
          <dt className="font-semibold">Left for {days} days</dt><dd className="text-end font-semibold tabular-nums" data-left-over>{dollars(left)}</dd>
        </dl>
      </section>

      <section className="mt-16">
        <h2 className="display text-2xl font-medium">The month so far, and the way to payday</h2>
        <p className="mt-1 mb-5 text-sm text-muted">The dashed line is your account if you keep to the daily amount.</p>
        <div data-month-chart><Chart type="line" {...monthChart(balance, bills, spending)} /></div>
      </section>

      <section className="mt-16">
        <h2 className="display text-2xl font-medium">Bills to come</h2>
        <ul className="list plain mt-2">
          {bills.map((bill) => (
            <li key={bill.name}><label className="flex flex-1 cursor-pointer items-center gap-4 text-base"><input className="checkbox" type="checkbox" data-bill={bill.name} /><span className="flex-1">{bill.name}<span className="block text-sm text-muted">March {bill.day}</span></span><span className="tabular-nums">{dollars(bill.amount)}</span></label></li>
          ))}
        </ul>
        <p className="mt-2 text-sm text-muted">Tick a bill when it has left the account.</p>
      </section>
    </div>
  )
}
