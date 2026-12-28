'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { company, footer, menu, site } from '@/data/site'
import { Icon, Logo } from './icons'

const themes = ['wine', 'royal', 'emerald', 'amethyst', 'peacock', 'onyx']

function Theme() {
  return (
    <>
      <button className="btn icon ghost" popoverTarget="look" aria-label="Theme"><Icon name="drop" className="size-4.5" /></button>
      <div className="dropdown end card w-72 gap-4" id="look" popover="auto">
        <fieldset className="swatches" data-theme-pick>
          <legend className="sr-only">Theme</legend>
          {themes.map((name) => <label data-theme={name} key={name}><input type="radio" name="theme" value={name} />{name[0].toUpperCase() + name.slice(1)}</label>)}
        </fieldset>
        <div className="flex items-center justify-between gap-4 text-sm font-medium"><span aria-hidden="true">Day or night</span><fieldset className="daynight" data-theme-pick><legend className="sr-only">Brightness</legend><label><input type="radio" name="mode" value="light" />Light</label><label><input type="radio" name="mode" value="dark" />Dark</label></fieldset></div>
      </div>
    </>
  )
}

/* On the first home page the header is part of the stage. */
export function Header() {
  const path = usePathname()
  const stage = path === '/'
  const current = (href) => (path === href || path.startsWith(`${href}/`) ? 'page' : undefined)
  return (
    <header className={stage ? 'stage' : 'border-b border-line'} data-mode={stage ? 'dark' : undefined}>
      <div className="mx-auto flex h-18 max-w-[80rem] items-center gap-1 px-5 sm:px-8">
        <Link className="me-6 flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight" href="/"><Logo />{site.name}</Link>
        <nav className="flex items-center gap-1 max-lg:hidden" aria-label="Main">
          {menu.map(([href, name]) => <Link className="btn ghost aria-[current]:underline aria-[current]:decoration-2 aria-[current]:underline-offset-8" href={href} aria-current={current(href)} key={href}>{name}</Link>)}
          <button className="btn ghost" popoverTarget="company">Company<Icon name="down" className="size-3.5" /></button>
          <ul className="dropdown menu w-72" id="company" popover="auto">
            {company.map(([href, name, text]) => <li key={href}><Link className="h-auto py-2" href={href} aria-current={current(href)}><span><span className="block font-medium">{name}</span><span className="block text-sm text-muted">{text}</span></span></Link></li>)}
          </ul>
        </nav>
        <div className="ms-auto flex items-center gap-1.5">
          <Theme />
          <Link className={`btn max-sm:hidden ${stage ? 'neutral' : 'primary'}`} href="/start">Start free</Link>
          <button className="btn icon ghost lg:hidden" command="show-modal" commandfor="menu" aria-label="Menu"><Icon name="menu" className="size-5" /></button>
        </div>
      </div>
      <dialog className="drawer sm" id="menu" closedby="any" aria-label="Menu">
        <div className="flex items-center justify-between"><span className="font-display text-xl font-semibold">{site.name}</span><button className="btn icon ghost" command="close" commandfor="menu" aria-label="Close"><Icon name="close" /></button></div>
        <nav className="grid gap-6" aria-label="All pages">
          {footer.map(([title, links]) => (
            <div key={title}><p className="mb-1 text-sm text-muted">{title}</p><ul>{links.map(([href, name]) => <li key={href}><Link className="block py-2 text-lg font-medium" href={href} aria-current={path === href ? 'page' : undefined}>{name}</Link></li>)}</ul></div>
          ))}
        </nav>
        <Link className="btn primary lg" href="/start">Start free</Link>
      </dialog>
    </header>
  )
}
