import Link from 'next/link'
import { Icon } from './icons'
import { site, versions } from '@/data/site'
import { groupsIn } from '@/lib/pages'

const themes = ['wine', 'royal', 'emerald', 'amethyst', 'peacock', 'onyx']
const places = [['Guides', '/guides/start', '/guides'], ['Reference', '/reference', '/reference'], ['Examples', '/examples', '/examples'], ['Playground', '/playground', '/playground']]

/* Two threads over two */
export function Mark({ className = 'size-6' }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path fill="var(--ui-accent)" d="M0 4h5v5H0zM12 4h12v5H12zM0 15h12v5H0zM19 15h5v5h-5z" /><path fill="var(--ui-primary-text)" d="M5 0h6v13H5zM5 21h6v3H5zM13 0h6v3h-6zM13 11h6v13h-6z" /></svg>
}

/* Theme and brightness */
function Look() {
  return (
    <>
      <button className="btn icon ghost" type="button" popoverTarget="look" aria-label="Theme"><Icon name="drop" className="size-4.5" /></button>
      <div className="dropdown end card w-72 gap-4" id="look" popover="auto">
        <fieldset className="swatches" data-pick="theme"><legend className="sr-only">Theme</legend>{themes.map((name) => <label data-theme={name} key={name}><input type="radio" name="theme" value={name} />{name[0].toUpperCase() + name.slice(1)}</label>)}</fieldset>
        <div className="flex items-center justify-between gap-4 text-sm font-medium"><span aria-hidden="true">Day or night</span><fieldset className="daynight" data-pick="mode"><legend className="sr-only">Brightness</legend><label><input type="radio" name="mode" value="light" />Light</label><label><input type="radio" name="mode" value="dark" />Dark</label></fieldset></div>
      </div>
    </>
  )
}
function Version() {
  return (
    <>
      <button className="btn ghost sm" type="button" popoverTarget="version"><span className="sr-only">Version </span><span data-version>{site.version}</span><span className="sr-only">, choose another</span><Icon name="down" /></button>
      <ul className="dropdown end menu w-64" id="version" popover="auto">{versions.slice(0, 2).map((one) => <li key={one.name}><Link href={one.href} data-major={one.name[0]}>Version {one.name}</Link></li>)}<li><Link href="/versions">All versions</Link></li><li><Link href="/changelog">Changelog</Link></li></ul>
    </>
  )
}

export function Header() {
  return (
    <header className="topbar">
      <button className="btn icon ghost xl:hidden" type="button" command="show-modal" commandfor="pages" aria-label="Menu"><Icon name="menu" className="size-4.5" /></button>
      <Link className="flex items-center gap-2.5 text-xl font-bold tracking-tight" href="/"><Mark />{site.name}</Link>
      <Version />
      <nav className="ms-4 flex gap-1 max-lg:hidden" aria-label="Main">{places.map(([name, href, area]) => <Link className="toplink" href={href} data-area={area} key={href}>{name}</Link>)}</nav>
      <button className="searchbar" type="button" command="show-modal" commandfor="search"><Icon name="search" /><span className="max-sm:sr-only">Search</span><kbd className="kbd max-sm:hidden" data-shortcut-name>Ctrl K</kbd></button>
      <Look />
    </header>
  )
}

export function Sidebar({ section = 'guides' }) {
  const lists = section === 'v2' ? groupsIn('v2') : [...groupsIn('guides'), ...groupsIn('reference')]
  return lists.map(([group, pages]) => (
    <section key={group}>
      <h2>{group}</h2>
      <ul>{pages.map((page) => <li key={page.href}><Link href={page.href}>{page.title}</Link></li>)}</ul>
    </section>
  ))
}

/* The menu for small screens and the search box. One of each on every page. */
export function Panels({ section }) {
  return (
    <>
      <dialog className="drawer left" id="pages" aria-label="All pages">
        <div className="flex items-center justify-between"><Link className="flex items-center gap-2.5 text-xl font-bold" href="/"><Mark />{site.name}</Link><button className="btn icon ghost" type="button" command="close" commandfor="pages" aria-label="Close"><Icon name="close" /></button></div>
        <nav className="sidenav" aria-label="All pages" data-nav><section><ul>{places.slice(1).map(([name, href]) => <li key={href}><Link href={href}>{name}</Link></li>)}<li><Link href="/changelog">Changelog</Link></li></ul></section><Sidebar section={section} /></nav>
      </dialog>
      <dialog className="command" id="search" data-shortcut="k" aria-label="Search" data-search data-go="/search-index.js">
        <input type="text" role="combobox" aria-expanded="true" aria-controls="found" aria-label="Search the docs" placeholder="Search the docs" autoComplete="off" data-query />
        <div role="listbox" id="found" aria-label="Results"><p data-empty hidden>Nothing found.</p></div>
      </dialog>
    </>
  )
}

export function Footer() {
  return (
    <footer className="mx-auto mt-24 flex max-w-[90rem] flex-wrap items-baseline justify-between gap-x-10 gap-y-4 px-5 py-10 text-sm text-muted sm:px-8">
      <p>{site.about}</p>
      <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="More"><Link className="hover:text-ink" href="/versions">Versions</Link><Link className="hover:text-ink" href="/changelog">Changelog</Link><a className="hover:text-ink" href="/llms.txt">For AI tools</a></nav>
    </footer>
  )
}
