import { SignUp } from '@/components/shared'
import { Clip } from '@/components/sound'

export const metadata = { title: 'Newsletter' }

export default function Newsletter() {
  return (
    <div className="mx-auto grid max-w-[84rem] items-start gap-x-20 gap-y-14 px-5 pt-12 sm:px-8 lg:grid-cols-2">
      <section className="lg:sticky lg:top-12">
        <h1 className="text-5xl leading-[0.98] font-semibold tracking-[-0.035em] sm:text-7xl">One sound, every second Sunday</h1>
        <p className="read mt-5 mb-8 max-w-[42ch] text-lg text-muted">A short letter with a sound to listen for that week, and where to stand. It takes three minutes to read and it never sells anything.</p>
        <SignUp id="email" />
        <p className="mt-4 text-sm text-muted">Every letter has a link to stop. We use your address for nothing else.</p>
      </section>
      <section className="rounded-3xl bg-page p-6 sm:p-10" aria-labelledby="last-letter">
        <h2 className="text-2xl font-semibold tracking-tight" id="last-letter">The last letter</h2>
        <p className="mt-1 text-sm text-muted">Sunday, March 7</p>
        <div className="reading mt-6">
          <div><p>This week, find a drip.</p><p>A tap will do, or a gutter, or the one place in the station where the roof has never been right. Stand close enough to hear it land.</p></div>
          <Clip sound="drop" topic="deep" />
          <p>You will probably hear a plink, and you will probably think it is the splash. It is not. It is a tiny bubble under the water, ringing like a bell for about as long as you can blink.</p>
          <p>If it goes tock, it is landing on something hard. If it makes no sound at all, somebody has left soap in the sink.</p>
          <p>Write and tell me which one you got.</p>
          <p>Wren</p>
        </div>
      </section>
    </div>
  )
}
