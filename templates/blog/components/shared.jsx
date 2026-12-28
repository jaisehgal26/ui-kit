import Link from 'next/link'
import { Icon } from './icons'
import { site } from '@/data/site'

const themes = ['wine', 'royal', 'emerald', 'amethyst', 'peacock', 'onyx']
const pages = [['Topics', '/topics'], ['Archive', '/archive'], ['Notebook', '/notebook'], ['About', '/about'], ['Newsletter', '/newsletter']]

export function Mark({ className = 'h-5 w-8' }) {
  return <svg className={className} viewBox="0 0 32 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M2 16h5M11 10h9M24 4h6" /><path d="M11 17h3M24 14h2" opacity="0.5" /></svg>
}

/* Theme, brightness and text size */
export function Look() {
  return (
    <>
      <button className="btn icon ghost" type="button" popoverTarget="look" aria-label="Theme and text size"><Icon name="drop" className="size-4.5" /></button>
      <div className="dropdown end card w-72 gap-4" id="look" popover="auto">
        <fieldset className="swatches" data-pick="theme"><legend className="sr-only">Theme</legend>{themes.map((name) => <label data-theme={name} key={name}><input type="radio" name="theme" value={name} />{name[0].toUpperCase() + name.slice(1)}</label>)}</fieldset>
        <div className="flex items-center justify-between gap-4 text-sm font-medium"><span aria-hidden="true">Day or night</span><fieldset className="daynight" data-pick="mode"><legend className="sr-only">Brightness</legend><label><input type="radio" name="mode" value="light" />Light</label><label><input type="radio" name="mode" value="dark" />Dark</label></fieldset></div>
        <fieldset data-pick="text"><legend className="mb-2 text-sm font-medium">Text size</legend><div className="tabs w-full">{['Small', 'Normal', 'Large'].map((size) => <label className="tab" key={size}><input type="radio" name="text" value={size.toLowerCase()} />{size}</label>)}</div></fieldset>
      </div>
    </>
  )
}

export function Header() {
  return (
    <header className="mx-auto flex max-w-[84rem] items-center gap-2 px-5 py-4 sm:px-8">
      <Link className="me-auto flex items-center gap-2.5 text-2xl font-semibold tracking-tight" href="/"><Mark className="h-5 w-8 text-primary-text" />{site.name}</Link>
      <nav className="me-2 flex max-md:hidden" aria-label="Main" data-nav>{pages.map(([name, href]) => <Link className="toplink" href={href} key={href}>{name}</Link>)}</nav>
      <Link className="btn icon ghost" href="/search" aria-label="Search"><Icon name="search" className="size-4.5" /></Link>
      <Link className="btn icon ghost" href="/saved" aria-label="Saved articles"><Icon name="saved" className="size-4.5" /></Link>
      <Look />
      <button className="btn icon ghost md:hidden" type="button" popoverTarget="pages" aria-label="Menu"><Icon name="menu" className="size-4.5" /></button>
      <nav className="dropdown end menu w-56" id="pages" popover="auto" aria-label="All pages" data-nav>{pages.map(([name, href]) => <Link href={href} key={href}>{name}</Link>)}</nav>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="mx-auto mt-28 max-w-[84rem] px-5 text-sm text-muted sm:px-8">
      <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-5 border-t border-line py-10">
      <p>{site.about}</p>
      <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="More"><Link className="hover:text-ink" href="/archive">Archive</Link><Link className="hover:text-ink" href="/saved">Saved</Link><a className="hover:text-ink" href={`mailto:${site.email}`}>Email us</a><a className="hover:text-ink" href="/feed.xml">RSS</a></nav>
      </div>
    </footer>
  )
}

export function Save({ slug, className = 'btn icon ghost sm' }) {
  return <button className={`savebtn ${className}`} type="button" aria-pressed="false" aria-label="Save for later" data-save={slug}><Icon name="saved" /></button>
}

export function SignUp({ id }) {
  return (
    <form className="grid gap-4" data-signup>
      <div className="flex items-end gap-2 max-sm:flex-col max-sm:items-stretch">
        <label className="field flex-1" htmlFor={id}>Email<input className="input lg" id={id} name="email" type="email" required autoComplete="email" /></label>
        <button className="btn primary lg" type="submit">Sign up</button>
      </div>
    </form>
  )
}
