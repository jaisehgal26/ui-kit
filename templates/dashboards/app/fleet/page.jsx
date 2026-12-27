import Link from 'next/link'
import { CityMap } from '@/components/citymap'
import { Icon } from '@/components/icons'
import { Dialog } from '@/components/shared'
import { parcels, vans } from '@/data/fleet'

export const metadata = { title: 'Fleet, map' }
const quick = ['Skip the next stop, the customer moved it.', 'Customer is home now.', 'Call me when you can.']

export default function Live() {
  const chosen = vans[1]
  return (
    <div className="relative flex-1 overflow-hidden lg:min-h-[44rem]">
      <div className="overflow-hidden lg:overflow-visible h-[56vw] max-h-[26rem] min-h-64 lg:absolute lg:inset-y-0 lg:start-[23rem] lg:end-0 lg:h-auto lg:max-h-none"><CityMap /></div>
      <button className="btn glass absolute end-4 top-4" type="button" aria-pressed="false" data-hold><Icon name="pause" /><span>Hold the map</span></button>
      <div className="relative grid gap-4 p-4 lg:pointer-events-none lg:w-[24rem] lg:*:pointer-events-auto">
        <section className="card gap-0 bg-surface p-3">
          <header className="px-2.5 pt-2 pb-3"><h1 className="display text-3xl leading-none font-semibold">{vans.filter((v) => v.late > 0).length} vans are running late</h1><p className="mt-2 text-sm text-muted">{parcels.done} of {parcels.all} stops done</p></header>
          <fieldset className="grid">
            <legend className="sr-only">Van</legend>
            {vans.map((van) => (
              <label className="vanrow" key={van.id}>
                <input className="absolute opacity-0" type="radio" name="van" value={van.id} defaultChecked={van === chosen} data-pick-van data-next={van.next} data-eta={van.eta} data-driver={van.driver} />
                <b>{van.id}</b>
                <span className="min-w-0"><span className="block truncate text-sm font-medium">{van.driver}, {van.area}</span><progress className="progress neutral xs mt-1.5" value={van.done} max={van.all} aria-label={`${van.done} of ${van.all} stops`} /></span>
                <span className={`text-end text-sm tabular-nums ${van.late > 0 ? 'font-medium text-danger-text' : 'text-muted'}`}>{van.late ? `${van.late} min late` : 'On time'}</span>
              </label>
            ))}
          </fieldset>
        </section>
        <section className="card gap-0 bg-surface p-5" aria-live="polite">
          <p className="text-sm text-muted">Next stop of <span data-next-driver>{chosen.driver}</span></p>
          <p className="display mt-1 text-2xl leading-tight font-semibold" data-next-name>{chosen.next}</p>
          <p className="mt-1 text-sm">Expected at <span data-next-eta>{chosen.eta}</span></p>
          <div className="mt-4 flex gap-2"><button className="btn primary" type="button" command="show-modal" commandfor="message"><Icon name="chat" />Message</button><Link className="btn" href="/fleet/van" data-see-van hidden>See van 4</Link></div>
        </section>
      </div>
      <Dialog id="message" title="Message">
        <form className="grid gap-4" data-message>
          <div className="grid justify-items-start gap-2">{quick.map((text) => <button className="btn sm h-auto whitespace-normal py-2 text-start" type="button" data-quick key={text}>{text}</button>)}</div>
          <label className="field">Message<textarea className="input" name="text" rows="2" required /></label>
          <button className="btn primary" type="submit">Send</button>
        </form>
      </Dialog>
    </div>
  )
}
