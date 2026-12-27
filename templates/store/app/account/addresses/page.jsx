import { addresses } from '@/data/shop'

export const metadata = { title: 'Your addresses' }

export default function Addresses() {
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" data-addresses>
        {addresses.map(({ name, lines, first }) => <li className="address" key={name}><h2 className="text-xl font-semibold">{name}</h2><address className="grow not-italic">{lines.map((line) => <span className="block" key={line}>{line}</span>)}</address><div className="flex items-center gap-2">{first ? <span className="badge primary" data-first>Used first</span> : <button className="btn sm" type="button" data-use-first>Use this first</button>}<button className="btn ghost sm" type="button" data-drop-address>Remove</button></div></li>)}
        <li className="address new"><button className="btn lg m-auto" type="button" command="show-modal" commandfor="new-address">Add an address</button></li>
      </ul>
      <dialog className="modal" id="new-address" closedby="any" aria-labelledby="new-address-title">
        <h2 className="modal-title" id="new-address-title">New address</h2>
        <form className="mt-4 grid gap-4" data-new-address>
          <label className="validate">Call it<input className="input" name="name" placeholder="Work" required /><small>Give it a short name</small></label>
          <label className="validate">Street and number<input className="input" name="street" autoComplete="street-address" required /><small>Enter a street and a number</small></label>
          <label className="validate">City and postal code<input className="input" name="city" required /><small>Enter a city and a postal code</small></label>
          <div className="modal-actions"><button className="btn" type="button" command="close" commandfor="new-address">Cancel</button><button className="btn primary">Save address</button></div>
        </form>
      </dialog>
    </>
  )
}
