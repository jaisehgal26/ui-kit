import { Logo } from '@/components/icons'
import { Parcel, Van } from '@/components/goods'
import { today } from '@/data/orders'
import { store } from '@/data/store'

export const metadata = { title: 'Sign in' }

export default function SignIn() {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="grid place-items-center p-6">
        <form className="grid w-full max-w-sm gap-5" data-done="Welcome back, Mei" data-go="/">
          <Logo className="size-11" />
          <div><h1 className="title">Sign in to {store.name}</h1><p className="mt-2 text-muted">Any email and password works in this template.</p></div>
          <label className="validate">Email<input className="input lg" type="email" name="email" autoComplete="username" required /><small>Enter an email address, like name@example.com</small></label>
          <div className="field">
            <div className="flex items-center justify-between"><label htmlFor="password">Password</label><button className="link quiet text-sm" type="button" data-show-password="password">Show</button></div>
            <input className="input lg" id="password" type="password" name="password" autoComplete="current-password" required />
          </div>
          <label className="flex items-center gap-2.5 text-sm"><input className="checkbox" type="checkbox" name="stay" defaultChecked />Stay signed in</label>
          <button className="btn primary lg">Sign in</button>
        </form>
      </div>
      <div className="tile wall m-3 flex flex-col justify-between overflow-hidden max-lg:hidden" data-mode="dark">
        <p className="title max-w-[12ch] p-10 text-6xl">Pack the last order by five</p>
        <div className="bench-floor">
          <div className="flex items-end gap-10 ps-6">{today.filter((order) => order.status === 'To pack' && order.pieces < 5).slice(0, 2).map((order) => <Parcel order={order} scale={1.4} key={order.number} />)}</div>
          <Van aboard={today.filter((order) => order.status === 'Collected').length} />
        </div>
      </div>
    </main>
  )
}
