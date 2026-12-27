import Link from 'next/link'
import { Notice } from '@/components/notice'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return <Notice title="No train stops here" text="The page may have moved, or the address has a typo."><Link className="btn neutral lg" href="/">Back to the start</Link></Notice>
}
