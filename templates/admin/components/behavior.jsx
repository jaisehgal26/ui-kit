'use client'
import { useEffect } from 'react'

/* Loads after React is ready, so the scripts and React never change the page at the same time. */
export default function Behavior() {
  useEffect(() => {
    import('@/lib/app.js')
    import('@/ui-kit/charts.js')
  }, [])
  return null
}
