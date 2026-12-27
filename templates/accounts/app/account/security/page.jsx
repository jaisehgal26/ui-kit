import { Demo, Digits, Password } from '@/components/fields'
import { Icon } from '@/components/icons'
import { Dialog, Section } from '@/components/settings'
import { codes, devices, events, passkeys } from '@/data/account'
import { demo } from '@/data/site'

export const metadata = { title: 'Security' }

export default function Security() {
  return (
    <>
      <h1 className="mb-12 text-5xl sm:text-6xl">Security</h1>

      <Section title="Password" text="Last changed on March 2">
        <button className="btn" type="button" command="show-modal" commandfor="change">Change password</button>
        <Dialog id="change" title="Change your password">
          <form className="mt-5 grid gap-5" data-form="save" data-done="Password changed" data-demo={demo.password}>
            <Password label="Current password" name="current" />
            <Password label="New password" fresh />
            <div className="modal-actions !mt-0"><button className="btn" type="button" command="close" commandfor="change">Cancel</button><button className="btn primary">Save password</button></div>
          </form>
        </Dialog>
      </Section>

      <Section title="Two steps" text="A code from your phone as well as your password.">
        <div className="flex flex-wrap items-center justify-between gap-4" data-two-step>
          <p className="flex items-center gap-3"><span className="badge" data-state>Off</span><span data-state-text>Only your password protects this account.</span></p>
          <button className="btn primary" type="button" command="show-modal" commandfor="two-step" data-turn-on>Turn on</button>
          <span className="flex flex-wrap gap-2" data-on hidden><button className="btn" type="button" command="show-modal" commandfor="codes">Backup codes</button><button className="btn" type="button" data-turn-off>Turn off</button></span>
        </div>
        <Dialog id="two-step" title="Turn on two steps">
          <form className="mt-5 grid gap-6" data-form="two-step" data-demo={demo.code}>
            <div className="grid gap-2"><p>1. Add this key to your authenticator app.</p><div className="join w-full"><input className="input flex-1 font-mono" value="VSPR 7K2M Q9XD 4HTN" aria-label="Setup key" readOnly /><button className="btn" type="button" data-copy="VSPR7K2MQ9XD4HTN">Copy</button></div></div>
            <div className="grid gap-3"><p>2. Enter the six digits it shows.</p><Digits /><Demo what="code" /></div>
            <div className="modal-actions !mt-0"><button className="btn" type="button" command="close" commandfor="two-step">Cancel</button><button className="btn primary">Turn on</button></div>
          </form>
        </Dialog>
        <Dialog id="codes" title="Save your backup codes">
          <p className="mt-2 text-muted">Each code works once, for when you do not have your phone. Keep them somewhere safe.</p>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 rounded-box bg-hover p-5 font-mono">{codes.map((code) => <li key={code}>{code}</li>)}</ul>
          <div className="modal-actions"><button className="btn" type="button" data-copy={codes.join('\n')}>Copy</button><button className="btn" type="button" data-save={codes.join('\n')}>Download</button><button className="btn primary" type="button" command="close" commandfor="codes">I saved them</button></div>
        </Dialog>
      </Section>

      <Section title="Passkeys" text="Sign in with your face, your finger or the PIN of your device.">
        <ul className="list">{passkeys.map((k) => <li key={k.id}><Icon name="key" className="size-5 text-muted" /><div className="flex-1"><p className="font-medium">{k.name}</p><p className="text-muted">{k.when}</p></div><button className="btn sm" type="button" data-remove={`Passkey for ${k.name} removed`} aria-label={`Remove the passkey for ${k.name}`}>Remove</button></li>)}</ul>
        <button className="btn mt-4" type="button" data-way="add">Add a passkey</button>
      </Section>

      <Section title="Devices" text="Where you are signed in.">
        <ul className="list" id="devices">{devices.map((d, i) => <li data-other={i ? '' : undefined} key={d.id}><div className="flex-1"><p className="font-medium">{d.name}</p><p className="text-muted">{d.where}</p></div>{i ? <><span className="text-muted max-sm:hidden">{d.when}</span><button className="btn sm" type="button" data-remove={`Signed out on ${d.name}`} aria-label={`Sign out on ${d.name}`}>Sign out</button></> : <span className="badge success dot">{d.when}</span>}</li>)}</ul>
        <button className="btn mt-4" type="button" data-remove-others>Sign out everywhere else</button>
      </Section>

      <Section title="What happened" text="If you see something you did not do, change your password.">
        <ul className="list plain">{events.map(([what, where, when]) => <li className="max-sm:!block" key={what}><p className="flex-1 font-medium">{what}</p><p className="flex-1 text-muted">{where}</p><p className="text-muted sm:min-w-40 sm:text-end">{when}</p></li>)}</ul>
      </Section>
    </>
  )
}
