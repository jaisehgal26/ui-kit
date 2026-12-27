import { Icon } from '@/components/icons'
import { Avatar, Dialog, PageHead } from '@/components/parts'
import { customers, groups } from '@/data/people'
import { dollars, plural, sum } from '@/lib/format'

export const metadata = { title: 'Groups' }

export default function Groups() {
  return (
    <>
      <PageHead title="Groups" text="People join a group by its rule, and get its offer at checkout.">
        <button className="btn primary" command="show-modal" commandfor="new-group"><Icon name="plus" />New group</button>
      </PageHead>
      <div className="grid border-t border-line lg:grid-cols-3 lg:divide-x lg:divide-line max-lg:divide-y max-lg:divide-line">
        {groups.map((group) => {
          const people = customers.filter((person) => person.groups.includes(group.name))
          return (
            <section className="flex flex-col gap-5 px-5 py-7 sm:px-8" key={group.name}>
              <div>
                <h2 className="text-xl font-semibold tracking-tight">{group.name}</h2>
                <p className="mt-1 text-sm text-muted">{group.rule}</p>
              </div>
              <div className="avatars">{people.map((person) => <Avatar person={person} key={person.id} />)}</div>
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div><dt className="text-muted">People</dt><dd className="mt-0.5 text-lg font-semibold">{people.length}</dd></div>
                <div><dt className="text-muted">Spent</dt><dd className="mt-0.5 text-lg font-semibold">{dollars(sum(people.map((p) => p.spent)))}</dd></div>
              </dl>
              <div className={`alert ${group.color}`}><div><strong>Offer.</strong> {group.offer}</div></div>
              <ul className="grid gap-1.5 text-sm">{people.slice(0, 4).map((person) => <li className="flex justify-between gap-3" key={person.id}><span className="truncate">{person.name}</span><span className="text-muted">{plural(person.orders, 'order')}</span></li>)}</ul>
            </section>
          )
        })}
      </div>
      <Dialog id="new-group" size="md" title="New group">
        <form className="mt-5 grid gap-5" data-done="Group created">
          <label className="validate">Name<input className="input" name="name" placeholder="Neighbors" required /><small>Give it a name</small></label>
          <fieldset className="grid gap-3 text-sm">
            <legend className="mb-2 font-medium">Who joins?</legend>
            <label className="flex items-center gap-2.5"><input className="radio" type="radio" name="rule" defaultChecked />People with a number of orders</label>
            <label className="flex items-center gap-2.5"><input className="radio" type="radio" name="rule" />People in a city</label>
            <label className="flex items-center gap-2.5"><input className="radio" type="radio" name="rule" />Only people I add</label>
          </fieldset>
          <label className="field">Offer<input className="input" name="offer" placeholder="Free delivery" /></label>
          <div className="modal-actions"><button className="btn" type="button" command="close" commandfor="new-group">Cancel</button><button className="btn primary">Create group</button></div>
        </form>
      </Dialog>
    </>
  )
}
