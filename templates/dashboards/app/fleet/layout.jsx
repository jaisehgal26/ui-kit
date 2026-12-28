import Link from 'next/link'
import { Look, Pages } from '@/components/shared'

export default function FleetLayout({ children }) {
  return (
    <div className="fleet flex min-h-dvh flex-col bg-page">
      <header className="z-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line bg-surface px-4 py-2.5">
        <Link className="display flex items-center gap-2 text-2xl leading-none font-semibold" href="/fleet">
          <svg className="h-6 w-9" viewBox="0 0 36 24" aria-hidden="true"><path d="M1 7c7-5 12-4 16 3 4-7 10-9 18-7-7 2-12 6-15 14-1 2-5 2-6 0C11 11 7 8 1 7z" fill="var(--ui-accent)" /></svg>
          Tern
        </Link>
        <Pages desk="fleet" className="tabs max-sm:order-1 max-sm:w-full" />
        <p className="display ms-auto text-xl font-semibold tabular-nums max-sm:hidden">13:20</p>
        <Look className="max-sm:ms-auto" />
      </header>
      <main id="content" className="flex min-h-0 flex-1 flex-col" data-desk="fleet">{children}</main>
    </div>
  )
}
