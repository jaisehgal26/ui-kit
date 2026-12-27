import { Icon } from '@/components/icons'
import { Badge, Dialog, PageHead, Section } from '@/components/parts'
import { invoices, plans, team } from '@/data/store'
import { money } from '@/lib/format'

export const metadata = { title: 'Billing' }

export default function Billing() {
  const plan = plans.find((p) => p.current)
  const used = [['Orders this month', 418, 2000], ['People', team.length, 10], ['Shops', 4, 5]]
  return (
    <>
      <PageHead title="Billing" />
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Section title={`${plan.name} plan`} text={plan.text} action={<button className="btn sm" command="show-modal" commandfor="change-plan">Change plan</button>}>
          <p className="text-4xl font-semibold tracking-tight">{money(plan.price).replace('.00', '')}<span className="text-base font-normal text-muted"> a month</span></p>
          <p className="mt-2 text-sm text-muted">Renews on April 1</p>
        </Section>
        <Section title="Used so far" className="xl:border-s">
          <ul className="grid gap-5">
            {used.map(([name, now, max]) => (
              <li className="grid gap-2 text-sm" key={name}><p className="flex justify-between"><span>{name}</span><span className="text-muted tabular-nums">{now.toLocaleString('en-US')} of {max.toLocaleString('en-US')}</span></p><progress className={`progress sm ${now / max >= 0.8 ? 'warning' : 'primary'}`} value={now} max={max} aria-label={name} /></li>
            ))}
          </ul>
        </Section>
      </div>
      <Section title="Paid with">
        <div className="flex flex-wrap items-center gap-4">
          <span className="grid h-10 w-14 place-items-center rounded-lg bg-hover"><Icon name="card" className="size-5" /></span>
          <div className="flex-1"><p className="font-medium">Card ending 4242</p><p className="text-sm text-muted">Expires 08/29</p></div>
          <button className="btn sm" data-toast="Connect your payment provider here">Replace card</button>
        </div>
      </Section>
      <Section title="Invoices" action={<button className="btn sm" data-csv="invoices"><Icon name="download" />Download list</button>}>
        <div className="-mx-5 relative overflow-x-auto">
          <table className="table" id="invoices">
            <thead><tr><th>Number</th><th>Date</th><th>Status</th><th className="text-end">Amount</th></tr></thead>
            <tbody>{invoices.map(([number, date, amount, status]) => <tr key={number}><td className="font-medium">{number}</td><td className="text-muted">{date}</td><td><Badge color="success">{status}</Badge></td><td className="text-end tabular-nums">{money(amount)}</td></tr>)}</tbody>
          </table>
        </div>
      </Section>
      <Dialog id="change-plan" size="md" title="Change plan" text="You pay the difference for the rest of this month.">
        <form className="mt-5 grid gap-3" data-done="Plan changed">
          {plans.map((p) => (
            <label className="flex cursor-pointer items-center gap-4 rounded-box p-4 shadow-[0_0_0_1px_var(--ui-line)] has-checked:shadow-[0_0_0_2px_var(--ui-primary-text)]" key={p.name}>
              <input className="radio primary" type="radio" name="plan" value={p.name} defaultChecked={p.current} />
              <span className="flex-1"><span className="block font-medium">{p.name}</span><span className="block text-sm text-muted">{p.text}</span></span>
              <span className="font-medium tabular-nums">${p.price}</span>
            </label>
          ))}
          <div className="modal-actions"><button className="btn" type="button" command="close" commandfor="change-plan">Keep {plan.name}</button><button className="btn primary">Change plan</button></div>
        </form>
      </Dialog>
    </>
  )
}
