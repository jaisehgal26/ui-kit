'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const pages = [['/account', 'Profile'], ['/account/security', 'Security']]

export function AccountMenu() {
  const path = usePathname()
  return <nav aria-label="Account"><ul className="flex gap-1">{pages.map(([href, name]) => <li key={href}><Link className="btn ghost aria-[current]:bg-hover" href={href} aria-current={path === href ? 'page' : undefined}>{name}</Link></li>)}</ul></nav>
}
