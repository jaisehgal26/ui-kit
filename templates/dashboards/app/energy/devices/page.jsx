import { base, costs, devices, made, slots } from '@/data/energy'
import { clock } from '@/lib/tools'

export const metadata = { title: 'Energy, devices' }
const sun = `M0 100${slots.map((h, i) => `L${(h / 24) * 100} ${100 - Math.max(0, made[i] - base[i]) * 18}`).join('')}L100 100Z`

export default function Devices() {
  const first = costs(devices.map((d) => d.start))
  return (
    <div data-devices>
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div><h1 className="display text-4xl font-bold tracking-tight sm:text-5xl">Tomorrow costs <span className="tabular-nums" data-device-total>${first.reduce((sum, d) => sum + d.cost, 0).toFixed(2)}</span></h1><p className="mt-3 max-w-[58ch] text-muted">Slide a device under the hill, where the roof makes more than the house needs. With the keyboard, use the arrow keys.</p></div>
        <button className="btn primary lg" type="button" data-cheapest>Find the cheapest times</button>
      </header>
      <div className="mt-12 grid gap-9">
        <div className="relative -mb-5 h-5 text-sm text-muted sm:ms-52" aria-hidden="true">{[0, 6, 12, 18].map((h) => <span className={`absolute ${h ? '-translate-x-1/2' : ''}`} style={{ left: `${(h / 24) * 100}%` }} key={h}>{h}:00</span>)}<span className="absolute end-0">24:00</span></div>
        {devices.map((d, i) => (
          <section className="grid items-center gap-x-8 gap-y-3 sm:grid-cols-[11rem_minmax(0,1fr)]" data-device={d.id} key={d.id}>
            <div className="flex justify-between gap-4 sm:block"><h2 className="display text-xl font-bold">{d.name}</h2><p className="text-sm text-muted">{d.note}</p></div>
            <div>
              <div className="daytrack" style={{ '--long': d.long }}>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={sun} /></svg>
                <input type="range" min="0" max={24 - d.long} step="0.5" defaultValue={d.start} aria-label={`Start of ${d.name}`} aria-valuetext={clock(d.start)} data-start data-long={d.long} />
              </div>
              <p className="mt-2 flex justify-between text-sm tabular-nums"><span data-device-time>{clock(d.start)} to {clock(d.start + d.long)}</span><span><span data-device-sun>{Math.round(first[i].sun * 100)}</span>% sun, <b className="font-semibold" data-device-cost>${first[i].cost.toFixed(2)}</b></span></p>
            </div>
          </section>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-line pt-6"><button className="btn" type="button" data-save-times>Save these times</button><p className="text-sm text-muted">Sun you use costs $0.08, because you could have sold it. Grid power costs $0.34.</p></div>
    </div>
  )
}
