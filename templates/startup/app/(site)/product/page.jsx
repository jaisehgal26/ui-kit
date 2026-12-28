import { Cast, Curtain, PageHead, Scene, Wrap } from '@/components/parts'
import { AskOrder, CallSheet } from '@/components/sheet'
import { message, rules } from '@/data/shifts'
import { Icon } from '@/components/icons'

export const metadata = { title: 'How it works' }

const pay = [['Ines Duarte', 'Grill', '6.0', '$124.00', 'Covered'], ['Priya Nair', 'Kitchen lead', '7.0', '$168.00', ''], ['Ned Farrow', 'Bar', '7.0', '$133.00', 'Covered'], ['Sofia Reyes', 'Floor, late', '5.0', '$92.00', '']]
const works = [['Spreadsheets', 'Bring your rota in, take it out again'], ['Phone calendars', 'Everyone sees their own shifts'], ['Payroll programs', 'One file each week, in the format you need'], ['Any phone that gets texts', 'No app for your team to install']]

export default function Product() {
  return (
    <>
      <PageHead title="A sheet, a list and a text message" text="That is all there is to it. Your team needs no app and no password, only the phone they already have." />
      <section className="stage" data-mode="dark">
        <Wrap className="py-16 sm:py-20">
          <h2 className="mb-3 text-4xl sm:text-5xl">The call sheet</h2>
          <p className="mb-10 max-w-[56ch] text-lg text-muted">Who works tonight, on one page. If someone cannot come, press the button, or let them text SICK themselves.</p>
          <CallSheet />
        </Wrap>
      </section>
      <Scene id="order" title="The order you choose" text="Each job has its own list. Sort it by a rule, or drag people into the order you like. Whoever helped last time moves down, so it stays fair."><AskOrder /></Scene>
      <Scene flip id="rules" title="Your rules, checked first" text="Start with the rules for your country and change what you need. Understudy never sends a text that would break one."><Cast items={rules} className="text-lg" /></Scene>
      <Scene id="texts" title="A text they can read" text="Everyone gets it in the language they chose. It says what, when and how much, and a yes or no is enough.">
        <div>
          <div className="tabs mb-5" role="tablist" aria-label="Language">{message.map(([id, name], i) => <button className="tab" role="tab" aria-selected={!i} aria-controls={`text-${id}`} tabIndex={i ? -1 : 0} key={id}>{name}</button>)}</div>
          {message.map(([id, name, text, yes], i) => (
            <div className="grid min-h-52 content-start gap-3" role="tabpanel" id={`text-${id}`} aria-label={name} lang={id} hidden={i > 0} key={id}><div className="chat"><p>{text}</p></div><div className="chat mine primary"><p>{yes}</p></div></div>
          ))}
        </div>
      </Scene>
      <Scene flip id="pay" title="Hours that are already right" text="Covered shifts land in the payroll file with the right person, the right rate and any extra pay. You check it once a week.">
        <div className="paper overflow-x-auto py-2" data-mode="light">
          <table className="table min-w-[30rem]">
            <thead><tr><th>Friday</th><th>Job</th><th className="text-end">Hours</th><th className="text-end">Pay</th><th className="relative"><span className="sr-only">Note</span></th></tr></thead>
            <tbody>{pay.map(([name, job, hours, sum, note]) => <tr key={name}><td className="font-medium">{name}</td><td>{job}</td><td className="text-end tabular-nums">{hours}</td><td className="text-end tabular-nums">{sum}</td><td>{note && <span className="badge accent sm">{note}</span>}</td></tr>)}</tbody>
          </table>
        </div>
      </Scene>
      <section className="border-t border-line">
        <Wrap className="py-20 sm:py-28">
          <h2 className="mb-8 max-w-[18ch] text-4xl sm:text-5xl">It fits in with what you use</h2>
          <ul>{works.map(([name, text]) => <li className="grid gap-x-10 gap-y-1 border-t border-line py-5 sm:grid-cols-[1fr_1.5fr]" key={name}><span className="flex items-center gap-3 text-lg font-medium"><Icon name="check" className="size-4 text-primary-text" />{name}</span><span className="text-lg text-muted">{text}</span></li>)}</ul>
        </Wrap>
      </section>
      <Curtain title="Ten minutes to set up." text="Bring your rota as a spreadsheet, or type in the first ten names." />
    </>
  )
}
