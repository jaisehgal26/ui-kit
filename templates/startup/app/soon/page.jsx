import Link from 'next/link'
import { Logo } from '@/components/icons'
import { Sent } from '@/components/parts'

export const metadata = { title: 'Coming soon' }

const until = '2027-09-01T17:00:00Z'

export default function Soon() {
  return (
    <main className="stage grid min-h-dvh grid-rows-[auto_1fr_auto] px-5 py-6 sm:px-12 sm:py-10" data-mode="dark">
      <Link className="flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight" href="/"><Logo />Understudy</Link>
      <div className="max-w-5xl self-center py-16">
        <h1 className="text-5xl sm:text-8xl">Understudy for theaters. About time.</h1>
        <p className="mt-7 max-w-[48ch] text-lg text-muted sm:text-xl">For actors, crew and the person who works the follow spot. The curtain goes up on September 1.</p>
        <div className="mt-9 max-w-md">
          <form className="flex gap-2 max-sm:flex-col" data-form><input className="input lg flex-1" type="email" name="email" placeholder="Your email" aria-label="Your email" autoComplete="email" required /><button className="btn neutral lg">Tell me</button></form>
          <Sent title="You are on the list" text={<>One email to <span className="text-ink" data-say="email" />, on September 1.</>} />
        </div>
      </div>
      <div className="countdown plain lg" role="timer" aria-label="Time left" data-until={until}>{['days', 'hours', 'minutes', 'seconds'].map((unit) => <div key={unit}><span data-unit={unit}>00</span>{unit}</div>)}</div>
    </main>
  )
}
