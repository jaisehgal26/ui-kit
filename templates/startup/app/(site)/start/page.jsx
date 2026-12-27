import Link from 'next/link'
import { Cast, Sent, Wrap } from '@/components/parts'

export const metadata = { title: 'Start free' }

const kinds = ['Restaurant or café', 'Hotel', 'Clinic or practice', 'Something else']

export default function Start() {
  return (
    <Wrap className="grid gap-x-20 gap-y-12 py-16 sm:py-24 lg:grid-cols-2">
      <div>
        <h1 className="text-5xl sm:text-7xl">Ten minutes, then you are covered</h1>
        <Cast className="mt-10 max-w-md text-lg" items={[['First 30 days', 'Free'], ['Card', 'Not needed'], ['App for your team', 'Not needed']]} />
      </div>
      <div className="card h-fit p-6 sm:p-9">
        <form className="wizard" data-form aria-label="Start free">
          <ol className="steps"><li aria-current="step">Place</li><li>Team</li><li>You</li></ol>
          <fieldset>
            <legend>Where do you work?</legend>
            <label className="field">Name of the place<input className="input" name="place" autoComplete="organization" required /></label>
            <div className="mt-5 grid gap-3">{kinds.map((kind, i) => <label className="flex items-center gap-3" key={kind}><input className="radio" type="radio" name="kind" value={kind} defaultChecked={!i} />{kind}</label>)}</div>
            <div className="wizard-actions"><button className="btn primary lg" type="button" data-step="next">Next</button></div>
          </fieldset>
          <fieldset hidden>
            <legend>Who could step in?</legend>
            <label className="field">People on your list<select className="select" name="people"><option>Up to 10</option><option>11 to 30</option><option>31 to 100</option><option>More than 100</option></select></label>
            <label className="field mt-5">How do you plan shifts today?<select className="select" name="today"><option>In a spreadsheet</option><option>On paper</option><option>In another program</option><option>In my head</option></select></label>
            <div className="wizard-actions"><button className="btn lg" type="button" data-step="back">Back</button><button className="btn primary lg" type="button" data-step="next">Next</button></div>
          </fieldset>
          <fieldset hidden>
            <legend>Where can we reach you?</legend>
            <label className="field">Name<input className="input" name="name" autoComplete="name" required /></label>
            <label className="field mt-5">Work email<input className="input" type="email" name="email" autoComplete="email" required /><small>We send you a link to sign in. There is no password.</small></label>
            <p className="mt-5 text-sm text-muted">By starting you agree to the <Link className="link" href="/terms">terms</Link> and the <Link className="link" href="/privacy">privacy notes</Link>.</p>
            <div className="wizard-actions"><button className="btn lg" type="button" data-step="back">Back</button><button className="btn primary lg">Start free</button></div>
          </fieldset>
        </form>
        <Sent title="Check your email" text={<>We sent a link to <span className="font-medium text-ink" data-say="email" />. It opens the first call sheet for <span className="font-medium text-ink" data-say="place" />.</>}><p className="text-sm text-muted">Nothing there after five minutes? Look in the spam folder, or <Link className="link" href="/contact">write to us</Link>.</p></Sent>
      </div>
    </Wrap>
  )
}
