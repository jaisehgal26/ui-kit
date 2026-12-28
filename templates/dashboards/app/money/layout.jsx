import Link from 'next/link'
import { Look, Pages } from '@/components/shared'

export default function MoneyLayout({ children }) {
  return (
    <div className="money min-h-dvh pb-28">
      <header className="mx-auto flex max-w-[46rem] items-center justify-between px-5 pt-6">
        <Link className="display text-xl font-medium" href="/money">Payday</Link>
        <Look />
      </header>
      <main id="content" className="mx-auto max-w-[46rem] px-5 pt-10" data-desk="money">{children}</main>
      <Pages desk="money" withIcons className="dock fixed inset-x-3 bottom-3 z-40 mx-auto max-w-sm" />
    </div>
  )
}
