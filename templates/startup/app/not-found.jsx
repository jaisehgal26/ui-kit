import Link from 'next/link'
import { Logo } from '@/components/icons'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main className="stage grid min-h-dvh place-items-center p-6" data-mode="dark">
      <div>
        <Logo className="mb-10 size-12" />
        <h1 className="max-w-[12ch] text-5xl sm:text-8xl">This page called in sick.</h1>
        <p className="mt-6 max-w-[40ch] text-lg text-muted">We asked around, but nobody could step in. These two are here:</p>
        <div className="mt-8 flex flex-wrap gap-3"><Link className="btn neutral lg" href="/">Home</Link><Link className="btn ghost lg" href="/product">How it works</Link></div>
      </div>
    </main>
  )
}
