/* The frame around every page: menu, search, the bag and the footer. */
import Link from 'next/link'
import { categories, products } from '@/data/products'
import { shop } from '@/data/shop'
import { Art } from './art'
import { Icon, Logo } from './icons'
import { Nav } from './nav'
import { Bag, Free, money, Sums } from './parts'

const links = [...categories.map(({ id, name }) => [`/shop/${id}`, name]), ['/lookbook', 'Lookbook'], ['/workshop', 'Workshop']]
const themes = ['wine', 'royal', 'emerald', 'amethyst', 'peacock', 'onyx']

function Search() {
  return (
    <dialog className="command" id="find" data-shortcut="k" closedby="any" aria-label="Search">
      <input role="combobox" aria-expanded="true" aria-controls="find-list" aria-label="Search" placeholder="What are you looking for?" autoComplete="off" />
      <div id="find-list" role="listbox" aria-label="Results">
        <div role="group" aria-label="Products">
          {products.map((product) => <Link role="option" href={`/products/${product.id}`} tabIndex={-1} data-link={product.id} key={product.id}><Art id={product.id} color={`var(--art-${product.id})`} className="size-9" />{product.name}<span className="ms-auto text-muted">{money(product.price)}</span></Link>)}
        </div>
        <div role="group" aria-label="Pages">
          {[['/shop', 'Everything we sell'], ...links, ['/help', 'Delivery and returns'], ['/track', 'Where is my order']].map(([href, name]) => <Link role="option" href={href} tabIndex={-1} key={href}>{name}</Link>)}
        </div>
        <p data-empty hidden>Nothing found. Try “bag” or “blanket”.</p>
      </div>
      <Link className="btn ghost sm m-2" href="/search">Search with filters</Link>
    </dialog>
  )
}

function BagDrawer() {
  return (
    <dialog className="drawer bag-drawer" id="bag" closedby="any" aria-labelledby="bag-title">
      <div className="flex items-center justify-between gap-3">
        <h2 className="drawer-title" id="bag-title">Your bag</h2>
        <button className="btn icon ghost sm" command="close" commandfor="bag" aria-label="Close your bag"><Icon name="close" /></button>
      </div>
      <Bag live="now" className="mx-auto w-48" />
      <ul className="lines" data-live="lines" />
      <div data-bag-full hidden>
        <div className="grid gap-2"><Free /></div>
        <div className="mt-4"><Sums /></div>
        <div className="mt-5 grid grid-cols-2 gap-2"><Link className="btn lg" href="/bag">See your bag</Link><Link className="btn primary lg" href="/checkout">Check out</Link></div>
      </div>
      <div className="grid justify-items-center gap-3 text-center" data-bag-empty hidden><p className="text-muted">Nothing in it yet.</p><Link className="btn" href="/shop">See everything</Link></div>
    </dialog>
  )
}

function Footer() {
  const columns = [
    ['Shop', [['/shop', 'Everything'], ...categories.map(({ id, name }) => [`/shop/${id}`, name]), ['/lookbook', 'Lookbook']]],
    ['Help', [['/track', 'Where is my order'], ['/help', 'Delivery and returns'], ['/workshop', 'Mending'], ['/saved', 'Saved things']]],
    ['Account', [['/account', 'Orders'], ['/account/addresses', 'Addresses'], ['/account/details', 'Your details'], ['/sign-in', 'Sign in']]],
  ]
  return (
    <footer className="footer-sea" data-mode="dark">
      <Wave />
      <div className="mx-auto grid max-w-[92rem] gap-x-10 gap-y-12 px-4 pt-16 pb-10 sm:px-8 lg:grid-cols-[1.5fr_2fr]">
        <div>
          <p className="max-w-[16ch] text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl">One letter a month, by the ferry</p>
          <form className="mt-6 flex max-w-md flex-wrap gap-2" data-letter>
            <input className="input lg min-w-0 flex-1" type="email" name="email" placeholder="name@example.com" aria-label="Your email address" autoComplete="email" required /><button className="btn neutral lg">Send it to me</button>
          </form>
          <p className="mt-3 text-sm text-muted" data-letter-note role="status">New goods and tide tables. Stop it with one click.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map(([title, list]) => <nav aria-label={title} key={title}><h2 className="mb-2 font-medium text-muted">{title}</h2><ul>{list.map(([href, name]) => <li key={href}><Link className="inline-block py-1.5 hover:underline hover:underline-offset-4" href={href}>{name}</Link></li>)}</ul></nav>)}
        </div>
      </div>
      <div className="mx-auto flex max-w-[92rem] flex-wrap items-center justify-between gap-4 px-4 pb-10 text-sm text-muted sm:px-8">
        <p>© 2027 {shop.name}, {shop.address.join(', ')}</p>
        <div className="flex flex-wrap gap-4">
          <button className="btn sm" popoverTarget="look">Colors of this shop</button>
          <div className="dropdown top end card w-72 gap-4" id="look" popover="auto">
            <fieldset className="swatches" data-theme-pick><legend className="sr-only">Theme</legend>{themes.map((name) => <label data-theme={name} key={name}><input type="radio" name="theme" value={name} />{name[0].toUpperCase() + name.slice(1)}</label>)}</fieldset>
            <div className="flex items-center justify-between gap-4 text-sm font-medium"><span aria-hidden="true">Day or night</span><fieldset className="daynight" data-theme-pick><legend className="sr-only">Brightness</legend><label><input type="radio" name="mode" value="light" />Light</label><label><input type="radio" name="mode" value="dark" />Dark</label></fieldset></div>
          </div>
        </div>
      </div>
    </footer>
  )
}
const Wave = () => <svg className="wave" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 40V20c50-26 100-26 150 0s100 26 150 0 100-26 150 0 100 26 150 0 100-26 150 0 100 26 150 0 100-26 150 0 100 26 150 0v20z" /></svg>

export function Shell({ children }) {
  return (
    <>
      <a className="btn primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#content">Skip to the page</a>
      <header className="top">
        <div className="mx-auto grid max-w-[92rem] grid-cols-[1fr_auto_1fr] items-center gap-3 px-3 py-3 sm:px-7">
          <div className="flex items-center gap-1">
            <button className="btn icon ghost lg:hidden" command="show-modal" commandfor="menu" aria-label="Menu"><Icon name="menu" className="size-5" /></button>
            <nav className="top-links" aria-label="Main"><Nav links={links} /></nav>
          </div>
          <Link className="flex items-center gap-2.5 text-xl font-semibold tracking-tight" href="/" aria-label={`${shop.name}, front page`}><Logo className="size-7" /><span className="max-sm:hidden">{shop.name}</span></Link>
          <div className="flex items-center justify-end gap-0.5">
            <button className="btn icon ghost" command="show-modal" commandfor="find" aria-label="Search" title="Search (Ctrl K)"><Icon name="search" className="size-5" /></button>
            <Link className="btn icon ghost max-sm:hidden" href="/account" aria-label="Your account"><Icon name="person" className="size-5" /></Link>
            <Link className="btn icon ghost" href="/saved"><span className="sr-only">Saved things</span><span className="indicator"><Icon name="heart" className="size-5" /><span className="count" data-saved-count hidden /></span></Link>
            <button className="btn icon ghost" command="show-modal" commandfor="bag" aria-label="Your bag" data-bag-button><span className="indicator"><Icon name="bag" className="size-5" /><span className="count" data-bag-count hidden /></span></button>
          </div>
        </div>
      </header>
      <main id="content">{children}</main>
      <Footer />
      <dialog className="drawer left sm" id="menu" closedby="any" aria-label="Menu">
        <div className="flex items-center justify-between"><p className="drawer-title">{shop.name}</p><button className="btn icon ghost sm" command="close" commandfor="menu" aria-label="Close menu"><Icon name="close" /></button></div>
        <nav className="grid text-2xl font-medium" aria-label="All pages">{[['/shop', 'Everything'], ...links, ['/account', 'Your account'], ['/help', 'Help']].map(([href, name]) => <Link className="py-2" href={href} key={href}>{name}</Link>)}</nav>
      </dialog>
      <BagDrawer />
      <Search />
    </>
  )
}
