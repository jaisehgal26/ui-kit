import { hints, pupils } from '@/data/school'

/* Desks for two, three across. Row by row, seen from the back of the room. */
export function Classroom({ still }) {
  const Seat = still ? 'div' : 'button'
  return (
    <div className="classroom" data-classroom={still ? undefined : ''}>
      <div className="board"><p className="display text-xl font-semibold">Simple circuits</p><p className="text-sm opacity-85">Two bulbs, one battery. Which wiring stays bright?</p></div>
      {Array.from({ length: 12 }, (_, d) => (
        <div className="schooldesk" key={d}>
          {pupils.slice(d * 2, d * 2 + 2).map((p) => (
            <Seat className="seat" type={still ? undefined : 'button'} data-seat={still ? undefined : p.id} data-state={still && [3, 10].includes(p.id) ? 'late' : still && p.id === 19 ? 'away' : 'here'} data-hint={still ? undefined : hints[p.id]} title={still ? undefined : hints[p.id]} key={p.id}>
              <span className="head" aria-hidden="true">{p.name[0]}{p.last[0]}</span><b>{p.name}<span className="sr-only"> {p.last}</span></b> <small>Here</small>
            </Seat>
          ))}
        </div>
      ))}
    </div>
  )
}
