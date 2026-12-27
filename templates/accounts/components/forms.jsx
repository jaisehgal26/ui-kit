/*
  The six screens, shared by Ticket, Window and Poster. "at" is the folder of the design, like "/ticket".
  data-form tells lib/app.js what to do, data-go is the page that comes next.
*/
import Link from 'next/link'
import { demo } from '@/data/site'
import { Demo, Digits, Email, Heading, Name, Other, OtherWays, Password, Problem } from './fields'

const Screen = ({ children }) => <div className="grid w-full max-w-[25rem] gap-7">{children}</div>
const Form = ({ kind, go, children, ...rest }) => <form className="grid gap-5" data-form={kind} data-go={go} {...rest}>{children}</form>

export function SignIn({ at }) {
  return (
    <Screen>
      <Heading title="Good evening">Sign in to see your trips and tickets.</Heading>
      <Form kind="sign-in" go="/account" data-demo={demo.password}>
        <Problem />
        <Email />
        <Password />
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <label className="flex items-center gap-2.5"><input className="checkbox" type="checkbox" name="stay" defaultChecked />Stay signed in</label>
          <Link className="link" href={`${at}/forgot`}>Forgot password</Link>
        </div>
        <button className="btn primary lg">Sign in</button>
      </Form>
      <OtherWays />
      <div className="grid gap-1.5"><Other text="New here?" href={`${at}/sign-up`}>Create an account</Other><Demo what="password" /></div>
    </Screen>
  )
}

export function SignUp({ at }) {
  return (
    <Screen>
      <Heading title="Create your account">Keep your tickets together and board without paper.</Heading>
      <Form kind="sign-up" go={`${at}/code`}>
        <Name />
        <Email />
        <Password fresh />
        <button className="btn primary lg">Create account</button>
        <p className="text-sm text-muted">By creating an account you agree to the terms and the privacy notes.</p>
      </Form>
      <Other text="Already have one?" href={`${at}/sign-in`}>Sign in</Other>
    </Screen>
  )
}

export function Forgot({ at }) {
  return (
    <Screen>
      <Heading title="Forgot your password?">Tell us your email address. We will send a link to choose a new one.</Heading>
      <Form kind="forgot" go={`${at}/inbox`}><Email /><button className="btn primary lg">Send the link</button></Form>
      <Other text="Remembered it?" href={`${at}/sign-in`}>Sign in</Other>
    </Screen>
  )
}

/* It says the same for every address, so nobody can find out who has an account. */
export function Inbox({ at }) {
  return (
    <Screen>
      <Heading title="Look in your inbox">If <strong className="font-medium text-ink" data-say="email">your address</strong> has an account, a link is on its way. It works for 30 minutes.</Heading>
      <div className="grid gap-2.5">
        <a className="btn primary lg" href="https://mail.google.com" target="_blank" rel="noreferrer" data-inbox hidden>Open your inbox</a>
        <button className="btn lg" type="button" data-resend="30" data-again="We sent another link">Send it again</button>
      </div>
      <div className="grid gap-1.5"><Other text="Wrong address?" href={`${at}/forgot`}>Change it</Other><Other text="Trying it out?" href={`${at}/new-password`}>Follow the link in the email</Other></div>
    </Screen>
  )
}

export function Code({ at }) {
  return (
    <Screen>
      <Heading title="Six digits, then you’re in">We sent a code to <strong className="font-medium text-ink" data-say="email">your email address</strong>. It works for 10 minutes.</Heading>
      <Form kind="code" go="/account" data-demo={demo.code}><Digits /><button className="btn primary lg">Continue</button></Form>
      <button className="btn lg" type="button" data-resend="30" data-again="We sent a new code">Send a new code</button>
      <div className="grid gap-1.5"><Other text="Wrong address?" href={`${at}/sign-up`}>Go back</Other><Demo what="code" /></div>
    </Screen>
  )
}

export function NewPassword({ at }) {
  return (
    <Screen>
      <div className="grid gap-7" data-before>
        <Heading title="Choose a new password">You will be signed out on your other devices.</Heading>
        <Form kind="new-password"><Password label="New password" fresh /><button className="btn primary lg">Save password</button></Form>
      </div>
      <div className="grid gap-7" tabIndex={-1} data-after hidden>
        <Heading title="That’s your new password" as="h2">Your other devices are signed out. Use the new password from now on.</Heading>
        <Link className="btn primary lg" href={`${at}/sign-in`}>Sign in</Link>
      </div>
    </Screen>
  )
}
