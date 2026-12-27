import Link from 'next/link'
import { Notice } from '@/components/notice'

export const metadata = { title: 'Old link' }

export default function Expired() {
  return <Notice title="This link has left the station" text="Links work for 30 minutes, and only once. Ask for a new one and use the latest email."><Link className="btn neutral lg" href="/poster/forgot">Send a new link</Link></Notice>
}
