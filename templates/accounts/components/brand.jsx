import Link from 'next/link'
import { site } from '@/data/site'
import { Logo } from './icons'

/* Your turn: point it at your own home page. */
export function Brand({ className = '' }) {
  return <Link className={`flex w-fit items-center gap-2.5 font-display text-2xl ${className}`} href="/"><Logo />{site.name}</Link>
}
