/* The frame around every page: the bar on top, and the bar for phones. */
import Link from 'next/link'
import { dashboards, me, store, tools } from '@/data/store'
import { Icon, Logo } from './icons'
import { Links } from './nav'

const themes = ['wine', 'royal', 'emerald', 'amethyst', 'peacock', 'onyx']

function Theme() {
  return (
    <>
      <button className="btn icon ghost" popoverTarget="look" aria-label="Theme"><Icon name="drop" className="size-4.5" /></button>
      <div className="dropdown end card w-72 gap-4" id="look" popover="auto">
        <div><p className="font-medium">{me.name}</p><p className="text-sm text-muted">{me.email}</p></div>
        <fieldset className="swatches" data-theme-pick>
          <legend className="sr-only">Theme</legend>
          {themes.map((name) => <label data-theme={name} key={name}><input type="radio" name="theme" value={name} />{name[0].toUpperCase() + name.slice(1)}</label>)}
        </fieldset>
        <div className="flex items-center justify-between gap-4 text-sm font-medium"><span aria-hidden="true">Day or night</span><fieldset className="daynight" data-theme-pick><legend className="sr-only">Brightness</legend><label><input type="radio" name="mode" value="light" />Light</label><label><input type="radio" name="mode" value="dark" />Dark</label></fieldset></div>
      </div>
    </>
  )
}

export function Shell({ children }) {
  return (
    <>
      <a className="btn primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#content">Skip to the page</a>
      <header className="sticky top-0 z-30 border-b border-line bg-surface" data-topbar>
        <div className="mx-auto flex h-16 max-w-[84rem] items-center gap-6 px-5 sm:px-8">
          <Link className="flex items-center gap-2.5 text-lg font-semibold tracking-tight" href="/"><Logo className="size-8" />{store.name}</Link>
          <nav className="topnav max-lg:hidden" aria-label="Dashboards"><Links links={dashboards} /></nav>
          <nav className="topnav ms-auto max-sm:hidden" aria-label="Tools"><Links links={tools} /></nav>
          <div className="max-sm:ms-auto"><Theme /></div>
        </div>
      </header>
      <main id="content" className="mx-auto max-w-[84rem] px-5 pb-28 sm:px-8 lg:pb-20">{children}</main>
      <nav className="dock glass fixed inset-x-3 bottom-3 z-30 lg:hidden" aria-label="Shortcuts"><Links links={[...dashboards, ['/charts', 'Charts', 'chart']]} icons /></nav>
    </>
  )
}
