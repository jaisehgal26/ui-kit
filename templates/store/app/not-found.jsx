import Link from 'next/link'
import { Bag, Wrap } from '@/components/parts'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return <Wrap className="grid justify-items-center gap-5 py-16 text-center"><Bag bag="net-bag" color="Rust" className="w-72" /><h1 className="title">It fell through the net</h1><p className="text-lg text-muted">There is no page at this address.</p><Link className="btn primary lg" href="/shop">See everything</Link></Wrap>
}
