import { Brand } from '@/components/brand'
import { Theme } from '@/components/theme'
import { Passing } from '@/components/view'

/* Split: the form on the left, the window of your compartment on the right */
export default function Layout({ children }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="grid grid-rows-[auto_1fr] gap-8 px-5 py-5 sm:px-10 sm:py-8">
        <header className="flex items-center justify-between"><Brand /><Theme /></header>
        <main id="content" className="grid place-items-center pb-10">{children}</main>
      </div>
      <aside className="deep grid grid-rows-[1fr_auto] gap-4 p-4 max-lg:order-first max-lg:h-60 sm:p-8 lg:sticky lg:top-0 lg:h-dvh lg:p-12" data-picture>
        <div className="min-h-0 rounded-[2rem] p-2 shadow-[inset_0_0_0_1px_#ffffff30,0_20px_50px_#0006] lg:rounded-[3.5rem] lg:p-3" style={{ background: 'color-mix(in oklab, var(--ui-accent) 85%, #000)' }}><div className="h-full overflow-hidden rounded-[1.5rem] lg:rounded-[2.875rem]"><Passing /></div></div>
        <div className="flex items-center justify-between gap-4 text-sm max-lg:hidden"><p className="text-muted">Next stop: Venice, 7:15 am</p><button className="btn sm ghost" type="button" data-still-button aria-pressed="false">Stop the train</button></div>
      </aside>
    </div>
  )
}
