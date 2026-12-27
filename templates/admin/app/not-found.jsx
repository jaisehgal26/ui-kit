import Link from 'next/link'
import { Logo } from '@/components/icons'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <div className="grid justify-items-center gap-4">
        <Logo className="size-12" />
        <h1 className="text-4xl font-semibold tracking-tight">This page is not here</h1>
        <p className="max-w-sm text-muted">It may have been moved or deleted. Search with Ctrl K from any page, or start again from today.</p>
        <Link className="btn primary" href="/">Go to today</Link>
      </div>
    </main>
  )
}
