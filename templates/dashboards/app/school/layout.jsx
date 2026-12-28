import Link from 'next/link'
import { Look, Pages } from '@/components/shared'
import { lessons, periods } from '@/data/school'

export default function SchoolLayout({ children }) {
  return (
    <div className="school min-h-dvh lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside aria-label="School" className="flex flex-col gap-6 bg-secondary px-5 py-5 text-secondary-content lg:sticky lg:top-0 lg:h-dvh lg:py-7" data-mode="dark">
        <div className="flex items-center justify-between"><Link className="display text-xl font-bold" href="/school">Fernhill School</Link><Look /></div>
        <Pages desk="school" plain className="schoolnav" />
        <section className="mt-auto max-lg:hidden">
          <h2 className="text-sm opacity-80">Today, Ms. Adler</h2>
          <ul className="mt-3 grid gap-2.5">{lessons.filter((l) => l.day === 1).map((l) => <li className={`flex gap-3 ${l.period === 2 ? 'font-semibold' : 'opacity-85'}`} key={l.period}><span className="w-11 tabular-nums">{periods[l.period]}</span><span>{l.group}, {l.room}</span></li>)}</ul>
        </section>
      </aside>
      <main id="content" className="min-w-0 px-5 py-8 sm:px-10 lg:py-10" data-desk="school">{children}</main>
    </div>
  )
}
