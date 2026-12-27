import Link from 'next/link'
import { Parcel } from '@/components/goods'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <div className="grid justify-items-center gap-4">
        <div className="mt-10 mb-4"><Parcel order={{ number: 404, pieces: 20, lines: [] }} scale={1.5} closed={false} /></div>
        <h1 className="title">This box is empty</h1>
        <p className="max-w-sm text-muted">There is no page at this address. It may have been moved or deleted. Start again from the bench.</p>
        <Link className="btn primary" href="/">Go to the bench</Link>
      </div>
    </main>
  )
}
