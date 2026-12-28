import Link from 'next/link'
import { Brand } from '@/components/brand'
import { Theme } from '@/components/theme'
import { Engine, Passing, Valley } from '@/components/view'
import { trip } from '@/data/account'
import { designs, screens, site } from '@/data/site'

/* Small pictures of the four designs */
const Line = ({ className = '' }) => <i className={`block h-2 rounded-full bg-current opacity-20 ${className}`} />
const MiniForm = () => <div className="grid gap-2.5"><span className="font-display text-xl">Good evening</span><Line className="mb-2 w-4/5" /><i className="block h-8 rounded-field shadow-[inset_0_0_0_1px_var(--ui-edge)]" /><i className="block h-8 rounded-field shadow-[inset_0_0_0_1px_var(--ui-edge)]" /><i className="block h-8 rounded-full bg-primary" /></div>
const pictures = {
  ticket: <div className="grid h-full place-items-center p-6"><div className="flex w-full max-w-sm drop-shadow-xl"><div className="flex-1 rounded-s-xl bg-raised p-6"><MiniForm /></div><div className="deep grid w-28 content-between rounded-e-xl border-s-2 border-dashed border-white/50 p-4"><div className="grid gap-2 font-display"><span>{trip.from}</span><span>{trip.to}</span></div><div className="bars !h-8" /></div></div></div>,
  window: <div className="grid h-full grid-cols-[1fr_1.1fr]"><div className="grid content-center p-6"><MiniForm /></div><div className="deep p-5"><div className="h-full overflow-hidden rounded-[1.75rem] shadow-[0_0_0_5px_var(--ui-accent)]"><Passing /></div></div></div>,
  poster: <div className="relative h-full"><Valley /><div className="card absolute bottom-5 left-5 w-44 p-5"><MiniForm /></div></div>,
  stations: <div className="grid h-full content-center gap-7 p-8"><div className="border-b-2 border-line"><Engine /></div><span className="font-display text-4xl leading-none">What is your email?</span><i className="block h-9 max-w-60 rounded-field shadow-[inset_0_0_0_1px_var(--ui-edge)]" /></div>,
}

export default function Home() {
  return (
    <div className="mx-auto max-w-[76rem] px-5 py-5 sm:px-8 sm:py-8">
      <header className="flex items-center justify-between"><Brand /><Theme /></header>
      <main id="content">
        <h1 className="mt-16 max-w-[16ch] text-5xl sm:mt-24 sm:text-7xl">Four ways to come on board</h1>
        <p className="mt-6 max-w-[54ch] text-lg text-muted">{site.name} runs night trains, and this is how people sign in. Each design has the same six screens. Choose one and delete the others.</p>
        <ul className="mt-16 grid gap-x-10 gap-y-16 lg:grid-cols-2">
          {designs.map((d) => (
            <li key={d.id}>
              <Link className="relative block h-80 overflow-hidden rounded-card bg-page shadow-[0_0_0_1px_var(--ui-line)] transition-transform duration-300 hover:scale-[1.01]" href={`/${d.id}/sign-in`}><span className="sr-only">{d.name}: sign in</span><div className="h-full" aria-hidden="true">{pictures[d.id]}</div></Link>
              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-4"><h2 className="text-3xl">{d.name}</h2><p className="text-muted">{d.kind}</p></div>
              <p className="mt-2 max-w-[50ch] text-muted">{d.text}</p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">{screens.map(([id, name]) => <li key={id}><Link className="link" href={`/${d.id}/${id}`}>{name}</Link></li>)}</ul>
            </li>
          ))}
        </ul>
        <section className="mt-24 border-t border-line pt-10 pb-20">
          <h2 className="text-3xl">Once you are signed in</h2>
          <p className="mt-3 max-w-[54ch] text-muted">Two account pages, and two for when something went wrong.</p>
          <div className="mt-6 flex flex-wrap gap-2"><Link className="btn" href="/account">Your account</Link><Link className="btn" href="/account/security">Security</Link><Link className="btn" href="/expired">Old link</Link></div>
        </section>
      </main>
    </div>
  )
}
