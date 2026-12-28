'use client'
import { useEffect, useState } from 'react'

/* "On this page". Marks the section you are reading. */
export default function Toc({ items }) {
  const [current, setCurrent] = useState()
  useEffect(() => {
    const seen = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) if (isIntersecting) setCurrent(target.id)
    }, { rootMargin: '-90px 0px -80%' })
    for (const [id] of items) seen.observe(document.getElementById(id))
    return () => seen.disconnect()
  }, [items])
  return (
    <nav className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pt-7 pb-8 text-sm max-xl:hidden" aria-label="On this page" data-toc="">
      <p className="mb-3 font-medium">On this page</p>
      <ul className="grid gap-2 text-muted">
        {items.map(([id, name]) => <li key={id}><a className="relative block transition-[padding] hover:text-ink aria-[current=true]:ps-4 aria-[current=true]:font-medium aria-[current=true]:text-primary-text" href={`#${id}`} aria-current={id === current ? 'true' : undefined}>{name}</a></li>)}
      </ul>
    </nav>
  )
}
