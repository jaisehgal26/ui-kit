import Link from 'next/link'
import { Curtain, Wrap } from '@/components/parts'
import { Chart } from '@/ui-kit/react'

export const metadata = { title: 'The numbers' }

const dials = [['missed', 'Shifts that fall out each month', 2, 60, 12, 1, ''], ['minutes', 'Minutes to find someone', 10, 120, 45, 5, ' min'], ['wage', 'What an hour of your time costs', 15, 80, 28, 1, '']]
const start = Object.fromEntries(dials.map(([name, , , , value]) => [name, value]))
const hours = (start.missed * start.minutes) / 60
const less = (start.missed * 2) / 60
const compare = [
  ['Who calls around', 'You', 'Nobody'], ['Who is asked', 'Whoever picks up', 'Whoever is next in line'], ['Rest and overtime', 'You hope so', 'Checked before each text'],
  ['Until it is covered', '45 minutes', '6 minutes, half the time'], ['Hours for payroll', 'A note on the fridge', 'Already in the file'],
]

export default function Numbers() {
  return (
    <>
      <Wrap className="grid gap-x-20 gap-y-14 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div>
          <h1 className="text-5xl sm:text-7xl">You spend <span className="tabular-nums" data-out="hours">{hours}</span> hours a month looking for people.</h1>
          <p className="mt-7 max-w-[50ch] text-lg text-muted sm:text-xl">That is <strong className="font-semibold text-ink" data-out="cost">${(hours * start.wage * 12).toLocaleString('en-US')}</strong> a year in phone calls. Understudy does it by text and gives you back <strong className="font-semibold text-ink"><span data-out="saved">{Math.round((hours - less) * 12)}</span> hours</strong> of it.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link className="btn primary lg" href="/start">Start free</Link><Link className="btn lg" href="/pricing">See the price</Link></div>
        </div>
        <form className="paper grid content-start gap-8 p-6 sm:p-9" data-mode="light" data-reckon>
          <p className="font-display text-2xl font-semibold tracking-tight">Your place</p>
          {dials.map(([name, text, min, max, value, step, unit]) => (
            <label className="grid gap-3" key={name}>
              <span className="flex items-baseline justify-between gap-4"><span>{text}</span><span className="font-display text-2xl font-semibold whitespace-nowrap tabular-nums"><span data-out={name}>{name === 'wage' ? `$${value}` : value}</span>{unit}</span></span>
              <input className="range primary" type="range" {...{ name, min, max, step }} defaultValue={value} />
            </label>
          ))}
        </form>
      </Wrap>

      <section className="border-t border-line">
        <Wrap className="grid gap-x-20 gap-y-10 py-20 sm:py-28 lg:grid-cols-2">
          <div><h2 className="text-4xl sm:text-5xl">Your month, both ways</h2><p className="mt-5 max-w-[44ch] text-lg text-muted">With Understudy we count two minutes for each shift: one to read what happened, one to be glad.</p></div>
          <div className="self-center" data-chart-cost><Chart type="rows" label={`By hand ${hours} hours a month, with Understudy ${less}`} legend={false} unit="h" rows={[{ name: 'By phone, one call at a time', value: hours, color: 'muted' }, { name: 'With Understudy', value: less, color: 1 }]} /></div>
        </Wrap>
      </section>

      <section className="border-t border-line">
        <Wrap className="py-20 sm:py-28">
          <h2 className="mb-10 text-4xl sm:text-5xl">What else changes</h2>
          <div className="-mx-5 overflow-x-auto px-5">
            <table className="table lg min-w-[38rem]">
              <thead><tr><th className="relative"><span className="sr-only">What changes</span></th><th>By phone</th><th>With Understudy</th></tr></thead>
              <tbody>{compare.map(([what, before, after]) => <tr key={what}><td className="text-muted">{what}</td><td>{before}</td><td className="font-medium">{after}</td></tr>)}</tbody>
            </table>
          </div>
        </Wrap>
      </section>
      <Curtain title="$39 a month. The first 30 days are free." />
    </>
  )
}
