/* The six screens of Stations: one question at a time. The kit's "wizard" moves between them. */
import Link from 'next/link'
import { demo } from '@/data/site'
import { Demo, Digits, Email, Name, Other, Password, Problem } from './fields'
import { Engine } from './view'

export function Route({ stops, at = 0 }) {
  return <div className="route mb-10 sm:mb-16" style={{ '--stops': stops.length, '--at': at }}><Engine /><ol className="steps">{stops.map((stop, i) => <li aria-current={i === at ? 'step' : undefined} key={stop}>{stop}</li>)}</ol></div>
}
const ask = 'mb-3 font-display text-[clamp(2.5rem,7vw,4.5rem)] leading-[1.05] font-normal text-balance'
const Lead = ({ children }) => <p className="mb-3 max-w-[44ch] text-lg text-muted">{children}</p>
const Next = ({ back = true }) => <div className="wizard-actions !justify-start"><button className="btn primary xl order-1 !ms-0" type="button" data-step="next">Next</button>{back && <button className="btn xl" type="button" data-step="back">Back</button>}</div>
const Last = ({ children }) => <div className="wizard-actions !justify-start"><button className="btn primary xl order-1">{children}</button><button className="btn xl" type="button" data-step="back">Back</button></div>
const Page = ({ title, lead, stops, at, children }) => <><Route stops={stops} at={at} /><h1>{title}</h1><div className="mt-5 grid max-w-lg gap-7"><Lead>{lead}</Lead>{children}</div></>

export function SignIn() {
  return (
    <>
      <h1 className="sr-only">Sign in</h1>
      <form className="wizard" data-form="sign-in" data-go="/account" data-demo={demo.password}>
        <Route stops={['Email', 'Password', 'On board']} />
        <fieldset><legend className={ask}>What is your email?</legend><div className="max-w-lg"><Email /></div><Next back={false} /></fieldset>
        <fieldset hidden><legend className={ask}>And your password?</legend><Lead>For <strong className="font-medium text-ink" data-say="email">your address</strong></Lead><div className="max-w-lg"><Problem /></div><div className="max-w-lg"><Password /></div><Last>Sign in</Last><Other text="Can’t remember it?" href="/stations/forgot">Choose a new one</Other><Demo what="password" /></fieldset>
      </form>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3"><button className="btn" type="button" data-way="passkey">Use a passkey instead</button><Other text="New here?" href="/stations/sign-up">Create an account</Other></div>
    </>
  )
}

const joining = ['Name', 'Email', 'Password', 'Code']
export function SignUp() {
  return (
    <>
      <h1 className="sr-only">Create your account</h1>
      <form className="wizard" data-form="sign-up" data-go="/stations/code">
        <Route stops={joining} />
        <fieldset><legend className={ask}>What should we call you?</legend><div className="max-w-lg"><Name /></div><Next back={false} /></fieldset>
        <fieldset hidden><legend className={ask}>Where do we send your tickets?</legend><div className="max-w-lg"><Email /></div><Next /></fieldset>
        <fieldset hidden><legend className={ask}>Choose a password</legend><div className="max-w-lg"><Password fresh /></div><Last>Create account</Last><p className="text-sm text-muted">By creating an account you agree to the terms and the privacy notes.</p></fieldset>
      </form>
      <div className="mt-10"><Other text="Already have an account?" href="/stations/sign-in">Sign in</Other></div>
    </>
  )
}

export const Code = () => (
  <Page title="Which code did we send?" stops={joining} at={3} lead={<>Six digits, to <strong className="font-medium text-ink" data-say="email">your email address</strong>. They work for 10 minutes.</>}>
    <form className="grid gap-6" data-form="code" data-go="/account" data-demo={demo.code}><Digits /><div className="flex flex-wrap gap-2"><button className="btn primary xl">Continue</button><button className="btn xl" type="button" data-resend="30" data-again="We sent a new code">Send a new code</button></div></form>
    <Demo what="code" />
  </Page>
)

const lost = ['Email', 'Link', 'New password']
export const Forgot = () => (
  <Page title="Where can we reach you?" stops={lost} at={0} lead="We will send a link to choose a new password.">
    <form className="grid gap-6" data-form="forgot" data-go="/stations/inbox"><div className="max-w-lg"><Email /></div><button className="btn primary xl justify-self-start">Send the link</button></form>
    <Other text="Remembered it?" href="/stations/sign-in">Sign in</Other>
  </Page>
)

export const Inbox = () => (
  <Page title="Look in your inbox" stops={lost} at={1} lead={<>If <strong className="font-medium text-ink" data-say="email">your address</strong> has an account, a link is on its way. It works for 30 minutes.</>}>
    <div className="flex flex-wrap gap-2"><a className="btn primary xl" href="https://mail.google.com" target="_blank" rel="noreferrer" data-inbox hidden>Open your inbox</a><button className="btn xl" type="button" data-resend="30" data-again="We sent another link">Send it again</button></div>
    <div className="grid gap-1.5"><Other text="Wrong address?" href="/stations/forgot">Change it</Other><Other text="Trying it out?" href="/stations/new-password">Follow the link in the email</Other></div>
  </Page>
)

export const NewPassword = () => (
  <>
    <div data-before><Page title="Choose a new password" stops={lost} at={2} lead="You will be signed out on your other devices."><form className="grid gap-6" data-form="new-password"><Password label="New password" fresh /><button className="btn primary xl justify-self-start">Save password</button></form></Page></div>
    <div tabIndex={-1} data-after hidden><h2 className={ask}>That’s your new password</h2><div className="mt-5 grid max-w-lg gap-7"><Lead>Your other devices are signed out. Use the new password from now on.</Lead><Link className="btn primary xl justify-self-start" href="/stations/sign-in">Sign in</Link></div></div>
  </>
)
