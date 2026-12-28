import Carat from '@/components/carat'
import Header from '@/components/header'
import Link from '@/components/link'
import { meta } from '@/lib/react'

export const metadata = { ...meta('Page not found', 'This page does not exist.'), alternates: {} }

export default function Page() {
  return (
    <>
      <Header />
      <main id="main" className="mx-auto max-w-[1392px] px-4 pt-4 pb-10">
      <div className="cut card primary relative isolate min-h-[70dvh] items-start justify-center gap-6 rounded-[2rem] p-8 sm:p-14">
        <Carat pose="lost" sticker className="w-44 sm:w-60" />
        <h1 className="max-w-[12ch] text-5xl leading-[1.02] font-semibold tracking-[-0.045em] sm:text-7xl">This page is not here</h1>
        <p className="max-w-[42ch] text-lg">Carat looked everywhere. The address may have changed. Every component is listed on one page.</p>
        <Link className="btn lg bg-primary-content text-primary shadow-none" href="/components/">See the components</Link>
      </div>
      </main>
    </>
  )
}
