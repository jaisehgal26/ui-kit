'use client'
/* What every dashboard needs: links between its pages, the theme button, a dialog. */
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icon } from './icons'
import { deskOf } from '@/data/desks'

const themes = ['wine', 'royal', 'emerald', 'amethyst', 'peacock', 'onyx']
const icons = { Month: 'month', Spending: 'list', Goals: 'jar' }

export function Pages({ desk, className = '', withIcons, plain }) {
  const path = usePathname()
  return (
    <nav className={className} aria-label={deskOf(desk).name}>
      {deskOf(desk).pages.map(([name, href]) => <Link className={withIcons || plain ? undefined : 'tab'} href={href} aria-current={path === href ? 'page' : undefined} key={href}>{withIcons && <Icon name={icons[name]} />}{name}</Link>)}
    </nav>
  )
}

export function Look({ className = '', start }) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {!start && <Link className="btn icon ghost" href="/" aria-label="All six dashboards"><Icon name="grid" /></Link>}
      <button className="btn icon ghost" type="button" popoverTarget="look" aria-label="Theme"><Icon name="drop" className="size-4.5" /></button>
      <div className="dropdown end card w-72 gap-4 font-sans" id="look" popover="auto">
        <fieldset className="swatches" data-theme-pick>
          <legend className="sr-only">Theme</legend>
          {themes.map((name) => <label data-theme={name} key={name}><input type="radio" name="theme" value={name} />{name[0].toUpperCase() + name.slice(1)}</label>)}
        </fieldset>
        <div className="flex items-center justify-between gap-4 text-sm font-medium"><span aria-hidden="true">Day or night</span><fieldset className="daynight" data-theme-pick><legend className="sr-only">Brightness</legend><label><input type="radio" name="mode" value="light" />Light</label><label><input type="radio" name="mode" value="dark" />Dark</label></fieldset></div>
      </div>
    </div>
  )
}

export function Dialog({ id, title, children }) {
  return (
    <dialog className="modal sm" id={id} aria-labelledby={`${id}-title`} closedby="any">
      <div className="mb-4 flex items-start justify-between gap-4">
        <h2 className="modal-title" id={`${id}-title`}>{title}</h2>
        <button className="btn icon ghost sm -me-2 -mt-1" type="button" command="close" commandfor={id} aria-label="Close"><Icon name="close" /></button>
      </div>
      {children}
    </dialog>
  )
}
