import { Dialog } from '@/components/shared'
import { now, vans } from '@/data/fleet'
import { clock } from '@/lib/tools'

export const metadata = { title: 'Fleet, routes' }
const place = (hour) => `${((hour - 7) / 11) * 100}%`

export default function Routes() {
  return (
    <div className="mx-auto w-full max-w-[88rem] px-4 py-8 sm:px-8">
      <header className="flex flex-wrap items-end justify-between gap-5">
        <div><h1 className="display text-4xl leading-none font-semibold sm:text-5xl">Everyone is back by <span data-last-back>{clock(Math.max(...vans.map((v) => v.back + v.late / 60)))}</span></h1><p className="mt-3 max-w-[60ch] text-muted">One mark is one stop. Stripes show the time a van runs over. Give stops to a van that finishes early.</p></div>
        <label className="flex items-center gap-3 text-sm font-medium"><input className="toggle" type="checkbox" role="switch" data-only-late />Only late vans</label>
      </header>
      <div className="mt-10 overflow-x-auto pb-2" tabIndex="0" role="region" aria-label="Routes over the day, scrolls sideways">
        <div className="relative grid min-w-[56rem] gap-4">
          <div className="grid grid-cols-[13rem_1fr_9rem] gap-5 text-sm text-muted"><span /><div className="relative h-5">{[8, 10, 12, 14, 16, 18].map((h) => <span className={`absolute ${h === 18 ? '-translate-x-full' : '-translate-x-1/2'}`} style={{ left: place(h) }} key={h}>{h}:00</span>)}</div><span /></div>
          {vans.map((van) => {
            const over = van.late / 60
            return (
              <section className="grid grid-cols-[13rem_1fr_9rem] items-center gap-5" data-van-row={van.id} data-left={van.all - van.done} data-back={van.back} data-over={over} data-late={van.late || undefined} key={van.id}>
                <h2 className="flex items-center gap-3"><b className="display w-7 text-3xl leading-none font-semibold">{van.id}</b><span className="min-w-0 text-sm"><span className="block font-medium">{van.driver}</span><span className="block text-muted">{van.area}</span></span></h2>
                <div className="dayroute" aria-hidden="true">
                  <span className="span" style={{ left: place(van.start), width: `calc(${place(van.back)} - ${place(van.start)})` }} />
                  <span className="span over" style={{ left: place(van.back), width: `${(over / 11) * 100}%` }} />
                  {Array.from({ length: van.all }, (_, i) => <i style={{ left: place(i < van.done ? van.start + 0.3 + ((now - 0.15 - van.start - 0.3) * i) / van.done : now + 0.15 + ((van.back + over - 0.4 - now) * (i - van.done)) / (van.all - van.done)) }} data-done={i < van.done || undefined} key={i} />)}
                </div>
                <div className="flex items-center justify-between gap-2 text-sm"><span><span className="block tabular-nums" data-back-text>Back {clock(van.back + over)}</span><span className="block text-muted" data-left-text>{van.all - van.done} left</span></span><button className="btn sm" type="button" data-give aria-label={`Move stops of van ${van.id}`}>Move</button></div>
              </section>
            )
          })}
          <div className="pointer-events-none absolute inset-y-0 start-[14.25rem] end-[10.25rem]"><div className="absolute inset-y-6 border-s-2 border-danger-text" style={{ left: place(now) }}><span className="sr-only">Now, {clock(now)}</span></div></div>
        </div>
      </div>
      <Dialog id="give" title="Move stops">
        <form className="grid gap-5" data-give-form>
          <label className="field">To<select className="select" name="to">{vans.map((van) => <option value={van.id} key={van.id}>Van {van.id}, {van.driver}</option>)}</select></label>
          <label className="field">Stops<input className="input" type="number" name="count" min="1" defaultValue="2" required /><small>A stop takes about 20 minutes</small></label>
          <button className="btn primary" type="submit">Move stops</button>
        </form>
      </Dialog>
    </div>
  )
}
