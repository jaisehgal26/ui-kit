/* The frame around every page: sidebar, top bar, search, alerts and the phone bar. */
import Link from 'next/link'
import { conversations, customers } from '@/data/people'
import { orders, returns, today } from '@/data/orders'
import { products } from '@/data/products'
import { alerts, me, shops, store } from '@/data/store'
import { Icon, Logo } from './icons'
import { Dock, Nav } from './nav'
import { Avatar } from './parts'

const waiting = (list, state) => list.filter((item) => state.includes(item.status ?? item.state)).length

export const menu = [
  { links: [
    ['/', 'Today', 'sun'],
    ['/live', 'Live orders', 'live', waiting(today, ['To pack', 'Packing'])],
    ['/messages', 'Messages', 'chat', conversations.filter((c) => c.unread).length],
    ['/calendar', 'Calendar', 'calendar'],
  ] },
  { title: 'Selling', links: [
    ['/orders', 'Orders', 'bag'],
    ['/returns', 'Returns', 'back', waiting(returns, ['Waiting'])],
    ['/customers', 'Customers', 'person'],
    ['/groups', 'Groups', 'people'],
  ] },
  { title: 'Goods', links: [
    ['/products', 'Products', 'tag'],
    ['/stock', 'Stock', 'box', products.filter((p) => p.stock < p.low).length],
    ['/categories', 'Categories', 'grid'],
  ] },
  { title: 'Business', links: [
    ['/reports', 'Reports', 'chart'],
    ['/files', 'Files', 'folder'],
    ['/team', 'Team', 'people'],
    ['/billing', 'Billing', 'card'],
    ['/settings', 'Settings', 'gear'],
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
          {menu.flatMap((group) => group.links).concat([['/roles', 'Roles', 'people'], ['/help', 'Help', 'help']]).map(([href, name, icon]) => <Link role="option" href={href} tabIndex={-1} key={href}><Icon name={icon} />{name}</Link>)}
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
    <>
      <button className="btn icon ghost" popoverTarget="account" aria-label="Your account and theme"><Avatar person={me} size="sm" /></button>
      <div className="dropdown end card w-72 gap-4" id="account" popover="auto">
        <div>
          <p className="font-medium">{me.name}</p>
          <p className="text-sm text-muted">{me.email}</p>
        </div>
        <fieldset className="swatches" data-theme-pick>
          <legend className="sr-only">Theme</legend>
          {themes.map((name) => <label data-theme={name} key={name}><input type="radio" name="theme" value={name} />{name[0].toUpperCase() + name.slice(1)}</label>)}
        </fieldset>
        <fieldset className="swatches" data-theme-pick>
          <legend className="sr-only">Brightness</legend>
          <label data-mode="light"><input type="radio" name="mode" value="light" />Light</label>
          <label data-mode="dark"><input type="radio" name="mode" value="dark" />Dark</label>
        </fieldset>
        <ul className="menu sm -mx-2 bg-transparent p-0 shadow-none">
          <li><Link href="/settings"><Icon name="gear" />Settings</Link></li>
          <li><Link href="/sign-in"><Icon name="leave" />Sign out</Link></li>
        </ul>
      </div>
    </>
  )
}

function StoreMenu() {
  return (
    <>
      <button className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl p-1.5 text-start hover:bg-hover" popoverTarget="store-menu" aria-label={`${store.name}, choose a shop`}>
        <Logo className="size-7 shrink-0" />
        <span className="side-word truncate font-semibold tracking-tight">{store.name}</span>
        <Icon name="down" className="side-word ms-auto size-3.5 text-muted" />
      </button>
      <ul className="dropdown menu w-60" id="store-menu" popover="auto">
        <li className="menu-title">Your shops</li>
        {shops.map((shop) => (
          <li key={shop.id}><Link href="/settings#shops"><span className="size-2.5 rounded-[3px]" style={{ background: shop.color }} />{shop.name}</Link></li>
        ))}
      </ul>
    </>
  )
}

export function Shell({ children }) {
  return (
    <div className="flex min-h-dvh">
      <a className="btn primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#content">Skip to the page</a>
      <aside className="side sticky top-0 flex h-dvh shrink-0 flex-col gap-4 overflow-y-auto p-3 [scrollbar-width:thin] max-lg:hidden">
        <div className="flex items-center"><StoreMenu /></div>
        <nav className="grid gap-4" aria-label="Main"><Nav groups={menu} /></nav>
        <div className="side-foot mt-auto flex gap-1 pt-2">
          <Link className="btn icon ghost sm" href="/help" aria-label="Help"><Icon name="help" /></Link>
          <button className="btn icon ghost sm" data-shrink aria-label="Shrink or widen the sidebar"><Icon name="side" /></button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:py-2 lg:pe-2">
        <div className="sheet flex-1 bg-surface lg:rounded-card lg:shadow-[0_0_0_1px_var(--ui-line)]">
          <div className="sticky top-0 z-20 flex items-center gap-2 rounded-t-card border-b border-line bg-surface px-4 py-2.5 sm:px-6" data-topbar>
            <button className="btn icon ghost lg:hidden" command="show-modal" commandfor="phone-menu" aria-label="Menu"><Icon name="menu" /></button>
            <button className="flex h-9 w-full max-w-80 items-center gap-2.5 rounded-full bg-hover px-3.5 text-sm text-muted hover:text-ink" command="show-modal" commandfor="search">
              <Icon name="search" className="size-4" />Search<kbd className="kbd sm ms-auto max-sm:hidden">Ctrl K</kbd>
            </button>
            <div className="ms-auto flex items-center gap-1.5">
              <Link className="btn sm primary max-sm:hidden" href="/orders/new"><Icon name="plus" />New order</Link>
              <button className="btn icon ghost" command="show-modal" commandfor="alerts" aria-label="Alerts">
                <span className="indicator"><Icon name="bell" className="size-4.5" /><span className="status danger" data-alert-mark /></span>
              </button>
              <Account />
            </div>
          </div>
          <main id="content" className="pb-24 lg:pb-6">{children}</main>
        </div>
      </div>

      <nav className="dock glass fixed inset-x-3 bottom-3 z-30 lg:hidden" aria-label="Shortcuts">
        <Dock links={[['/', 'Today', 'sun'], ['/live', 'Live', 'live'], ['/orders', 'Orders', 'bag'], ['/messages', 'Messages', 'chat'], ['/stock', 'Stock', 'box']]} />
      </nav>
      <dialog className="drawer left sm" id="phone-menu" closedby="any" aria-label="Menu">
        <div className="flex items-center justify-between">
          <p className="drawer-title">{store.name}</p>
          <button className="btn icon ghost sm" command="close" commandfor="phone-menu" aria-label="Close menu"><Icon name="close" /></button>
        </div>
        <nav className="grid gap-4" aria-label="All pages"><Nav groups={menu} /></nav>
        <Link className="btn mt-2" href="/help">Help</Link>
      </dialog>
      <Search />
      <Alerts />
    </div>
  )
}
