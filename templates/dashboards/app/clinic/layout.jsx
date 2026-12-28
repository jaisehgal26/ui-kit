import Link from 'next/link'
import { Look, Pages } from '@/components/shared'

export default function ClinicLayout({ children }) {
  return (
    <div className="clinic min-h-dvh bg-page">
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-[90rem] flex-wrap items-center gap-x-8 gap-y-3 px-5 py-3 sm:px-8">
          <Link className="flex items-center gap-2.5 font-semibold" href="/clinic">
            <svg className="size-7" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="9" fill="var(--ui-primary)" /><path d="M14 7v14M7 14h14" stroke="var(--ui-primary-content)" strokeWidth="4" strokeLinecap="round" /></svg>
            Larch Street Practice
          </Link>
          <Pages desk="clinic" className="tabs max-sm:order-1 max-sm:w-full" />
          <p className="ms-auto text-sm text-muted max-lg:hidden">Tuesday, March 16, 10:24</p>
          <Look className="max-lg:ms-auto" />
        </div>
      </header>
      <main id="content" className="mx-auto max-w-[90rem] px-5 py-8 sm:px-8" data-desk="clinic">{children}</main>
    </div>
  )
}
