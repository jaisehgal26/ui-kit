import Link from 'next/link'
import { Icon } from '@/components/icons'
import { Cast, Curtain, PageHead, Wrap } from '@/components/parts'

export const metadata = { title: 'Pricing' }

const plans = [
  ['One place', 'For a restaurant, a café or a practice.', '$39', '$32', 'a month', [['People', 'As many as you like'], ['Texts', '500 a month'], ['Rules and pay file', 'Included']], ['Start free', '/start']],
  ['Several places', 'People can help out in all of them.', '$29', '$24', 'a month for each place', [['People', 'Shared by all places'], ['Texts', '500 a month each'], ['Hours report', 'Included']], ['Start free', '/start']],
  ['Large groups', 'From 20 places, with your own rules.', 'Let’s talk', 'Let’s talk', 'and we answer the same day', [['Set up', 'We come to you'], ['Sign-in', 'With your own accounts'], ['Contract', 'Yours or ours']], ['Write to us', '/contact']],
]
const table = [
  ['Finding cover', [['Texts, one person at a time', 1, 1, 1], ['Ask two people at once', 1, 1, 1], ['Extra pay in the text', 1, 1, 1], ['Ask people from other places', 0, 1, 1]]],
  ['Rules', [['Rest, overtime and age', 1, 1, 1], ['Certificates', 0, 1, 1], ['Rules for each country', 0, 0, 1]]],
  ['After the shift', [['File for payroll', 'Weekly', 'Daily', 'As you like'], ['Hours report', 0, 1, 1], ['How long we keep it', '1 year', '3 years', 'You decide']]],
  ['Help', [['Chat and phone', 'Until midnight', 'Until midnight', 'All night'], ['A person who knows you', 0, 0, 1]]],
]
const questions = [
  ['Do I pay for each person?', 'No. You pay for each place. Add everybody who might help, also the ones who only come at Christmas.'],
  ['What happens after 30 days?', 'We ask if you want to stay. If you do nothing, Understudy stops and nothing is charged. We do not ask for a card at the start.'],
  ['What if I need more than 500 texts?', 'Then each further text costs 3 cents. Most places with 40 people send about 180 a month.'],
  ['Does my team have to install something?', 'No. They get a text and answer it. There is an app for those who want to see the whole sheet.'],
  ['Can I leave?', 'At any time, at the end of the month. You can download your people, shifts and hours as a spreadsheet.'],
]
const Cell = ({ value }) => (typeof value === 'string' ? value : value ? <><Icon name="check" className="mx-auto size-4.5 text-primary-text" /><span className="sr-only">Yes</span></> : <><Icon name="minus" className="mx-auto size-4 text-muted opacity-60" /><span className="sr-only">No</span></>)

export default function Pricing() {
  return (
    <>
      <PageHead title="One price for each place" text="Not for each person, so you never have to think about who is worth adding.">
        <div className="tabs" role="radiogroup" aria-label="Pay" data-pay>
          <label className="tab"><input type="radio" name="pay" value="month" defaultChecked />Each month</label>
          <label className="tab"><input type="radio" name="pay" value="year" />Each year, save 17%</label>
        </div>
      </PageHead>
      <Wrap className="pb-24 sm:pb-32">
        <div className="grid border-line lg:grid-cols-3 lg:divide-x lg:divide-line lg:border-y">
          {plans.map(([name, text, month, year, per, items, [action, href]], i) => (
            <section className="grid grid-rows-[auto_1fr_auto] gap-8 border-line py-10 max-lg:border-t lg:px-9 lg:first:ps-0 lg:last:pe-0" key={name}>
              <div>
                <h2 className="font-sans text-lg font-medium tracking-normal">{name}</h2>
                <p className="text-muted">{text}</p>
                <p className="mt-8 font-display text-6xl leading-none font-medium tracking-tighter whitespace-nowrap tabular-nums"><span data-month={month} data-year={year}>{month}</span></p>
                <p className="mt-3 text-muted">{per}</p>
              </div>
              <Cast items={items} />
              <Link className={`btn lg ${i ? '' : 'primary'}`} href={href}>{action}</Link>
            </section>
          ))}
        </div>

        <h2 className="mt-28 mb-8 text-4xl sm:text-5xl">Side by side</h2>
        <div className="relative -mx-5 overflow-x-auto px-5">
          <table className="table lg min-w-[44rem]">
            <thead><tr><th className="relative w-2/5"><span className="sr-only">What you get</span></th><th className="text-center">One place</th><th className="text-center">Several places</th><th className="text-center">Large groups</th></tr></thead>
            {table.map(([title, rows]) => (
              <tbody key={title}>
                <tr className="hover:!bg-transparent"><th className="!pt-10 !align-bottom font-display text-xl !font-semibold" colSpan={4} scope="rowgroup">{title}</th></tr>
                {rows.map(([what, ...cells]) => <tr key={what}><td>{what}</td>{cells.map((value, i) => <td className="text-center" key={i}><Cell value={value} /></td>)}</tr>)}
              </tbody>
            ))}
          </table>
        </div>

        <div className="mt-28 grid gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <div><h2 className="text-4xl sm:text-5xl">Good questions</h2><p className="mt-4 text-muted">Something else? <Link className="link" href="/contact">Ask us</Link>. Lena or Rui will answer.</p></div>
          <div className="accordion lg">{questions.map(([q, a], i) => <details name="questions" open={!i} key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </Wrap>
      <Curtain title="Try it on a quiet week." text="30 days free, without a card." />
    </>
  )
}
