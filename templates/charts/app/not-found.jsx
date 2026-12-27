import Link from 'next/link'
import { Logo } from '@/components/icons'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <div className="grid justify-items-center gap-4">
        <Logo className="size-12" />
        <h1 className="text-4xl font-semibold tracking-tight">Nothing to plot here</h1>
        <p className="max-w-sm text-muted">This page does not exist. The dashboards and all the charts are one step away.</p>
        <div className="flex gap-2"><Link className="btn primary" href="/">Go to sales</Link><Link className="btn" href="/charts">See all charts</Link></div>
      </div>
    </main>
  )
}
