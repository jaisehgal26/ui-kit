import Link from 'next/link'
import { demo } from '@/data/site'
import { Icon } from './icons'

export const Heading = ({ title, as: Title = 'h1', children }) => <header className="grid gap-3"><Title className="text-4xl sm:text-[2.75rem]">{title}</Title><p className="text-muted">{children}</p></header>

export function Email({ label = 'Email' }) {
  return (
    <div className="grid gap-2">
      <label className="validate">{label}<input className="input lg" type="email" name="email" autoComplete="email" inputMode="email" autoCapitalize="none" spellCheck="false" required /><small>Enter an email address, like name@example.com</small></label>
      <p className="text-sm text-muted" role="status" data-suggest hidden>Did you mean <button className="link" type="button" data-use />?</p>
    </div>
  )
}

export const Name = () => <label className="validate">Name<input className="input lg" name="name" autoComplete="name" required /><small>Enter your name</small></label>

/* With "fresh" it is a new password: it shows how strong it is, and the sun rises with it. */
export function Password({ label = 'Password', name = 'password', fresh }) {
  return (
    <div className="grid gap-3">
      <div className="validate">
        <label htmlFor={name}>{label}</label>
        <input className="input lg col-start-1 row-start-2 !pe-20" id={name} type="password" name={name} autoComplete={fresh ? 'new-password' : 'current-password'} minLength={fresh ? 10 : undefined} data-fresh={fresh} aria-describedby={fresh ? `${name}-tip` : undefined} required />
        <button className="btn sm ghost col-start-1 row-start-2 me-1.5 self-center justify-self-end" type="button" data-reveal={name} aria-pressed="false" aria-label="Show password">Show</button>
        <small>{fresh ? 'Use at least 10 characters, and no common words alone' : 'Enter your password'}</small>
      </div>
      <p className="flex items-center gap-2 text-sm text-warning-text" role="status" data-caps={name} hidden><Icon name="warn" />Caps Lock is on</p>
      {fresh && (
        <div className="grid gap-2" data-strength={name}>
          <div className="marks" aria-hidden="true"><i /><i /><i /><i /></div>
          <p className="min-h-10 text-sm text-muted" id={`${name}-tip`} role="status" data-tip>Use at least 10 characters. A few words in a row are easy to remember and hard to guess.</p>
        </div>
      )}
    </div>
  )
}

/* What went wrong. lib/app.js fills it in. */
export const Problem = () => <div className="alert danger" role="alert" data-problem hidden><Icon name="warn" /><div data-problem-text /></div>

export function OtherWays({ children }) {
  return (
    <div className="grid gap-2.5">
      <div className="divider text-sm text-muted">or</div>
      <button className="btn lg" type="button" data-way="passkey"><Icon name="key" />Use a passkey</button>
      <button className="btn lg" type="button" data-way="Google">Continue with Google</button>
      {children}
    </div>
  )
}

export const Digits = () => (
  <div className="grid justify-items-start gap-2">
    <label className="otp lg"><span /><span /><span /><span /><span /><span /><input name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="[0-9]{6}" aria-label="Code, 6 digits" aria-describedby="code-problem" required /></label>
    <p className="text-sm text-danger-text" id="code-problem" role="alert" data-code-problem hidden />
  </div>
)

/* Your turn: delete this. It helps people who try the preview. */
export const Demo = ({ what }) => <p className="text-sm text-muted">Trying it out? The {what} is <button className="link" type="button" data-fill={what}>{demo[what]}</button>.</p>

export const Other = ({ text, href, children }) => <p className="text-sm text-muted">{text} <Link className="link" href={href}>{children}</Link></p>
