import { place, shifts, grill, orders } from '@/data/shifts'
import { Icon } from './icons'
import { initials } from './parts'

/* The call sheet. Press "Can't come" and lib/app.js plays what Understudy does. auto: plays the first one by itself. */
export function CallSheet({ auto }) {
  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]" data-sheet={JSON.stringify({ start: place.start, shifts })} data-auto={auto}>
      <section className="paper sheet px-5 pt-5 pb-2 sm:px-8 sm:pt-7" data-mode="light" aria-label={`Call sheet, ${place.name}`}>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div><p className="font-display text-2xl font-semibold tracking-tight">{place.name}, tonight</p><p className="text-sm text-muted">{place.day}</p></div>
          <p className="text-sm" role="status" data-count>{shifts.length} of {shifts.length} shifts covered</p>
        </div>
        <ol>
          {shifts.map((s) => (
            <li data-shift={s.id} data-state="set" key={s.id}>
              <span className="hours text-sm whitespace-nowrap text-muted tabular-nums">{s.from} to {s.to}</span>
              <span className="job">{s.job}</span>
              <i className="dots" />
              <span data-name>{s.name}</span>
              <button className="btn sm" type="button" data-cancel aria-label={`${s.name} can't come`}>Can’t come</button>
            </li>
          ))}
        </ol>
      </section>
      <section className="flex h-[27rem] flex-col rounded-card bg-raised p-5 text-ink lg:h-auto lg:max-h-[29rem]" aria-label="Texts">
        <div className="mb-4 flex min-h-8 items-center justify-between gap-3"><p className="font-medium">Texts from Understudy</p><button className="btn sm ghost" type="button" data-reset hidden><Icon name="again" />Start again</button></div>
        <div className="thread min-h-0 flex-1" data-thread aria-live="polite" tabIndex={0} aria-label="Conversation"><p className="m-auto max-w-[24ch] text-center text-muted" data-hint>Press “Can’t come” beside a name to see who gets asked.</p></div>
      </section>
    </div>
  )
}

/* Four people, sorted by the rule you pick */
export function AskOrder() {
  const [first] = orders
  return (
    <div className="paper p-5 sm:p-8" data-mode="light" data-order>
      <p className="mb-1 font-medium">If the grill falls out, ask</p>
      <div className="tabs my-4 w-full" role="radiogroup" aria-label="Ask first">
        {orders.map(([key, name]) => <label className="tab flex-1" key={key}><input type="radio" name="order" value={key} defaultChecked={key === first[0]} />{name}</label>)}
      </div>
      <ol>
        {[...grill].sort((a, b) => a[first[0]] - b[first[0]]).map((p, i) => (
          <li className="flex items-center gap-4 border-t border-line py-3.5" key={p.name} data-person={JSON.stringify({ hours: p.hours, rate: p.rate, away: p.away, text: Object.fromEntries(orders.map(([key, , say]) => [key, say(p)])) })} style={{ viewTransitionName: `ask-${i}` }}>
            <span className="w-6 font-display text-xl font-semibold tabular-nums" data-rank>{i + 1}</span>
            <span className="avatar" aria-hidden="true">{initials(p.name)}</span>
            <span className="flex-1 font-medium">{p.name}</span>
            <span className="text-sm text-muted" data-why>{first[2](p)}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
