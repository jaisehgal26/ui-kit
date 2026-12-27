'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Nav({ links, exact, className }) {
  const path = usePathname()
  return links.map(([href, name]) => <Link className={className} href={href} aria-current={(exact ? path === href : path.startsWith(href)) ? 'page' : undefined} key={href}>{name}</Link>)
}
