'use client'
import NextLink from 'next/link'
import { useState } from 'react'

/* Loads the next page when you point at a link. The side lists have 90 links, too many to load them all. */
export default function Link(props) {
  const [near, setNear] = useState(false)
  const load = () => setNear(true)
  return <NextLink prefetch={near ? null : false} onPointerEnter={load} onTouchStart={load} onFocus={load} {...props} />
}
