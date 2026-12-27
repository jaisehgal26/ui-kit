import { Icon } from '@/components/icons'
import { Dialog, PageHead } from '@/components/parts'
import { events, months, todayDate } from '@/data/store'

export const metadata = { title: 'Calendar' }

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

/* Whole weeks, Monday to Sunday, that cover the month. */
const cells = ({ year, month }) => {
  const before = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7
  const length = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  return Array.from({ length: Math.ceil((before + length) / 7) * 7 }, (_, i) => {
    const date = new Date(Date.UTC(year, month, i - before + 1))
    return { key: date.toISOString().slice(0, 10), day: date.getUTCDate(), inside: date.getUTCMonth() === month }
  })
}
const longDate = (key) => new Date(`${key}T00:00Z`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' })

export default function Calendar() {
  return (
    <>
      <PageHead title="Calendar" text="Deliveries, markets and everything with a date.">
        <button className="btn primary" command="show-modal" commandfor="new-event"><Icon name="plus" />Add a date</button>
      </PageHead>
      <div className="tile overflow-hidden">
        {months.map((month, m) => {
          const list = events.filter(([date]) => date.startsWith(`${month.year}-${String(month.month + 1).padStart(2, '0')}`))
          return (
            <section id={`month-${month.id}`} data-panel hidden={m !== 1} aria-label={month.name} key={month.id}>
              <div className="flex items-center gap-1 px-5 py-4 sm:px-7">
                <h2 className="me-auto text-lg font-semibold tracking-tight">{month.name}</h2>
                <button className="btn icon ghost sm" data-open-panel={`month-${months[m - 1]?.id ?? month.id}`} disabled={m === 0} aria-label="Earlier month"><Icon name="left" /></button>
                <button className="btn sm" data-open-panel="month-mar">Today</button>
                <button className="btn icon ghost sm" data-open-panel={`month-${months[m + 1]?.id ?? month.id}`} disabled={m === months.length - 1} aria-label="Later month"><Icon name="right" /></button>
              </div>
              <div className="border-t border-line max-md:hidden">
                <div className="grid grid-cols-7 border-b border-line text-xs text-muted">{weekdays.map((day) => <p className="px-3 py-2" key={day}>{day}</p>)}</div>
                <div className="grid grid-cols-7">
                  {cells(month).map(({ key, day, inside }) => (
                    <div className={`min-h-28 min-w-0 border-b border-line p-2 not-nth-[7n]:border-e ${inside ? '' : 'bg-hover/40 text-muted'}`} key={key}>
                      <p className={`mb-1.5 grid size-6 place-items-center text-sm tabular-nums ${key === todayDate ? 'rounded-full bg-primary font-medium text-primary-content' : ''}`}>{day}</p>
                      <ul className="grid gap-1" data-date={key}>
                        {events.filter(([date]) => date === key).map(([, title, time, color]) => <li className={`badge ${color} block w-full truncate`} title={`${title}, ${time}`} key={title}>{title}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
              <ol className="divide-y divide-line border-t border-line md:hidden">
                {list.map(([date, title, time, color]) => <li className="flex items-center gap-3 px-5 py-3.5" key={date + title}><span className={`status ${color}`} /><div className="flex-1"><p className="font-medium">{title}</p><p className="text-sm text-muted">{longDate(date)}</p></div><p className="text-sm text-muted">{time}</p></li>)}
              </ol>
            </section>
          )
        })}
      </div>
      <Dialog id="new-event" title="Add a date">
        <form className="mt-5 grid gap-5" data-done="Added to the calendar" data-event>
          <label className="validate">What<input className="input" name="title" placeholder="Paper delivery" required /><small>Say what it is</small></label>
          <div className="grid grid-cols-2 gap-4">
            <label className="field">Day<input className="input" type="date" name="date" defaultValue="2027-03-25" min="2027-02-01" max="2027-04-30" required /></label>
            <label className="field">Time<input className="input" type="time" name="time" defaultValue="10:00" /></label>
          </div>
          <div className="modal-actions"><button className="btn" type="button" command="close" commandfor="new-event">Cancel</button><button className="btn primary">Add</button></div>
        </form>
      </Dialog>
    </>
  )
}
