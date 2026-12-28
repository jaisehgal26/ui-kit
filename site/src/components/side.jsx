'use client'
import { usePathname } from 'next/navigation'
import { Fragment, useEffect, useRef } from 'react'
import Link from './link'

const Items = ({ links, path }) => links.map(([href, name, group], i) => (
  <Fragment key={href}>
    {group && group !== links[i - 1]?.[2] && <li className="menu-title mt-3">{group}</li>}
    <li><Link href={href} aria-current={href === path ? 'page' : undefined}>{name}</Link></li>
  </Fragment>
))

/* The list beside the page. It stays while the page changes, and moves only to show the open page. */
export function Side({ links, label }) {
  const path = usePathname()
  const list = useRef(null)
  useEffect(() => {
    const current = list.current.querySelector('[aria-current=page]')
    if (!current) return
    const [item, box] = [current.getBoundingClientRect(), list.current.getBoundingClientRect()]
    if (item.top < box.top || item.bottom > box.bottom) list.current.scrollTop += item.top - box.top - list.current.clientHeight / 2
  }, [path])
  return (
    <nav ref={list} className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pt-2 pb-8 max-lg:hidden" aria-label={label}>
      <ul className="side menu bg-transparent p-0 shadow-none"><Items links={links} path={path} /></ul>
    </nav>
  )
}

/* The same list in a menu, for phones */
export function PageMenu({ links, label }) {
  const path = usePathname()
  return (
    <div className="mb-4 lg:hidden">
      <button className="btn sm" popoverTarget="pages">{label}: {links.find(([href]) => href === path)?.[1]}<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg></button>
      <ul className="dropdown menu max-h-[60dvh] flex-nowrap overflow-y-auto" id="pages" popover="auto"><Items links={links} path={path} /></ul>
    </div>
  )
}
