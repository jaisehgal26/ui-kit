/* The frame around every page: menu, search, alerts and the phone bar. */
import Link from 'next/link'
import { conversations, customers } from '@/data/people'
import { orders, returns, today } from '@/data/orders'
import { products } from '@/data/products'
import { alerts, me, store } from '@/data/store'
import { Icon, Logo } from './icons'
import { Areas, Dock, Nav, Pages } from './nav'
import { Avatar } from './parts'

const waiting = (list, state) => list.filter((item) => state.includes(item.status ?? item.state)).length

/* The menu. Each area has a few pages: address, name, picture, how many are waiting. */
export const menu = [
  { title: 'Today', links: [
    ['/', 'Packing bench', 'box'],
    ['/messages', 'Messages', 'chat', conversations.filter((c) => c.unread).length],
    ['/calendar', 'Calendar', 'calendar'],
  ] },
  { title: 'Orders', links: [
    ['/live', 'Board', 'live', waiting(today, ['To pack', 'Packing'])],
    ['/orders', 'All orders', 'bag'],
    ['/returns', 'Returns', 'back', waiting(returns, ['Waiting'])],
  ] },
  { title: 'Goods', links: [
    ['/stock', 'Shelves', 'store', products.filter((p) => p.stock < p.low).length],
    ['/products', 'Products', 'tag'],
    ['/categories', 'Categories', 'grid'],
  ] },
  { title: 'People', links: [
    ['/customers', 'Customers', 'person'],
    ['/groups', 'Groups', 'people'],
    ['/team', 'Team', 'people'],
    ['/roles', 'Roles', 'check'],
  ] },
  { title: 'Business', links: [
    ['/reports', 'Reports', 'chart'],
    ['/files', 'Files', 'folder'],
    ['/billing', 'Billing', 'card'],
    ['/settings', 'Settings', 'gear'],
    ['/help', 'Help', 'help'],
  ] },
]

function Search() {
  return (
    <dialog className="command" id="search" data-shortcut="k" closedby="any" aria-label="Search">
      <input role="combobox" aria-expanded="true" aria-controls="search-list" aria-label="Search" placeholder="Search orders, products, people and pages" autoComplete="off" />
      <div id="search-list" role="listbox" aria-label="Results">
        <div role="group" aria-label="Do">
          <Link role="option" href="/orders/new" tabIndex={-1}><Icon name="plus" />New order</Link>
          <Link role="option" href="/products/new" tabIndex={-1}><Icon name="plus" />New product</Link>
        </div>
        <div role="group" aria-label="Pages">
          {menu.flatMap((group) => group.links).map(([href, name, icon]) => <Link role="option" href={href} tabIndex={-1} key={href}><Icon name={icon} />{name}</Link>)}
        </div>
        <div role="group" aria-label="Orders">
          {orders.slice(0, 8).map((order) => <Link role="option" href={`/orders/${order.number}`} tabIndex={-1} key={order.number}><Icon name="bag" />Order {order.number}<span className="ms-auto text-muted">{order.customer.name}</span></Link>)}
        </div>
        <div role="group" aria-label="Products">
          {products.map((product) => <Link role="option" href={`/products/${product.id}`} tabIndex={-1} key={product.id}><Icon name="tag" />{product.name}</Link>)}
        </div>
        <div role="group" aria-label="People">
          {customers.map((person) => <Link role="option" href={`/customers/${person.id}`} tabIndex={-1} key={person.id}><Icon name="person" />{person.name}</Link>)}
        </div>
        <p data-empty hidden>Nothing found. Try an order number or a name.</p>
      </div>
    </dialog>
  )
}

function Alerts() {
  return (
    <dialog className="drawer sm" id="alerts" closedby="any" aria-labelledby="alerts-title">
      <div className="flex items-center justify-between gap-3">
        <h2 className="drawer-title" id="alerts-title">Alerts</h2>
        <button className="btn icon ghost sm" command="close" commandfor="alerts" aria-label="Close alerts"><Icon name="close" /></button>
      </div>
      <ul className="list plain">
        {alerts.map((alert) => (
          <li key={alert.title}>
            <Link className="flex flex-1 items-start gap-3 rounded-xl" href={alert.href}>
              <span className={`status ${alert.color} mt-1.5 shrink-0`} />
              <span className="flex-1">
                <span className="block font-medium">{alert.title}</span>
                <span className="block text-sm text-muted">{alert.time}</span>
              </span>
              {alert.unread && <span className="badge primary xs" data-alert-mark>New</span>}
            </Link>
          </li>
        ))}
      </ul>
      <div className="drawer-actions">
        <button className="btn" data-read-all>Mark all as read</button>
      </div>
    </dialog>
  )
}

const themes = ['wine', 'royal', 'emerald', 'amethyst', 'peacock', 'onyx']

function Account() {
  return (
      <div className="dropdown end card w-72 gap-4" id="account" popover="auto">
        <div>
          <p className="font-medium">{me.name}</p>
          <p className="text-sm text-muted">{me.email}</p>
        </div>
        <fieldset className="swatches" data-theme-pick>
          <legend className="sr-only">Theme</legend>
          {themes.map((name) => <label data-theme={name} key={name}><input type="radio" name="theme" value={name} />{name[0].toUpperCase() + name.slice(1)}</label>)}
        </fieldset>
        <div className="flex items-center justify-between gap-4 text-sm font-medium"><span aria-hidden="true">Day or night</span><fieldset className="daynight" data-theme-pick><legend className="sr-only">Brightness</legend><label><input type="radio" name="mode" value="light" />Light</label><label><input type="radio" name="mode" value="dark" />Dark</label></fieldset></div>
        <ul className="menu sm -mx-2 bg-transparent p-0 shadow-none">
          <li><Link href="/settings"><Icon name="gear" />Settings</Link></li>
          <li><Link href="/sign-in"><Icon name="leave" />Sign out</Link></li>
        </ul>
      </div>
  )
}

export function Shell({ children }) {
  return (
    <>
      <a className="btn primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#content">Skip to the page</a>
      <header className="sign" data-topbar>
        <button className="btn icon ghost lg:hidden" command="show-modal" commandfor="phone-menu" aria-label="Menu"><Icon name="menu" /></button>
        <Link className="sign-name" href="/"><Logo className="size-8" />{store.name}</Link>
        <nav className="sign-areas" aria-label="Areas"><Areas areas={menu} /></nav>
        <div className="ms-auto flex items-center gap-1.5">
          <button className="btn icon ghost" command="show-modal" commandfor="search" aria-label="Search" title="Search (Ctrl K)"><Icon name="search" className="size-4.5" /></button>
          <button className="btn icon ghost" command="show-modal" commandfor="alerts" aria-label="Alerts">
            <span className="indicator"><Icon name="bell" className="size-4.5" /><span className="status danger" data-alert-mark /></span>
          </button>
          <Link className="btn sm mx-1 max-sm:hidden" href="/orders/new"><Icon name="plus" />New order</Link>
          <button className="btn icon ghost" popoverTarget="account"><Avatar person={me} size="sm" /><span className="sr-only">Your account and theme</span></button>
        </div>
      </header>
      <nav className="sign-pages" aria-label="Pages"><Pages areas={menu} /></nav>
      <main className="board" id="content">{children}</main>

      <nav className="dock glass fixed inset-x-3 bottom-3 z-30 lg:hidden" aria-label="Shortcuts">
        <Dock links={[['/', 'Bench', 'box'], ['/live', 'Board', 'live'], ['/orders', 'Orders', 'bag'], ['/messages', 'Messages', 'chat'], ['/stock', 'Shelves', 'store']]} />
      </nav>
      <dialog className="drawer left sm" id="phone-menu" closedby="any" aria-label="Menu">
        <div className="flex items-center justify-between">
          <p className="drawer-title">{store.name}</p>
          <button className="btn icon ghost sm" command="close" commandfor="phone-menu" aria-label="Close menu"><Icon name="close" /></button>
        </div>
        <nav className="grid gap-4" aria-label="All pages"><Nav areas={menu} /></nav>
      </dialog>
      <Account />
      <Search />
      <Alerts />
    </>
  )
}
