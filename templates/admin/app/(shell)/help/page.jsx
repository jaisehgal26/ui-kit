import { Icon } from '@/components/icons'
import { PageHead, Section } from '@/components/parts'

export const metadata = { title: 'Help' }

const questions = [
  ['How do I change an order after it was placed?', 'Open the order and use the three dots at the top. You can refund it, or order the same things again. Once the courier has it, only a return can change it.'],
  ['What happens to orders after the cut-off?', 'They wait for the next day. The time is in Settings, under Packing.'],
  ['Can a packer see what we earn?', 'No. Reports are for owners, managers and bookkeepers. You can change this on the Roles page.'],
  ['How do I count stock?', 'Open Stock and type the new number. The state changes as you type, and the number is saved when you leave the field.'],
  ['How do I add another shop?', 'Shops are in Settings. The Street plan has room for five.'],
  ['Can I get my data out?', 'Yes. Every long table has a Download button, and the file opens in Excel, Numbers and Google Sheets.'],
]
const keys = [['Search everything', 'Ctrl K'], ['Close a window', 'Esc'], ['Move through a chart', '← →'], ['Next field', 'Tab']]

export default function Help() {
  return (
    <>
      <PageHead title="Help" text="Answers to what people ask most." />
      <div className="grid grid-cols-1 gap-3 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <Section>
          <input className="input mb-4" type="search" placeholder="What do you want to know?" aria-label="Search questions" data-search="questions" />
          <div className="accordion" id="questions">{questions.map(([question, answer]) => <details name="help" key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
          <div className="empty" id="questions-none" hidden><Icon name="help" /><h2 className="empty-title">No answer to that yet</h2><p>Ask us with the form, and a person will reply.</p></div>
        </Section>
        <div className="grid content-start gap-3">
          <Section title="Ask a person" text="We reply within a few hours.">
            <form className="grid gap-4" data-done="Sent. We will reply by email.">
              <label className="field">Subject<select className="select" name="subject"><option>Orders</option><option>Products and stock</option><option>Billing</option><option>Something else</option></select></label>
              <label className="validate">Question<textarea className="textarea" name="question" rows={4} required /><small>Write your question first</small></label>
              <button className="btn primary justify-self-start">Send</button>
            </form>
          </Section>
          <Section title="Keys">
            <dl className="grid gap-3 text-sm">{keys.map(([name, key]) => <div className="flex items-center justify-between" key={name}><dt>{name}</dt><dd className="flex gap-1">{key.split(' ').map((k) => <kbd className="kbd sm" key={k}>{k}</kbd>)}</dd></div>)}</dl>
          </Section>
        </div>
      </div>
    </>
  )
}
