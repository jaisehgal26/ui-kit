import { Chart } from '@/components/chart'
import { Sundial } from '@/components/sundial'
import { at, base, flows, made, now, total } from '@/data/energy'

export const metadata = { title: 'Energy, today' }
const kw = (n) => n.toFixed(1)

export default function Today() {
  const i = at(now)
  return (
    <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <section className="lg:sticky lg:top-8">
        <div className="relative mx-auto max-w-[36rem]">
          <Sundial />
          <div className="absolute inset-0 grid place-content-center text-center">
            <p className="display text-[clamp(1.75rem,8vw,3.25rem)] leading-none font-bold tabular-nums" data-dial-time>13:00</p>
            <p className="mt-2 text-sm sm:text-base"><b className="font-semibold" data-dial-made>{kw(made[i])}</b> kW made</p>
            <p className="text-sm sm:text-base"><b className="font-semibold" data-dial-used>{kw(base[i])}</b> kW used</p>
          </div>
        </div>
        <label className="mx-auto mt-6 grid max-w-[30rem] gap-3 text-sm text-muted">Turn the hand<input className="range" type="range" min="0" max="47" defaultValue={i} aria-valuetext="13:00" data-dial /></label>
      </section>
      <div className="grid min-w-0 grid-cols-1 gap-14">
        <header>
          <h1 className="display text-4xl leading-tight font-bold tracking-tight sm:text-5xl">The roof has made {total(made, now).toFixed(0)} kWh, the house took {total(base, now).toFixed(0)}</h1>
          <p className="mt-4 max-w-[50ch] text-muted">Tuesday, 13:20. Bars that point out show what the roof makes. Bars that point in show what the house uses. Pale bars are the forecast.</p>
        </header>
        <section>
          <h2 className="display mb-5 text-xl font-bold">Where today’s power goes</h2>
          <Chart type="flow" label="Power today from the roof and the grid to the house and the battery" links={flows} colors={{ Roof: 'var(--ui-accent)', Grid: 'var(--ui-muted)' }} unit="kWh" height="15rem" />
        </section>
        <section className="flex flex-wrap items-center gap-x-10 gap-y-4">
          <div className="w-44"><Chart type="gauge" label="The battery is 78% full" value={78} small="of the battery" /></div>
          <div className="min-w-48 flex-1"><h2 className="display text-xl font-bold">Enough for the whole night</h2><p className="mt-2 text-muted">It is full at about 14:30. After that, extra power is sold.</p></div>
        </section>
      </div>
    </div>
  )
}
