import Link from 'next/link'
import { Bag, Wrap } from '@/components/parts'

export const metadata = { title: 'Sign in' }

export default function SignIn() {
  return (
    <Wrap className="grid items-center gap-x-20 gap-y-12 py-12 sm:py-20 lg:grid-cols-2">
      <form className="grid w-full max-w-md gap-5" data-go="/account">
        <h1 className="title">Sign in</h1><p className="text-lg text-muted">Any email and password works in this template.</p>
        <label className="validate">Email<input className="input lg" type="email" name="email" autoComplete="username" required /><small>Enter an email address, like name@example.com</small></label>
        <label className="validate">Password<input className="input lg" type="password" name="password" autoComplete="current-password" required /><small>Enter your password</small></label>
        <button className="btn primary lg">Sign in</button><p className="text-muted">You can also <Link className="link" href="/checkout">check out</Link> without an account.</p>
      </form>
      <div className="bag-stage max-lg:hidden" style={{ '--c': '#c4532f' }}><Bag live="sample" bag="weekender" color="Rust" /></div>
    </Wrap>
  )
}
