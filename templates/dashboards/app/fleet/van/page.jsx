import { Chart } from '@/components/chart'
import { Icon } from '@/components/icons'
import { hours, load, vans } from '@/data/fleet'

export const metadata = { title: 'Fleet, van 4' }

export default function Van() {
  const van = vans[3]
  return (
    <div className="mx-auto w-full max-w-[80rem] px-4 py-8 sm:px-8">
      <header className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex items-center gap-5"><span className="display text-8xl leading-[0.8] font-semibold text-accent-text">4</span><div><h1 className="display text-4xl leading-none font-semibold">{van.driver}, {van.area}</h1><p className="mt-2 text-muted"><span data-van-done>{van.done}</span> of {van.all} stops done, {van.late} minutes late</p></div></div>
        <a className="btn" href="tel:+15550117"><Icon name="phone" />Call</a>
      </header>
      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <section className="min-w-0">
          <h2 className="display text-2xl font-semibold">In the back</h2>
          <p className="mt-1 mb-4 text-sm text-muted">Doors on the left. The next parcel stands in front.</p>
          <ul className="loadbay" data-load>{load.map((item) => <li style={{ '--size': item.size }} data-box={item.stop} key={item.stop}><span className="sr-only">Stop </span>{item.stop}</li>)}</ul>
          <ol className="list plain mt-8" data-stops>
            {load.map((item) => (
              <li data-stop={item.stop} key={item.stop}>
                <b className="display w-9 text-2xl font-semibold">{item.stop}</b>
                <span className="min-w-0 flex-1"><span className="block font-medium">{item.name}</span><span className="block text-muted">{item.who}, {item.window}</span>{item.note && <span className="block text-warning-text">{item.note}</span>}</span>
                <button className="btn sm" type="button" data-delivered>Delivered</button>
              </li>
            ))}
            <li className="hidden justify-center py-8 text-muted only:flex">The van is empty. Time to go back.</li>
          </ol>
        </section>
        <aside className="grid content-start gap-10">
          <section><h2 className="display mb-4 text-2xl font-semibold">Stops an hour</h2><Chart type="columns" label="Stops done each hour since 8" labels={hours.labels} series={[{ name: 'Stops', values: hours.values, color: 'var(--ui-accent)' }]} height="10rem" numbers /></section>
          <section><h2 className="display mb-2 text-2xl font-semibold">The van</h2><dl className="grid grid-cols-[1fr_auto] gap-y-3 text-sm"><dt className="text-muted">Battery</dt><dd>58%, enough for 112 km</dd><dt className="text-muted">Still to drive</dt><dd>31 km</dd><dt className="text-muted">Driving since the last break</dt><dd>2 h 05 min</dd><dt className="text-muted">Next service</dt><dd>April 9</dd></dl></section>
        </aside>
      </div>
    </div>
  )
}
