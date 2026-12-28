import Link from 'next/link'
import { Icon } from '@/components/icons'
import { Look, Pages } from '@/components/shared'

export default function EnergyLayout({ children }) {
  return (
    <div className="energy min-h-dvh bg-page">
      <header className="mx-auto flex max-w-[80rem] flex-wrap items-center justify-between gap-3 px-5 pt-6 sm:px-10">
        <Link className="display flex items-center gap-2.5 text-lg font-bold" href="/energy"><span className="grid size-9 place-items-center rounded-full bg-accent text-accent-content"><Icon name="sun" className="size-5" /></span>Halden House</Link>
        <Pages desk="energy" className="tabs max-sm:order-1 max-sm:w-full" />
        <Look />
      </header>
      <main id="content" className="mx-auto max-w-[80rem] px-5 py-10 sm:px-10" data-desk="energy">{children}</main>
    </div>
  )
}
