import { Dialog } from '@/components/shared'
import { closes, now, opens, rooms, visits } from '@/data/clinic'
import { clock } from '@/lib/tools'

export const metadata = { title: 'Clinic, today' }
const quarters = (closes - opens) * 4
const minutes = (visit) => Math.round((now - visit.came) * 60)

export default function Today() {
  const waiting = visits.filter((v) => v.state === 'waiting').sort((a, b) => a.came - b.came)
  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h1 className="display text-3xl font-semibold tracking-tight sm:text-4xl"><span data-waiting-count>{waiting.length}</span> waiting, longest <span data-longest>{minutes(waiting[0])}</span> minutes</h1>
        <p className="text-muted"><span data-done-count>{visits.filter((v) => v.state === 'done').length}</span> of {visits.filter((v) => v.name).length} seen this morning</p>
      </header>
      <div className="mt-8 grid gap-8 xl:grid-cols-[20rem_minmax(0,1fr)]">
        <section aria-labelledby="waiting-title">
          <h2 className="text-lg font-semibold" id="waiting-title">Waiting room</h2>
          <ul className="list mt-3" data-waiting>
            {waiting.map((visit) => <Waiting visit={visit} key={visit.name} />)}
            <li className="hidden justify-center py-8 text-muted only:flex">Nobody is waiting</li>
          </ul>
          <p className="mt-3 text-sm text-muted">Red after 30 minutes. Select anyone on the day sheet to change where they are.</p>
        </section>
        <section className="min-w-0" aria-labelledby="sheet-title">
          <h2 className="sr-only" id="sheet-title">Day sheet</h2>
          <div className="card overflow-x-auto p-4" tabIndex="0" role="region" aria-label="Day sheet, scrolls sideways">
            <div className="daysheet" style={{ '--rows': quarters }}>
              {rooms.map((room, i) => <div className="pb-3 ps-1" style={{ gridArea: `1 / ${i + 2}` }} key={room.id}><h3 className="font-semibold">{room.name}</h3><p className="text-sm text-muted">{room.note}</p></div>)}
              {Array.from({ length: closes - opens }, (_, i) => <div className="hour" style={{ gridRow: `${i * 4 + 2} / span 4` }} key={i}><span>{clock(opens + i)}</span></div>)}
              {visits.map((visit) => <Visit visit={visit} key={visit.room + visit.at} />)}
              <div className="now" style={{ bottom: `calc(${(closes - now) * 4} * var(--row))` }}><span className="sr-only">Now, {clock(now)}</span></div>
            </div>
          </div>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {[['room', 'With the doctor'], ['waiting', 'Waiting'], ['booked', 'Booked'], ['done', 'Seen'], ['free', 'Free']].map(([state, name]) => <li className="flex items-center gap-2" key={state}><span className="visit m-0 h-4 w-6 cursor-auto rounded-md p-0" data-state={state} />{name}</li>)}
          </ul>
        </section>
      </div>

      <template id="waiting-row"><Waiting visit={{ name: '', reason: '', came: now, at: 0, room: 'hale' }} /></template>
      <Dialog id="visit" title="Visit">
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm"><dt className="text-muted">Reason</dt><dd data-visit-reason /><dt className="text-muted">Time</dt><dd data-visit-time /><dt className="text-muted">Now</dt><dd data-visit-state /></dl>
        <div className="modal-actions"><button className="btn primary" type="button" data-visit-next>Arrived</button></div>
      </Dialog>
      <Dialog id="book" title="Book this time">
        <form className="grid gap-4" data-book>
          <p className="text-sm text-muted" data-book-time />
          <label className="field">Name<input className="input" name="name" required autoComplete="off" /></label>
          <label className="field">Reason<input className="input" name="reason" required autoComplete="off" /></label>
          <button className="btn primary" type="submit">Book</button>
        </form>
      </Dialog>
    </>
  )
}

function Visit({ visit }) {
  const free = visit.state === 'free'
  return (
    <button className={`visit ${visit.quarters > 1 ? 'tall' : ''}`} type="button" data-visit data-state={visit.state} data-room={visit.room} data-at={visit.at} data-came={visit.came}
      style={{ gridArea: `${(visit.at - opens) * 4 + 2} / ${rooms.findIndex((r) => r.id === visit.room) + 2} / span ${visit.quarters}` }}>
      <b>{free ? 'Free' : visit.name}</b><span>{free ? clock(visit.at) : visit.reason}</span>
    </button>
  )
}

function Waiting({ visit }) {
  const time = minutes(visit)
  return (
    <li data-for={`${visit.room}-${visit.at}`}>
      <span className={`w-11 shrink-0 text-center text-xl font-semibold tabular-nums ${time > 30 ? 'text-danger-text' : ''}`} data-wait>{time}<small className="block text-xs font-normal text-muted">min</small></span>
      <span className="min-w-0 flex-1"><b className="block truncate font-medium" data-wait-name>{visit.name}</b><span className="block truncate text-muted" data-wait-room>{rooms.find((r) => r.id === visit.room).name}, {clock(visit.at)}</span></span>
      <button className="btn sm" type="button" data-call>Call in</button>
    </li>
  )
}
