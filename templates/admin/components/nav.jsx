'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from './icons'

/* A link is current on its own page and on the pages below it. */
export const useCurrent = () => {
  const path = usePathname()
  return (href) => (href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`)) ? 'page' : undefined
}

export function Nav({ groups }) {
  const current = useCurrent()
  return groups.map(({ title, links }) => (
    <ul className="menu sm bg-transparent p-0 shadow-none" key={title ?? 'main'}>
      {title && <li className="menu-title side-word">{title}</li>}
      {links.map(([href, name, icon, count]) => (
        <li key={href}>
          <Link href={href} aria-current={current(href)} title={name}>
            <Icon name={icon} />
            <span className="side-word">{name}</span>
            {count > 0 && <span className="side-word ms-auto text-xs text-muted tabular-nums">{count}</span>}
          </Link>
        </li>
      ))}
    </ul>
  ))
}

export function Dock({ links }) {
  const current = useCurrent()
  return links.map(([href, name, icon]) => (
    <Link href={href} aria-current={current(href)} key={href}><Icon name={icon} />{name}</Link>
  ))
}
