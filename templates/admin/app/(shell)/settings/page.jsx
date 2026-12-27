import { Dialog, PageHead } from '@/components/parts'
import { shops, store } from '@/data/store'

export const metadata = { title: 'Settings' }

const parts = [['company', 'Company'], ['shops', 'Shops'], ['packing', 'Packing'], ['alerts-by-email', 'Emails'], ['closing', 'Closing down']]

function Part({ id, title, text, children }) {
  return (
    <section className="grid scroll-mt-20 gap-x-10 gap-y-5 border-t border-line px-5 py-8 sm:px-8 xl:grid-cols-[14rem_minmax(0,36rem)]" id={id}>
      <div><h2 className="font-semibold tracking-tight">{title}</h2><p className="mt-1 text-sm text-muted">{text}</p></div>
      {children}
    </section>
  )
}
function Switch({ name, text, on }) {
  return <label className="flex items-center justify-between gap-6 py-3"><span><span className="block font-medium">{name}</span>{text && <span className="block text-sm text-muted">{text}</span>}</span><input className="toggle" type="checkbox" role="switch" defaultChecked={on} data-quiet-save /></label>
}

export default function Settings() {
  return (
    <>
      <PageHead title="Settings" />
      <nav className="flex gap-1 relative overflow-x-auto px-3 pb-4 sm:px-6 [scrollbar-width:none]" aria-label="On this page">
        {parts.map(([id, name]) => <a className="btn ghost sm" href={`#${id}`} key={id}>{name}</a>)}
      </nav>
      <Part id="company" title="Company" text="Shown on receipts and parcel labels.">
        <form className="grid gap-5 sm:grid-cols-2" data-done="Company details saved">
          <label className="field">Name<input className="input" name="name" defaultValue={store.name} /></label>
          <label className="field">Currency<select className="select" name="currency"><option>US dollar</option><option>Euro</option><option>Indian rupee</option></select></label>
          <label className="validate sm:col-span-2">Reply address<input className="input" type="email" name="email" defaultValue="hello@fieldhouse.example" required /><small>Enter an email address, like name@example.com</small></label>
          <label className="field sm:col-span-2">Address<textarea className="textarea" name="address" rows={2} defaultValue="12 Harbor Street" /></label>
          <div className="sm:col-span-2"><button className="btn primary">Save changes</button></div>
        </form>
      </Part>
      <Part id="shops" title="Shops" text="Orders from these places land in one list.">
        <ul className="divide-y divide-line">
          {shops.map((shop) => (
            <li className="flex items-center gap-3 py-3 first:pt-0" key={shop.id}>
              <span className="size-2.5 rounded-[3px]" style={{ background: shop.color }} />
              <div className="flex-1"><p className="font-medium">{shop.name}</p><p className="text-sm text-muted">{shop.note}</p></div>
              <input className="toggle" type="checkbox" role="switch" defaultChecked aria-label={`Take orders from ${shop.name}`} data-quiet-save />
            </li>
          ))}
        </ul>
      </Part>
      <Part id="packing" title="Packing" text="How the day is planned.">
        <div>
          <form className="mb-3 grid gap-5 sm:grid-cols-2" data-done="Packing times saved">
            <label className="field">Courier comes at<input className="input" type="time" name="courier" defaultValue="17:00" /></label>
            <label className="field">Same-day orders until<input className="input" type="time" name="cutoff" defaultValue="15:30" /><small>Later orders move to tomorrow</small></label>
            <div className="sm:col-span-2"><button className="btn">Save times</button></div>
          </form>
          <Switch name="Express orders first" text="They go to the top of the list" on />
          <Switch name="Hold risky orders" text="Someone has to look before packing starts" on />
        </div>
      </Part>
      <Part id="alerts-by-email" title="Emails" text="What lands in your inbox.">
        <div className="-my-3 divide-y divide-line">
          <Switch name="Evening summary" text="Orders and takings, at 6 pm" on />
          <Switch name="Low stock" on />
          <Switch name="Returns" />
          <Switch name="Product news" />
        </div>
      </Part>
      <Part id="closing" title="Closing down" text="Only an owner can do this.">
        <div className="alert danger items-center"><div><strong>Delete {store.name}.</strong> Orders, products and customers are removed for good.</div><button className="btn sm danger" command="show-modal" commandfor="delete-store">Delete</button></div>
      </Part>
      <Dialog id="delete-store" title={`Delete ${store.name}?`} text="This cannot be undone. Download your orders first if you need them.">
        <form className="mt-5 grid gap-5" data-done="This is a template, so nothing was deleted">
          <label className="validate">Type {store.name} to confirm<input className="input" name="confirm" pattern={store.name} autoComplete="off" required /><small>Type the name exactly</small></label>
          <div className="modal-actions"><button className="btn" type="button" command="close" commandfor="delete-store">Keep it</button><button className="btn danger">Delete</button></div>
        </form>
      </Dialog>
    </>
  )
}
