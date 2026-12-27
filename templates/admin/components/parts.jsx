import Link from 'next/link'
import { initials } from '@/lib/format'
import { Dots, Icon } from './icons'

/* The top of every page: a title, a line of context and the main actions. */
export function PageHead({ title, text, back, children }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 px-5 pt-6 pb-6 sm:px-8 sm:pt-8">
      <div className="min-w-0">
        {back && (
          <Link className="mb-2 inline-flex items-center gap-1 text-sm text-muted hover:text-ink" href={back[0]}>
            <Icon name="left" className="size-3.5" />
            {back[1]}
          </Link>
        )}
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        {text && <p className="mt-1.5 max-w-[65ch] text-muted">{text}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </header>
  )
}

/* A part of the sheet, set apart by a hairline. */
export function Section({ title, text, action, className = '', children }) {
  return (
    <section className={`min-w-0 border-t border-line px-5 py-6 sm:px-8 ${className}`}>
      {title && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
            {text && <p className="mt-0.5 text-sm text-muted">{text}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

export function Badge({ color = '', children, ...rest }) {
  return <span className={`badge ${color} dot whitespace-nowrap`} {...rest}>{children}</span>
}

export function Avatar({ person, size = '' }) {
  return <span className={`avatar ${person.color} ${size} ${person.online ? 'online' : ''}`} aria-hidden="true">{initials(person.name)}</span>
}

export function Person({ person, text, href }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar person={person} />
      <div className="min-w-0">
        {href ? <Link className="font-medium hover:underline" href={href}>{person.name}</Link> : <p className="font-medium">{person.name}</p>}
        {text && <p className="truncate text-sm text-muted">{text}</p>}
      </div>
    </div>
  )
}

export function Photo({ product, className = 'size-11' }) {
  return <img className={`shrink-0 rounded-xl object-cover ${className}`} src={`/photos/${product.id}.svg`} alt="" width="640" height="480" />
}

/* Three dots that open a menu. `items` are <li> elements. */
export function More({ id, label, children }) {
  return (
    <>
      <button className="btn icon ghost sm" popoverTarget={id} aria-label={label}><Dots /></button>
      <ul className="dropdown end menu" id={id} popover="auto">{children}</ul>
    </>
  )
}

export function Dialog({ id, title, text, size = 'sm', children }) {
  return (
    <dialog className={`modal ${size}`} id={id} closedby="any" aria-labelledby={`${id}-title`}>
      <h2 className="modal-title" id={`${id}-title`}>{title}</h2>
      {text && <p className="mt-2 text-muted">{text}</p>}
      {children}
    </dialog>
  )
}

export function Facts({ items }) {
  return (
    <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2.5 text-sm">
      {items.map(([name, value]) => (
        <div className="contents" key={name}>
          <dt className="text-muted">{name}</dt>
          <dd className="text-end tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

/* One number with its name. Use a few at most, in a row. */
export function Figure({ name, value, note }) {
  return (
    <div>
      <dt className="text-sm text-muted">{name}</dt>
      <dd className="mt-1 text-2xl font-semibold tracking-tight">{value}</dd>
      {note && <dd className="mt-0.5 text-sm text-muted">{note}</dd>}
    </div>
  )
}
