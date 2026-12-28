import Link from 'next/link'
import { CityMap } from '@/components/citymap'
import { Classroom } from '@/components/classroom'
import { Facade } from '@/components/facade'
import { Look } from '@/components/shared'
import { Sundial } from '@/components/sundial'
import { closes, now, opens, rooms, visits } from '@/data/clinic'
import { desks } from '@/data/desks'
import { balance, bills, plan } from '@/data/money'
import { dollars } from '@/lib/tools'

/* The main picture of each dashboard, small */
const pictures = {
  clinic: () => <div className="w-[46rem] origin-top-left scale-[0.72] p-7"><div className="daysheet" style={{ '--rows': (closes - opens) * 4 }}>{visits.map((v) => <div className={`visit cursor-auto ${v.quarters > 1 ? 'tall' : ''}`} data-state={v.state} style={{ gridArea: `${(v.at - opens) * 4 + 2} / ${rooms.findIndex((r) => r.id === v.room) + 2} / span ${v.quarters}` }} key={v.room + v.at}><b>{v.name ?? 'Free'}</b><span>{v.reason}</span></div>)}<div className="now" style={{ bottom: `calc(${(closes - now) * 4} * var(--row))` }} /></div></div>,
  hotel: () => <div className="origin-top scale-[1.02]"><Facade still /></div>,
  fleet: () => <CityMap still chosen={4} />,
  money: () => <div className="grid h-full content-center px-8"><p className="display text-xl">You can spend</p><p className="display mt-7 mb-3 text-[9rem] leading-[0.82] font-medium tracking-tighter text-primary-text">{dollars(plan(balance, bills).daily)}</p><p className="display text-xl">a day until Friday</p></div>,
  school: () => <div className="w-[46rem] origin-top-left scale-[0.72] p-7"><Classroom still /></div>,
  energy: () => <div className="mx-auto max-w-[25rem] pt-6"><Sundial still /></div>,
}

export default function Start() {
  return (
    <main id="content" className="mx-auto max-w-[88rem] px-5 pt-6 pb-24 sm:px-10" data-desk="start">
      <div className="flex justify-end"><Look start /></div>
      <header className="mt-8 mb-14 max-w-3xl"><h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Six places, six dashboards</h1><p className="mt-5 max-w-[56ch] text-lg text-muted">Each is made for one job and has three pages. They share UI Kit and nothing else, so take one and delete the rest.</p></header>
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {desks.map((desk) => {
          const Picture = pictures[desk.id]
          return (
            <section className="min-w-0" key={desk.id}>
              <div className={`${desk.id} relative h-96 overflow-hidden rounded-[1.75rem] bg-page text-ink shadow-[0_0_0_1px_var(--ui-line)]`} data-theme={desk.theme} data-mode={desk.mode} aria-hidden="true" inert><Picture /></div>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight"><Link className="hover:underline" href={desk.pages[0][1]}>{desk.name}</Link></h2>
              <p className="mt-1 max-w-[52ch] text-muted">{desk.kind}. {desk.text}</p>
              <p className="mt-3 flex gap-5">{desk.pages.map(([name, href]) => <Link className="link" href={href} key={href}>{name}</Link>)}</p>
            </section>
          )
        })}
      </div>
    </main>
  )
}
