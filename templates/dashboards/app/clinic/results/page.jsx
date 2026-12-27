import { Chart } from '@/components/chart'
import { outside, results } from '@/data/clinic'

export const metadata = { title: 'Clinic, results' }
const place = (value, n) => `${((n - value.from) / (value.to - value.from)) * 100}%`

export default function Results() {
  return (
    <>
      <h1 className="display text-3xl font-semibold tracking-tight sm:text-4xl"><span data-results-count>{results.length}</span> results to read</h1>
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[21rem_minmax(0,1fr)]" data-results>
        <div className="grid gap-2" role="tablist" aria-label="Results" aria-orientation="vertical">
          {results.map((result, i) => {
            const odd = result.values.filter(outside).length
            return (
              <button className="group flex items-center gap-3 rounded-box p-4 text-start hover:bg-hover aria-selected:bg-surface aria-selected:shadow-[0_0_0_1px_var(--ui-edge)] focus-visible:outline-2 focus-visible:outline-primary-text" type="button" role="tab" id={`tab-${result.id}`} aria-selected={i === 0} aria-controls={result.id} tabIndex={i ? -1 : 0} key={result.id}>
                <span className="min-w-0 flex-1"><b className="block font-medium">{result.name}</b><span className="block text-sm text-muted">{result.test}, {result.by}</span></span>
                <span className={`badge ${odd ? 'danger' : 'success'}`} data-result-badge>{odd ? `${odd} outside` : 'Normal'}</span>
              </button>
            )
          })}
        </div>
        <div>
          {results.map((result, i) => (
            <section className="card gap-0 p-6 sm:p-8" role="tabpanel" id={result.id} aria-labelledby={`tab-${result.id}`} hidden={i > 0} key={result.id}>
              <header className="flex flex-wrap items-start justify-between gap-4">
                <div><h2 className="text-2xl font-semibold tracking-tight">{result.name}, {result.age}</h2><p className="mt-1 text-muted">{result.test}. Arrived {result.came}.</p></div>
              </header>
              <p className="mt-4 max-w-[60ch]">{result.note}</p>
              <ul className="mt-6 border-t border-line">
                {result.values.map((value) => {
                  const state = outside(value)
                  return (
                    <li className="grid items-center gap-x-8 gap-y-4 border-b border-line py-6 sm:grid-cols-[10rem_minmax(0,1fr)_7rem]" key={value.name}>
                      <div><h3 className="text-sm text-muted">{value.name}</h3><p className="text-2xl font-semibold tabular-nums">{value.now} <span className="text-sm font-normal text-muted">{value.unit}</span></p>{state && <p className="text-sm font-medium text-danger-text">{state}</p>}</div>
                      <div>
                        <div className="labrange" style={{ '--low': place(value, value.low), '--high': place(value, value.high), '--at': place(value, value.now) }} aria-hidden="true"><i /><b /></div>
                        <p className="mt-2 text-sm text-muted">Normal is {value.low} to {value.high}</p>
                      </div>
                      <div><Chart type="spark" label={`${value.name}, last five tests: ${value.before.join(', ')}`} values={value.before} color={state ? 2 : 1} /><p className="mt-1 text-xs text-muted">Last five tests</p></div>
                    </li>
                  )
                })}
              </ul>
              <form className="mt-6 grid gap-4" data-signoff>
                <label className="field">Message to the patient<textarea className="input" name="message" rows="2" placeholder="Leave empty to send only the result" /></label>
                <div className="flex flex-wrap gap-2"><button className="btn primary" type="submit" value="Signed off">Sign off</button><button className="btn" type="submit" value="New test ordered">Order a new test</button></div>
              </form>
            </section>
          ))}
          <div className="empty card hidden" data-results-empty><p className="empty-title text-ink!">All results are read</p><p>New ones arrive around four in the afternoon.</p></div>
        </div>
      </div>
    </>
  )
}
