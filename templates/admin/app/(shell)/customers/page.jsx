import { Icon } from '@/components/icons'
import { Dialog, PageHead, Person } from '@/components/parts'
import { customers, groups } from '@/data/people'
import { dollars } from '@/lib/format'

export const metadata = { title: 'Customers' }

export default function Customers() {
  return (
    <>
      <PageHead title="Customers" text="Everyone who ordered in the last few days.">
        <button className="btn" data-csv="customers"><Icon name="download" />Download</button>
        <button className="btn primary" command="show-modal" commandfor="new-customer"><Icon name="plus" />New customer</button>
      </PageHead>
      <div className="border-t border-line">
        <div className="toolbar px-5 sm:px-8" data-table="customers">
          <input className="input" type="search" placeholder="Search by name, email or city" aria-label="Search customers" />
          <select className="select" data-column="3" aria-label="Group">
            <option value="">Every group</option>
            {groups.map((group) => <option key={group.name}>{group.name}</option>)}
          </select>
        </div>
        <div className="relative overflow-x-auto sm:px-3">
          <table className="table" id="customers">
            <thead><tr><th aria-sort="none"><button className="sort">Customer</button></th><th className="max-lg:hidden">City</th><th className="max-md:hidden">Group</th><th className="text-end max-sm:hidden" aria-sort="none"><button className="sort">Orders</button></th><th className="text-end" aria-sort="none"><button className="sort">Spent</button></th><th className="max-md:hidden">Last order</th></tr></thead>
            <tbody>
              {customers.map((person) => (
                <tr key={person.id}>
                  <td className="py-2.5" data-sort={person.name}><Person person={person} text={person.email} href={`/customers/${person.id}`} /></td>
                  <td className="text-muted max-lg:hidden">{person.city}</td>
                  <td className="max-md:hidden">{person.groups[0] && <span className={`badge ${groups.find((g) => g.name === person.groups[0]).color}`}>{person.groups[0]}</span>}</td>
                  <td className="text-end tabular-nums max-sm:hidden">{person.orders}</td>
                  <td className="text-end tabular-nums" data-sort={person.spent}>{dollars(person.spent)}</td>
                  <td className="text-muted max-md:hidden">{person.last}</td>
                </tr>
              ))}
              <tr data-empty hidden><td className="py-14 text-center text-muted" colSpan={6}>Nobody matches. Check the spelling, or try a city.</td></tr>
            </tbody>
          </table>
        </div>
      </div>
      <Dialog id="new-customer" title="New customer">
        <form className="mt-5 grid gap-5" data-done="Customer added">
          <label className="validate">Name<input className="input" name="name" autoComplete="off" required /><small>Enter a name</small></label>
          <label className="validate">Email<input className="input" type="email" name="email" autoComplete="off" required /><small>Enter an email address, like name@example.com</small></label>
          <label className="field">Group<select className="select" name="group"><option>None</option>{groups.map((group) => <option key={group.name}>{group.name}</option>)}</select></label>
          <div className="modal-actions"><button className="btn" type="button" command="close" commandfor="new-customer">Cancel</button><button className="btn primary">Add customer</button></div>
        </form>
      </Dialog>
    </>
  )
}
