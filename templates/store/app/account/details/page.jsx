import { me } from '@/data/shop'

export const metadata = { title: 'Your details' }

export default function Details() {
  return (
    <form className="grid max-w-xl gap-5" data-done="Your details are saved">
      <label className="validate">Name<input className="input lg" name="name" defaultValue={me.name} autoComplete="name" required /><small>Enter your name</small></label>
      <label className="validate">Email<input className="input lg" type="email" name="email" defaultValue={me.email} autoComplete="email" required /><small>Enter an email address, like name@example.com</small></label>
      <label className="field">Phone<input className="input lg" type="tel" name="phone" defaultValue={me.phone} autoComplete="tel" /><small>Only the courier uses it.</small></label>
      <fieldset className="grid gap-3"><legend className="mb-3 font-medium">Letters from us</legend><label className="flex items-center justify-between gap-4">New goods, once a month<input className="toggle" type="checkbox" role="switch" name="letter" defaultChecked /></label><label className="flex items-center justify-between gap-4">When something you saved is back<input className="toggle" type="checkbox" role="switch" name="back" defaultChecked /></label></fieldset>
      <button className="btn primary lg justify-self-start">Save</button>
    </form>
  )
}
