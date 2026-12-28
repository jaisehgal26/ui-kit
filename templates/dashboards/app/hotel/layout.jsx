import Link from 'next/link'
import { Look, Pages } from '@/components/shared'

export default function HotelLayout({ children }) {
  return (
    <div className="hotel min-h-dvh">
      <header className="mx-auto grid max-w-[84rem] grid-cols-[1fr_auto] items-center gap-y-3 px-5 pt-6 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
        <Link className="display text-2xl leading-none" href="/hotel">Hotel Aurelio</Link>
        <Pages desk="hotel" className="tabs line justify-self-center max-md:order-1 max-md:col-span-2 max-md:w-full" />
        <Look className="justify-self-end" />
      </header>
      <main id="content" className="mx-auto max-w-[84rem] px-5 py-10 sm:px-8" data-desk="hotel">{children}</main>
    </div>
  )
}
