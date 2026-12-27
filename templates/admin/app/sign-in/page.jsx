import { Logo } from '@/components/icons'
import { store } from '@/data/store'

export const metadata = { title: 'Sign in' }

export default function SignIn() {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="grid place-items-center p-6">
        <form className="grid w-full max-w-sm gap-5" data-done="Welcome back, Mei" data-go="/">
          <Logo className="size-11" />
          <div><h1 className="text-3xl font-semibold tracking-tight">Sign in to {store.name}</h1><p className="mt-2 text-muted">Any email and password works in this template.</p></div>
          <label className="validate">Email<input className="input lg" type="email" name="email" autoComplete="username" required /><small>Enter an email address, like name@example.com</small></label>
          <div className="field">
            <div className="flex items-center justify-between"><label htmlFor="password">Password</label><button className="link quiet text-sm" type="button" data-show-password="password">Show</button></div>
            <input className="input lg" id="password" type="password" name="password" autoComplete="current-password" required />
          </div>
          <label className="flex items-center gap-2.5 text-sm"><input className="checkbox" type="checkbox" name="stay" defaultChecked />Stay signed in</label>
          <button className="btn primary lg">Sign in</button>
        </form>
      </div>
      <div className="relative m-2 overflow-hidden rounded-card bg-primary text-primary-content max-lg:hidden">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_85%_10%,color-mix(in_oklab,var(--ui-accent)_38%,transparent),transparent_60%)]" />
        <div className="relative flex h-full flex-col justify-end p-12">
          <p className="max-w-[16ch] text-5xl leading-[1.05] font-semibold tracking-tight">Pack the last order by five.</p>
          <p className="mt-5 max-w-sm opacity-85">Every order from every shop on one list, in the order it has to leave.</p>
        </div>
      </div>
    </main>
  )
}
