import Link from 'next/link'
import { Footer, Header } from '@/components/shared'
import { Sound } from '@/components/sound'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="content">
        <Sound sound="modem" topic="dark" className="h-64" size="lg" />
        <div className="mx-auto max-w-[84rem] px-5 pt-10 sm:px-8">
          <h1 className="text-5xl font-semibold tracking-[-0.035em] sm:text-7xl">Nobody picked up</h1>
          <p className="read mt-4 mb-7 max-w-[44ch] text-lg text-muted">There is no page at this address. It may have moved, or there is a typo in the link.</p>
          <div className="flex flex-wrap gap-2"><Link className="btn primary" href="/search">Search the articles</Link><Link className="btn" href="/">Go to the front page</Link></div>
        </div>
      </main>
      <Footer />
    </>
  )
}
