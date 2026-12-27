'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from './icons'

/* A link is current on its own page and on the pages below it. */
export function Links({ links, icons }) {
  const path = usePathname()
  const current = (href) => ((href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`)) ? 'page' : undefined)
  return links.map(([href, name, icon]) => <Link href={href} aria-current={current(href)} key={href}>{icons && <Icon name={icon} />}{name}</Link>)
}
