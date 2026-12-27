import { Dialog, Section } from '@/components/settings'
import { person, trip } from '@/data/account'

export const metadata = { title: 'Your account' }

const news = [['delays', 'Delays and platform changes', 'By text, on the day you travel', true], ['tips', 'Ideas for your next trip', 'One email a month', false]]

export default function Account() {
  return (
    <>
      <h1 className="text-5xl sm:text-6xl">Hello, <span data-first>{person.name.split(' ')[0]}</span></h1>
      <div className="deep my-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 rounded-card p-7 sm:p-9">
        <div><p className="text-muted">{trip.day}</p><p className="mt-2 font-display text-3xl leading-tight sm:text-4xl">{trip.from} to {trip.to}</p><p className="mt-2">Leaves {trip.leaves}, arrives {trip.arrives}</p></div>
        <dl className="flex gap-8"><div><dt className="text-sm text-muted">Coach</dt><dd className="font-display text-4xl">{trip.coach}</dd></div><div><dt className="text-sm text-muted">Berth</dt><dd className="font-display text-4xl">{trip.berth}</dd></div></dl>
      </div>

      <Section title="About you" text={`With us since ${person.since}`}>
        <form className="grid gap-5 sm:grid-cols-2" data-form="save" data-done="Changes saved">
          <label className="validate">Name<input className="input lg" name="name" autoComplete="name" defaultValue={person.name} required /><small>Enter your name</small></label>
          <label className="validate">Phone<input className="input lg" type="tel" name="phone" autoComplete="tel" defaultValue={person.phone} /><small>Enter a phone number</small></label>
          <label className="validate sm:col-span-2">Email<input className="input lg" type="email" name="email" autoComplete="email" defaultValue={person.email} required /><small>Enter an email address, like name@example.com</small></label>
          <p className="text-sm text-muted sm:col-span-2">If you change your email, we send a link to the new address first.</p>
          <button className="btn primary lg justify-self-start">Save changes</button>
        </form>
      </Section>

      <Section title="Messages">
        <ul className="list plain">{news.map(([id, name, text, on]) => <li key={id}><label className="flex-1" htmlFor={id}><span className="block font-medium">{name}</span><span className="block text-muted">{text}</span></label><input className="toggle" type="checkbox" role="switch" id={id} defaultChecked={on} /></li>)}</ul>
      </Section>

      <Section title="Delete account" text="This cannot be undone.">
        <p className="max-w-[54ch] text-muted">Your profile, tickets and past trips will be removed. You have one trip ahead. Its ticket will stop working.</p>
        <button className="btn danger soft mt-5" type="button" command="show-modal" commandfor="delete">Delete account</button>
        <Dialog id="delete" title="Delete your account?">
          <form className="mt-3 grid gap-5" data-form="delete" data-go="/">
            <p className="text-muted">Your trip to {trip.to} will be canceled without a refund.</p>
            <label className="validate"><span>Type <strong className="font-semibold">DELETE</strong> to go on</span><input className="input lg" name="sure" pattern="DELETE" autoComplete="off" autoCapitalize="characters" required /><small>Type DELETE in capital letters</small></label>
            <div className="modal-actions !mt-0"><button className="btn" type="button" command="close" commandfor="delete">Keep account</button><button className="btn danger">Delete account</button></div>
          </form>
        </Dialog>
      </Section>
    </>
  )
}
