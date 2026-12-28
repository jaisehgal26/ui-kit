import Link from 'next/link'
import { Cloth } from '@/components/cloth'
import { Footer, Header, Panels } from '@/components/shared'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="content">
        <Cloth code={'use plain\nwarp deep*7 white\nweft deep*7 white'} id="lost" size={14} className="h-64" />
        <div className="mx-auto max-w-[56rem] px-5 pt-12 sm:px-8">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">A dropped thread</h1>
          <p className="mt-4 mb-7 max-w-[48ch] text-xl text-muted">There is no page at this address. If you came from version 2, it may have a new name.</p>
          <div className="flex flex-wrap gap-2"><Link className="btn primary" href="/search">Search the docs</Link><Link className="btn" href="/v2/start">Version 2 docs</Link></div>
        </div>
      </main>
      <Footer />
      <Panels />
    </>
  )
}
