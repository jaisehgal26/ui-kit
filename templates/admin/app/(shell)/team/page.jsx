import Link from 'next/link'
import { Icon } from '@/components/icons'
import { Dialog, More, PageHead, Person, Section } from '@/components/parts'
import { roles, team } from '@/data/store'

export const metadata = { title: 'Team' }

export default function Team() {
  return (
    <>
      <PageHead title="Team" text={`${team.length} of 10 places used.`}>
        <Link className="btn" href="/roles">Roles</Link>
        <button className="btn primary" command="show-modal" commandfor="invite"><Icon name="plus" />Invite someone</button>
      </PageHead>
      <Section>
        <div className="-mx-5 relative overflow-x-auto">
          <table className="table">
            <thead><tr><th>Person</th><th>Role</th><th className="max-md:hidden">Last active</th><th><span className="sr-only">Actions</span></th></tr></thead>
            <tbody>
              {team.map((person) => (
                <tr key={person.id}>
                  <td className="py-2.5"><Person person={person} text={person.email} /></td>
                  <td>{person.role === 'Owner' ? <span className="badge primary">Owner</span> : <select className="select sm w-36" defaultValue={person.role} aria-label={`Role of ${person.name}`} data-quiet-save>{roles.slice(1).map((role) => <option key={role}>{role}</option>)}</select>}</td>
                  <td className="text-muted max-md:hidden">{person.active}</td>
                  <td className="text-end">
                    {person.role !== 'Owner' && <More id={`person-${person.id}`} label={`More for ${person.name}`}><li><button data-toast={`Email sent to ${person.name}`} data-toast-color="success">Reset password</button></li><li><button className="danger" data-remove="tr" data-said={`${person.name} removed`}>Remove</button></li></More>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section title="Invited">
        <ul className="list plain">
          <li><span className="avatar" aria-hidden="true">R</span><div className="min-w-0 flex-1"><p className="truncate font-medium">ravi@fieldhouse.example</p><p className="text-sm text-muted">Packer, invited on Tuesday</p></div><button className="btn sm" data-toast="Invitation sent again" data-toast-color="success">Send again</button><button className="btn sm ghost" data-remove="li" data-said="Invitation cancelled">Cancel</button></li>
        </ul>
      </Section>
      <Dialog id="invite" title="Invite someone" text="They get an email with a link that works for seven days.">
        <form className="mt-5 grid gap-5" data-done="Invitation sent">
          <label className="validate">Email<input className="input" type="email" name="email" placeholder="name@example.com" autoComplete="off" required /><small>Enter an email address, like name@example.com</small></label>
          <label className="field">Role<select className="select" name="role" defaultValue="Packer">{roles.slice(1).map((role) => <option key={role}>{role}</option>)}</select></label>
          <div className="modal-actions"><button className="btn" type="button" command="close" commandfor="invite">Cancel</button><button className="btn primary">Send invitation</button></div>
        </form>
      </Dialog>
    </>
  )
}
