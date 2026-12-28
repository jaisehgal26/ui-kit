'use client'
import { usePathname } from 'next/navigation'
import Link from './link'

/* The tabs in the top bar. They know which page is open. */
export default function Tabs({ links }) {
  const path = usePathname()
  return links.map(([href, name]) => <Link key={href} className="tab max-sm:flex-1 max-sm:px-1 max-sm:text-[0.8125rem]" href={href} aria-current={path.startsWith(href) ? 'page' : undefined}>{name}</Link>)
}
