import Link from 'next/link'
import { Cast, Sent, Wrap } from '@/components/parts'
import { site } from '@/data/site'

export const metadata = { title: 'Contact' }

export default function Contact() {
  return (
    <Wrap className="grid gap-x-20 gap-y-14 py-16 sm:py-24 lg:grid-cols-2">
      <div>
        <h1 className="text-5xl sm:text-7xl">We pick up until midnight</h1>
        <p className="mt-6 max-w-[42ch] text-lg text-muted">Most trouble starts at five in the afternoon, so that is when most of us are here. Lena and Rui answer in English, Portuguese and German.</p>
        <Cast className="mt-10 max-w-lg" items={[['Phone', <a className="link" href={`tel:${site.phone.replaceAll(' ', '')}`} key="p">{site.phone}</a>], ['Email', <a className="link" href={`mailto:${site.email}`} key="e">{site.email}</a>], ['Press', <Link className="link" href="/press" key="r">Facts and logos</Link>], ['Trouble right now', <Link className="link" href="/status" key="s">Status page</Link>]]} />
        <address className="mt-10 grid gap-8 not-italic sm:grid-cols-2"><p><span className="font-medium">Lisbon</span><span className="block text-muted">Example Street 12<br />1200 Lisbon, Portugal</span></p><p><span className="font-medium">Copenhagen</span><span className="block text-muted">Example Street 4<br />1050 Copenhagen, Denmark</span></p></address>
      </div>
      <div className="card h-fit p-6 sm:p-9">
        <form className="grid gap-5" data-form>
          <h2 className="text-3xl">Write to us</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="field">Name<input className="input" name="name" autoComplete="name" required /></label>
            <label className="field">Email<input className="input" type="email" name="email" autoComplete="email" required /></label>
          </div>
          <label className="field">What is it about?<select className="select" name="about"><option>Trying Understudy</option><option>Help with my account</option><option>A group with many places</option><option>Something else</option></select></label>
          <label className="field">Message<textarea className="textarea min-h-40" name="message" required /></label>
          <button className="btn primary lg justify-self-start">Send message</button>
        </form>
        <Sent title="Got it" text={<>We will write to <span className="font-medium text-ink" data-say="email" /> today. Before 5 pm it usually takes an hour.</>}><Link className="link" href="/">Back to the start</Link></Sent>
      </div>
    </Wrap>
  )
}
