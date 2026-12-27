import { Chart } from '@/components/chart'
import { Icon } from '@/components/icons'
import { patient } from '@/data/clinic'

export const metadata = { title: 'Clinic, patient record' }

export default function Patient() {
  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div><h1 className="display text-3xl font-semibold tracking-tight sm:text-4xl">{patient.name}</h1><p className="mt-2 text-muted">{patient.age}, born {patient.born}. {patient.doctor}. <a className="link" href={`tel:${patient.phone.replaceAll(' ', '')}`}>{patient.phone}</a></p></div>
        <p className="alert soft danger"><Icon name="warn" /><span>Allergic to {patient.allergy}</span></p>
      </header>
      <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="grid min-w-0 content-start gap-12">
          <section>
            <h2 className="text-lg font-semibold">Blood pressure is close to the goal of 130</h2>
            <p className="mt-1 mb-5 text-sm text-muted">Eight checks in the last year, in mmHg</p>
            <Chart type="line" label="Blood pressure over a year. The upper value fell from 158 to 134." labels={patient.months} series={[{ name: 'Upper', values: patient.upper }, { name: 'Lower', values: patient.lower }]} from={60} target={{ value: 130, text: 'Goal, 130' }} dots height="16rem" />
          </section>
          <section>
            <h2 className="text-lg font-semibold">Notes</h2>
            <form className="mt-4 grid gap-3" data-note>
              <label className="sr-only" htmlFor="note">New note</label>
              <textarea className="input" id="note" name="note" rows="3" required placeholder="What happened today?" />
              <button className="btn primary justify-self-start" type="submit">Add note</button>
            </form>
            <ol className="timeline mt-8" data-notes>
              {patient.history.map(([when, who, text]) => <li key={when}><time>{when}, {who}</time><div className="max-w-[65ch] text-base">{text}</div></li>)}
            </ol>
          </section>
        </div>
        <aside className="grid content-start gap-10">
          <section>
            <h2 className="text-lg font-semibold">Medicines</h2>
            <ul className="list mt-3">
              {patient.medicines.map(([name, dose, left]) => <li key={name}><span className="flex-1"><b className="block font-medium">{name}</b><span className="text-muted">{dose}</span><span className={`block ${parseInt(left) < 7 ? 'text-danger-text' : 'text-muted'}`}>{left}</span></span><button className="btn sm" type="button" data-renew>Renew</button></li>)}
            </ul>
          </section>
          <section><h2 className="text-lg font-semibold">Long-term conditions</h2><ul className="mt-3 grid gap-2">{patient.conditions.map((text) => <li key={text}>{text}</li>)}</ul></section>
        </aside>
      </div>
    </>
  )
}
