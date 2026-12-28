import { Fragment } from 'react'
import { Dialog } from '@/components/shared'
import { dates, dayName, days, filled, rooms, stays, today } from '@/data/hotel'

export const metadata = { title: 'Hotel, stays' }

export default function Stays() {
  const taken = (room, day) => stays.some((s) => s.room === room && s.from <= day && day < s.from + s.nights)
  const open = (room, day) => day >= today && !taken(room, day)
  const first = rooms.flatMap((r) => dates.map((_, i) => [r.room, i])).find(([room, day]) => open(room, day)) ?? []
  const best = filled.indexOf(Math.max(...filled))
  return (
    <>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div><h1 className="display text-4xl leading-tight sm:text-5xl">Two weeks of stays</h1><p className="mt-3 max-w-[56ch] text-muted">{dayName(best)} is the fullest night, with {filled[best]} rooms taken. Select a free day to add a stay.</p></div>
        <div className="tabs" role="radiogroup" aria-label="Floor">{['All', 4, 3, 2, 1].map((floor) => <label className="tab" key={floor}><input type="radio" name="floor" value={floor} defaultChecked={floor === 'All'} />{floor === 'All' ? 'All floors' : floor}</label>)}</div>
      </header>
      <div className="max-h-[44rem] overflow-auto rounded-card shadow-[0_0_0_1px_var(--ui-line)]" tabIndex="0" role="region" aria-label="Plan of stays, scrolls">
        <div className="stayplan" style={{ '--days': days }} data-plan>
          <div className="plan-head" />
          {dates.map((d, i) => (
            <div className="plan-head" key={i}>
              <span className={i === today ? 'font-medium text-primary-text' : 'text-muted'}>{i === today ? 'Today' : d.day}</span><b className="font-medium">{d.date}</b>
              <progress className="progress mt-1 w-10!" value={filled[i]} max={rooms.length} aria-label={`${filled[i]} of ${rooms.length} rooms taken`} />
            </div>
          ))}
          {rooms.map((r, row) => (
            <Fragment key={r.room}>
              <div className="plan-room" style={{ gridArea: `${row + 2} / 1` }} data-floor={r.floor}>{r.room}</div>
              {dates.map((d, i) => <button className="plan-day" type="button" style={{ gridArea: `${row + 2} / ${i + 2}` }} data-floor={r.floor} data-room={r.room} data-day={i} data-weekend={d.weekend || undefined} data-today={i === today || undefined} data-past={i < today || undefined} disabled={!open(r.room, i)} aria-label={`Room ${r.room}, ${dayName(i)}, add a stay`} tabIndex={r.room === first[0] && i === first[1] ? 0 : -1} key={i} />)}
              {stays.filter((s) => s.room === r.room).map((s) => {
                const from = Math.max(0, s.from)
                const nights = Math.min(days, s.from + s.nights) - from
                return <button className="plan-stay" type="button" style={{ gridArea: `${row + 2} / ${from + 2} / auto / span ${nights}`, '--nights': nights }} data-floor={r.floor} data-room={s.room} data-from={from} data-nights={nights} data-wish={s.wish} data-cut={s.from < 0 || undefined} data-here={(s.from < today && s.from + s.nights > today) || undefined} key={s.guest}>{s.guest}</button>
              })}
            </Fragment>
          ))}
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">Dark stays are guests who are here now. Closed rooms are 203 and 106.</p>
      <Dialog id="stay" title="Stay">
        <p data-stay-text /><p className="mt-2 text-sm text-muted" data-stay-wish />
        <div className="modal-actions"><button className="btn danger soft" type="button" data-stay-cancel>Cancel stay</button><button className="btn" type="button" data-stay-more>Add a night</button></div>
      </Dialog>
      <Dialog id="new-stay" title="New stay">
        <form className="grid gap-4" data-new-stay>
          <p className="text-sm text-muted" data-new-text />
          <label className="field">Guest<input className="input" name="guest" required autoComplete="off" /></label>
          <label className="field">Nights<input className="input" name="nights" type="number" min="1" max="14" defaultValue="2" required /><small data-new-hint>How long they stay</small></label>
          <button className="btn primary" type="submit">Add stay</button>
        </form>
      </Dialog>
    </>
  )
}
