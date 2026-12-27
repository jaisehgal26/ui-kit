import Link from 'next/link'

export const initials = (name) => name.split(' ').map((part) => part[0]).slice(0, 2).join('')

export function Wrap({ className = '', ...rest }) {
  return <div className={`mx-auto max-w-[80rem] px-5 sm:px-8 ${className}`} {...rest} />
}

export function PageHead({ title, text, children, className = '' }) {
  return (
    <Wrap className={`pt-16 pb-12 sm:pt-24 sm:pb-16 ${className}`}>
      <h1 className="max-w-[18ch] text-5xl sm:text-7xl">{title}</h1>
      {text && <p className="mt-6 max-w-[54ch] text-lg text-muted sm:text-xl">{text}</p>}
      {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
    </Wrap>
  )
}

/* Text on the left, something to look at on the right */
export function Scene({ title, text, children, id, flip }) {
  return (
    <section className="border-t border-line" id={id}>
      <Wrap className="grid items-center gap-x-20 gap-y-10 py-20 sm:py-28 lg:grid-cols-2">
        <div className={flip ? 'lg:order-1' : ''}>
          <h2 className="max-w-[16ch] text-4xl sm:text-5xl">{title}</h2>
          <div className="mt-5 grid max-w-[46ch] gap-4 text-lg text-muted">{typeof text === 'string' ? <p>{text}</p> : text}</div>
        </div>
        <div className="min-w-0">{children}</div>
      </Wrap>
    </section>
  )
}

/* items: [left, right]. Dots join the two. */
export function Cast({ items, className = '' }) {
  return <ul className={`cast ${className}`}>{items.map(([left, right], i) => <li key={i}><span>{left}</span><i className="dots" /><span className="font-medium">{right}</span></li>)}</ul>
}

export function Quote({ text, name, role, href }) {
  return (
    <figure className="max-w-[56rem]">
      <blockquote className="font-display text-3xl leading-[1.2] font-medium tracking-tight text-balance sm:text-[2.75rem]">“{text}”</blockquote>
      <figcaption className="mt-7"><span className="font-medium">{name}</span><span className="block text-muted">{role}</span>{href && <Link className="link mt-3 inline-block" href={href}>Read the story</Link>}</figcaption>
    </figure>
  )
}

/* The last thing on a page */
export function Curtain({ title, text }) {
  return (
    <section className="stage" data-mode="dark">
      <Wrap className="flex flex-wrap items-end justify-between gap-x-16 gap-y-10 py-24 sm:py-32">
        <div>
          <h2 className="max-w-[14ch] text-5xl sm:text-7xl">{title}</h2>
          {text && <p className="mt-6 max-w-[44ch] text-lg text-muted">{text}</p>}
        </div>
        <div className="flex flex-wrap gap-3"><Link className="btn neutral xl" href="/start">Start free</Link><Link className="btn ghost xl" href="/contact">Talk to us</Link></div>
      </Wrap>
    </section>
  )
}

/* A form that shows children when it is sent. Your turn: send it to your server in lib/app.js. */
export function Sent({ title, text, children }) {
  return <div className="grid justify-items-start gap-3" data-sent tabIndex={-1} hidden><h2 className="text-3xl">{title}</h2><p className="text-muted">{text}</p>{children}</div>
}
