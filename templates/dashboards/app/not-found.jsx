import Link from 'next/link'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main id="content" className="grid min-h-dvh place-content-center gap-4 p-6 text-center" data-desk="start">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">This page is not here</h1>
      <p className="text-muted">It may have moved, or the address has a typo.</p>
      <Link className="btn primary justify-self-center" href="/">See all dashboards</Link>
    </main>
  )
}
