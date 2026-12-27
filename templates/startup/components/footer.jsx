import Link from 'next/link'
import { footer, legal, site } from '@/data/site'
import { Logo } from './icons'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-[80rem] gap-x-12 gap-y-10 px-5 py-14 sm:px-8 md:grid-cols-[1.6fr_repeat(3,1fr)]">
        <div>
          <Link className="flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight" href="/"><Logo />{site.name}</Link>
          <p className="mt-4 max-w-xs text-muted">Cover for restaurants, hotels and clinics, found by text message.</p>
          <p className="mt-4"><a className="link" href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
        {footer.map(([title, links]) => (
          <nav aria-label={title} key={title}>
            <h2 className="mb-3 font-sans text-sm font-medium tracking-normal text-muted">{title}</h2>
            <ul>{links.map(([href, name]) => <li key={href}><Link className="inline-block py-1.5 hover:underline hover:underline-offset-4" href={href}>{name}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto flex max-w-[80rem] flex-wrap gap-x-6 gap-y-2 px-5 pb-10 text-sm text-muted sm:px-8">
        <span>© 2027 {site.name}</span>
        {legal.map(([href, name]) => <Link className="hover:underline" href={href} key={href}>{name}</Link>)}
      </div>
    </footer>
  )
}
