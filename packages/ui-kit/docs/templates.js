import { moreTemplates } from './more-templates.js'

const icon = (d) => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const box = icon('<path d="M2.500 5 8 2l5.500 3v6L8 14l-5.500-3zM2.500 5 8 8l5.500-3M8 8v6"/>')
const tag = icon('<path d="M8.500 2H13a1 1 0 0 1 1 1v4.500L8 13.500 2.500 8z"/>')
const person = icon('<circle cx="8" cy="5.500" r="2.500"/><path d="M3 13.500c.5-2.500 2.500-3.500 5-3.500s4.500 1 5 3.500"/>')
const chart = icon('<path d="M3 13V8M8 13V3M13 13V6"/>')

const row = (id, name, status, color, placed, total) => `          <tr>
            <td><input type="checkbox" class="checkbox" aria-label="Select order ${id}"></td>
            <td><span class="font-medium">${name}</span> <span class="text-muted max-sm:block">#${id}</span></td>
            <td><span class="badge dot${color}">${status}</span></td>
            <td class="text-muted max-md:hidden">${placed}</td>
            <td class="text-end tabular-nums">${total}</td>
          </tr>`

const plan = (name, price, note, items, words, button) => `    <section class="card${words} lg">
      <h2 class="card-title">${name}</h2>
      <p><span class="text-4xl font-semibold tracking-tight">${price}</span> <span class="text-sm">a month</span></p>
      <p class="text-sm">${note}</p>
      <ul class="grid gap-2 border-t border-current/15 pt-4 text-sm">
${items.map((i) => `        <li>${i}</li>`).join('\n')}
      </ul>
      <div class="card-actions"><button class="btn w-full${button}">Choose ${name}</button></div>
    </section>`

const list = [
  {
    id: 'dashboard',
    name: 'Orders dashboard',
    summary: 'A sidebar, a sales panel, a progress ring and an orders table.',
    uses: ['menu', 'card', 'tabs', 'button', 'table', 'badge', 'checkbox'],
    html: `<div class="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-6 p-4 lg:grid-cols-[216px_minmax(0,1fr)]">
  <nav class="glass sticky top-4 z-10 rounded-3xl p-2" aria-label="Main">
    <p class="px-3 pt-3 pb-2 font-semibold max-lg:hidden">Fieldhouse</p>
    <ul class="menu bg-transparent p-1 shadow-none max-lg:flex-row max-lg:overflow-x-auto max-lg:[scrollbar-width:none]">
      <li><a href="#" aria-current="page">${box}Orders</a></li>
      <li><a href="#">${tag}Products</a></li>
      <li><a href="#">${person}Customers</a></li>
      <li><a href="#">${chart}Reports</a></li>
    </ul>
  </nav>

  <main class="grid grid-cols-1 gap-4">
    <header class="flex flex-wrap items-center justify-between gap-3">
      <h1 class="text-3xl font-semibold tracking-tight">Orders</h1>
      <div class="flex flex-wrap gap-2">
        <div class="tabs" role="radiogroup" aria-label="Period">
          <label class="tab"><input type="radio" name="period">7 days</label>
          <label class="tab"><input type="radio" name="period" checked>30 days</label>
          <label class="tab"><input type="radio" name="period">90 days</label>
        </div>
        <button class="btn primary">New order</button>
      </div>
    </header>

    <div class="grid gap-4 md:grid-cols-[minmax(0,1fr)_260px]">
      <section class="card primary">
        <p class="text-sm">Sales</p>
        <p class="text-[2.75rem] leading-none font-semibold tracking-tight">$90,857</p>
        <svg class="mt-3 h-44 w-full" viewBox="0 0 600 180" preserveAspectRatio="none" fill="none" role="img" aria-label="Sales rose from $2,900 to $3,600 a day">
          <path d="M0 112L45 96L90 124L135 88L180 104L225 72L270 84L315 60L360 78L405 48L450 66L495 34L540 52L600 24V180H0Z" fill="currentColor" fill-opacity="0.16"/>
          <path d="M0 112L45 96L90 124L135 88L180 104L225 72L270 84L315 60L360 78L405 48L450 66L495 34L540 52L600 24" stroke="currentColor" stroke-width="2.25" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
        </svg>
      </section>
      <section class="card items-center justify-between">
        <div class="relative size-36">
          <svg class="-rotate-90" viewBox="0 0 200 200" fill="none" stroke-width="15" stroke-linecap="round" aria-hidden="true">
            <circle class="stroke-primary/15" cx="100" cy="100" r="86"/>
            <circle class="stroke-primary" cx="100" cy="100" r="86" stroke-dasharray="540" stroke-dashoffset="324"/>
          </svg>
          <p class="absolute inset-0 grid place-content-center text-center"><strong class="text-3xl leading-none font-semibold">2/5</strong> <span class="text-sm text-muted">fulfilled</span></p>
        </div>
        <dl class="grid w-full grid-cols-2 gap-y-2 text-sm">
          <dt class="text-muted">Orders</dt><dd class="text-end tabular-nums">1,489</dd>
          <dt class="text-muted">Average</dt><dd class="text-end tabular-nums">$61.02</dd>
        </dl>
      </section>
    </div>

    <section class="card gap-0 overflow-x-auto p-0">
      <table class="table">
        <thead>
          <tr>
            <th><input type="checkbox" class="checkbox" aria-label="Select all orders"></th>
            <th>Customer</th><th>Status</th><th class="max-md:hidden">Placed</th><th class="text-end">Total</th>
          </tr>
        </thead>
        <tbody>
${[
  row(4821, 'Mei Tanaka', 'Unfulfilled', ' warning', '4 min ago', '$128.00'),
  row(4820, 'Jonas Weber', 'Unfulfilled', ' warning', '22 min ago', '$64.50'),
  row(4819, 'Aisha Bello', 'Fulfilled', ' success', '1 hr ago', '$212.00'),
  row(4818, 'Carlos Mendes', 'Fulfilled', ' success', '2 hr ago', '$39.00'),
  row(4817, 'Priya Raman', 'Refunded', '', '3 hr ago', '$86.25'),
].join('\n')}
        </tbody>
      </table>
    </section>
  </main>
</div>`,
  },
  {
    id: 'sign-in',
    name: 'Sign in',
    summary: 'A sign-in form beside a bold panel.',
    uses: ['card', 'input', 'checkbox', 'button'],
    html: `<main class="grid min-h-dvh gap-4 p-4 md:grid-cols-2">
  <section class="card primary justify-between p-8 max-md:hidden">
    <p class="font-semibold">Fieldhouse</p>
    <h2 class="max-w-[14ch] text-5xl leading-[1.05] font-semibold tracking-tight">Every order, in one calm place.</h2>
  </section>
  <section class="grid place-items-center py-10">
    <form class="grid w-full max-w-sm gap-5">
      <h1 class="text-3xl font-semibold tracking-tight">Sign in</h1>
      <label class="field">Email
        <input class="input lg" type="email" autocomplete="email" placeholder="you@example.com" required>
      </label>
      <label class="field">Password
        <input class="input lg" type="password" autocomplete="current-password" required>
      </label>
      <div class="flex items-center justify-between gap-3 text-sm">
        <label class="flex items-center gap-2.5"><input type="checkbox" class="checkbox" checked>Keep me signed in</label>
        <a class="text-primary-text underline underline-offset-4" href="#">Forgot password?</a>
      </div>
      <button class="btn primary lg w-full">Sign in</button>
      <p class="text-center text-sm text-muted">New here? <a class="text-primary-text underline underline-offset-4" href="#">Create an account</a></p>
    </form>
  </section>
</main>`,
  },
  {
    id: 'pricing',
    name: 'Pricing',
    summary: 'Three plans, with the recommended one in the brand color.',
    uses: ['tabs', 'card', 'button'],
    html: `<main class="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 py-16">
  <header class="grid justify-items-center gap-6 text-center">
    <h1 class="max-w-[18ch] text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">Pay for the orders you ship</h1>
    <div class="tabs" role="radiogroup" aria-label="Billing">
      <label class="tab"><input type="radio" name="billing" checked>Monthly</label>
      <label class="tab"><input type="radio" name="billing">Yearly</label>
    </div>
  </header>
  <div class="grid items-stretch gap-4 md:grid-cols-3">
${[
  plan('Starter', '$0', 'For trying things out.', ['50 orders', '1 person', 'Email help'], '', ''),
  plan('Growth', '$29', 'For busy stores with a team.', ['2,000 orders', '5 people', 'Reports', 'Help within a day'], ' primary', ''),
  plan('Scale', '$99', 'For several stores at once.', ['Unlimited orders', 'Unlimited people', 'API access', 'Help within an hour'], '', ' primary soft'),
].join('\n')}
  </div>
</main>`,
  },
  {
    id: 'settings',
    name: 'Settings',
    summary: 'Page links, form fields, switches and a delete confirmation.',
    uses: ['menu', 'input', 'select', 'toggle', 'button', 'modal', 'alert'],
    html: `<div class="mx-auto grid max-w-4xl grid-cols-1 items-start gap-8 px-4 py-10 md:grid-cols-[200px_minmax(0,1fr)]">
  <nav aria-label="Settings">
    <ul class="menu bg-transparent p-0 shadow-none max-md:flex-row max-md:overflow-x-auto">
      <li><a href="#" aria-current="page">Store</a></li>
      <li><a href="#">Team</a></li>
      <li><a href="#">Billing</a></li>
    </ul>
  </nav>
  <main class="grid gap-6">
    <h1 class="text-3xl font-semibold tracking-tight">Store settings</h1>
    <form class="card lg">
      <h2 class="card-title">Details</h2>
      <div class="grid gap-5 sm:grid-cols-2">
        <label class="field">Store name
          <input class="input" value="Fieldhouse">
        </label>
        <label class="field">Currency
          <select class="select">
            <option>US dollar</option>
            <option>Indian rupee</option>
          </select>
        </label>
        <label class="field sm:col-span-2">Support email
          <input class="input" type="email" value="help@example.com">
          <small>Customers can reply to this address</small>
        </label>
      </div>
      <div class="card-actions"><button class="btn primary">Save changes</button></div>
    </form>
    <section class="card gap-0 divide-y divide-line py-2">
      <label class="flex items-center justify-between gap-4 py-3">Hold risky orders <input type="checkbox" role="switch" class="toggle" checked></label>
      <label class="flex items-center justify-between gap-4 py-3">Email receipts <input type="checkbox" role="switch" class="toggle" checked></label>
      <label class="flex items-center justify-between gap-4 py-3">Weekly summary <input type="checkbox" role="switch" class="toggle"></label>
    </section>
    <div class="alert danger">
      <div><strong>Delete this store.</strong> Orders and customers are removed for good.</div>
      <button class="btn sm danger" command="show-modal" commandfor="delete-store">Delete</button>
    </div>
    <dialog class="modal sm" id="delete-store" closedby="any" aria-labelledby="delete-title">
      <h2 class="modal-title" id="delete-title">Delete Fieldhouse?</h2>
      <p class="mt-2 text-muted">This removes 1,489 orders and cannot be undone.</p>
      <div class="modal-actions">
        <button class="btn" command="close" commandfor="delete-store">Keep store</button>
        <button class="btn danger" command="close" commandfor="delete-store">Delete store</button>
      </div>
    </dialog>
  </main>
</div>`,
  },
]

// Pages for visitors first, then pages for the people running the store.
const order = ['landing', 'product', 'pricing', 'sign-in', 'dashboard', 'team', 'settings']
export const templates = order.map((id) => [...list, ...moreTemplates].find((t) => t.id === id))
