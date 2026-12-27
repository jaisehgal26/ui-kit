'use client'
import { Icon } from '@/components/icons'

export default function Error({ reset }) {
  return (
    <div className="tile grid min-h-[70dvh] place-items-center p-6">
      <div className="empty danger max-w-md">
        <Icon name="help" />
        <h1 className="empty-title">This page did not load</h1>
        <p>Your work is safe. Check your connection, then try again.</p>
        <button className="btn primary" onClick={reset}>Try again</button>
      </div>
    </div>
  )
}
