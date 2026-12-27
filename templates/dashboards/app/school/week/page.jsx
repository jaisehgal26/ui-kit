import { Dialog } from '@/components/shared'
import { classes, days, lessons, periods } from '@/data/school'

export const metadata = { title: 'School, week' }

export default function Week() {
  const open = lessons.filter((l) => !l.plan)
  return (
    <>
      <header className="max-w-3xl"><h1 className="display text-4xl font-bold sm:text-5xl"><span data-unplanned>{open.length}</span> lessons still need a plan</h1><p className="mt-3 text-muted">March 15 to 19, 15 lessons with four classes. Select one to write down what you need for it.</p></header>
      <div className="mt-10 overflow-x-auto p-1" tabIndex="0" role="region" aria-label="Timetable, scrolls sideways">
        <div className="schoolweek">
          <span />{days.map((day, i) => <h2 className={`display pb-1 ps-1 text-lg ${i === 1 ? 'font-bold text-primary-text' : 'font-semibold'}`} key={day}>{day}</h2>)}
          {periods.map((time, p) => [
            <p className="pt-3 text-sm text-muted tabular-nums" style={{ gridColumn: 1 }} key={time}>{time}</p>,
            ...days.map((day, d) => {
              const l = lessons.find((item) => item.day === d && item.period === p)
              if (!l) return <div className="min-h-25 rounded-2xl bg-hover opacity-50" key={day} />
              return (
                <button className="lesson" type="button" style={{ '--tone': `var(--chart-${classes[l.group]})` }} data-lesson data-plan={l.plan} data-when={`${day}, ${time}, ${l.room}`} data-now={(d === 1 && p === 2) || undefined} key={day}>
                  <span><b className="display block text-lg leading-tight font-bold">{l.group}</b><span className="block text-sm" data-topic>{l.topic}</span></span>
                  <span className="text-xs text-muted" data-lesson-note>{l.plan || 'No plan yet'}</span>
                </button>
              )
            }),
          ])}
        </div>
      </div>
      <Dialog id="lesson" title="Lesson">
        <form className="grid gap-4" data-lesson-form>
          <p className="text-sm text-muted" data-lesson-when />
          <label className="field">Topic<input className="input" name="topic" required /></label>
          <label className="field">What you need<textarea className="input" name="plan" rows="3" placeholder="Batteries, 12 bulbs, clips" /></label>
          <button className="btn primary" type="submit">Save plan</button>
        </form>
      </Dialog>
    </>
  )
}
