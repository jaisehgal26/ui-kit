import { Facade } from '@/components/facade'
import { dayName, rooms } from '@/data/hotel'

export const metadata = { title: 'Hotel, tonight' }

export default function Tonight() {
  const coming = rooms.filter((r) => r.state === 'coming')
  const first = coming[0]
  return (
    <>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h1 className="display text-4xl leading-tight sm:text-5xl"><span data-lit>{rooms.filter((r) => r.state === 'in').length}</span> of {rooms.length} windows are lit</h1>
        <p className="text-muted">Tuesday, March 16. <span data-coming>{coming.length}</span> guests still to come.</p>
      </header>
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <Facade chosen={first.room} />
        <div className="grid gap-8">
          <section className="card gap-0 p-6" aria-live="polite" data-room-card>
            <p className="text-sm text-muted" data-room-kind>{first.kind}</p>
            <h2 className="display mt-1 text-3xl" data-room-title>Room {first.room}</h2>
            <p className="mt-4 text-lg" data-room-guest>{first.stay.guest}</p>
            <p className="mt-1 text-sm text-muted" data-room-text>Arrives today, leaves {dayName(first.stay.from + first.stay.nights)}. {first.stay.wish}</p>
            <button className="btn primary mt-6" type="button" data-room-action>Check in</button>
          </section>
          <section>
            <h2 className="display text-2xl">Still to come</h2>
            <ul className="list plain mt-2" data-arrivals>
              {coming.map((r) => <li data-arrival={r.room} key={r.room}><span className="w-10 text-muted tabular-nums">{r.room}</span><span className="min-w-0 flex-1 truncate">{r.stay.guest}</span><button className="btn sm" type="button" data-check-in={r.room}>Check in</button></li>)}
              <li className="hidden text-muted only:flex">Everyone is here. Good night.</li>
            </ul>
          </section>
        </div>
      </div>
    </>
  )
}
