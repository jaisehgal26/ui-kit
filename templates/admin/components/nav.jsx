'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from './icons'

/* A link is current on its own page and on the pages below it. */
export const useCurrent = () => {
  const path = usePathname()
  return (href) => (href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`)) ? 'page' : undefined
}

/* The pill in the middle. Each word stands for a group of pages. */
export function Areas({ areas }) {
  const current = useCurrent()
  return areas.map(({ title, links }) => {
    const here = links.some(([href]) => current(href))
    const count = links.reduce((all, [, , , n = 0]) => all + n, 0)
    return <Link href={links[0][0]} aria-current={here ? 'true' : undefined} key={title}>{title}{count > 0 && <span className="count">{count}<span className="sr-only"> waiting</span></span>}</Link>
  })
}

/* The pages of the group you are in. */
export function Pages({ areas }) {
  const current = useCurrent()
  const area = areas.find(({ links }) => links.some(([href]) => current(href))) ?? areas[0]
  return area.links.map(([href, name, , count]) => <Link href={href} aria-current={current(href)} key={href}>{name}{count > 0 && <span className="count">{count}</span>}</Link>)
}

export function Nav({ areas }) {
  const current = useCurrent()
  return areas.map(({ title, links }) => (
    <ul className="menu bg-transparent p-0 shadow-none" key={title}>
      <li className="menu-title">{title}</li>
      {links.map(([href, name, icon, count]) => <li key={href}><Link href={href} aria-current={current(href)}><Icon name={icon} />{name}{count > 0 && <span className="ms-auto text-xs text-muted tabular-nums">{count}</span>}</Link></li>)}
    </ul>
  ))
}

export function Dock({ links }) {
  const current = useCurrent()
  return links.map(([href, name, icon]) => (
    <Link href={href} aria-current={current(href)} key={href}><Icon name={icon} />{name}</Link>
  ))
}
