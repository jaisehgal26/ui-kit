import { themes } from '@jaisehgal26/ui-kit/docs'
import Carat from './carat'
import Link from './link'
import Tabs from './tabs'

const tabs = [['/docs/', 'Docs'], ['/components/', 'Components'], ['/charts/', 'Charts'], ['/templates/', 'Templates'], ['/mcp/', 'MCP']]

/* The top bar. It is part of the layout, so it stays while the page under it changes. */
export default function Header() {
  return (
    <>
      <a href="#main" className="btn primary sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50">Skip to content</a>
      <header className="sticky top-0 z-30 px-3 pt-3">
        <div className="glass mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-[1.75rem] p-2 pl-4">
          <Link href="/" className="flex items-center gap-2.5 font-semibold"><Carat pose="head" className="size-9" />UI Kit</Link>
          <nav className="tabs max-md:order-last max-md:w-full" aria-label="Main"><Tabs links={tabs} /></nav>
          <div className="flex items-center gap-2">
            <fieldset className="daynight" data-reveal="">
              <legend className="sr-only">Brightness</legend>
              <label><input type="radio" name="choice-mode" value="light" suppressHydrationWarning />Light</label>
              <label><input type="radio" name="choice-mode" value="dark" suppressHydrationWarning />Dark</label>
            </fieldset>
            {/* Right from the first paint, before the rest of the page loads */}
            <script dangerouslySetInnerHTML={{ __html: 'document.querySelector(`[name=choice-mode][value=${document.documentElement.dataset.mode}]`).checked = true' }} />
            <button className="btn sm" popoverTarget="appearance">
              <svg className="size-4.5" viewBox="0 0 24 24" aria-hidden="true"><path className="fill-primary" d="M6 3h12l5 7-11 12L1 10z" /><path fill="#fff" fillOpacity=".45" d="M6 3 1 10h7zM12 3 8 10h8z" /><path fill="#fff" fillOpacity=".2" d="M18 3l-2 7h7zM8 10l4 12L1 10z" /></svg>
              Theme
            </button>
            <div className="dropdown end card w-80 gap-3 bg-raised p-3" id="appearance" popover="auto">
              <fieldset className="swatches" data-reveal="">
                <legend className="sr-only">Theme</legend>
                {themes.map(([name]) => <label key={name} className="capitalize" data-theme={name}><input type="radio" name="choice-theme" value={name} />{name}</label>)}
              </fieldset>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
