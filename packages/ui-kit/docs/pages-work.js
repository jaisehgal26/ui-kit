/* Single pages for the people running the store. templates.js puts them in order. */
const icon = (d) => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const plus = icon('<path d="M8 3v10M3 8h10"/>')

/* ---- Orders dashboard ---- */

const parcels = [['Mei', 1], ['Jonas', 1], ['Aisha', 1], ['Carlos', 1], ['Priya', 1], ['Tomas', 1], ['Ines', 1], ['Noor', 1], ['Leo', 1], ['Hana', 0], ['Samir', 0], ['Freya', 0], ['Otis', 0], ['Yuki', 0], ['Clara', 0], ['Ben', 0]]
const parcel = ([name, packed]) => `          <label class="group relative grid cursor-pointer justify-items-center gap-1 rounded-2xl p-2 text-xs shadow-[inset_0_0_0_1px_color-mix(in_oklab,currentColor_40%,transparent)] transition-colors hover:shadow-[inset_0_0_0_2px_currentColor] has-checked:bg-surface has-checked:text-ink has-checked:shadow-none has-focus-visible:outline-2 has-focus-visible:outline-current">
            <input type="checkbox" class="absolute inset-0 cursor-pointer opacity-0 checked:[counter-increment:packed]" aria-label="${name}, packed"${packed ? ' checked' : ''}>
            <svg class="w-full max-w-12" viewBox="0 0 48 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
              <path class="fill-current/15" d="M8 17h32v19H8z"/>
              <path class="opacity-100 transition-opacity group-has-checked:opacity-0" d="M8 17 2 9h15l7 8 7-8h15l-6 8"/>
              <path class="fill-current/40 opacity-0 transition-opacity group-has-checked:opacity-100" d="M20 17h8v8h-8z"/>
            </svg>
            <span aria-hidden="true">${name}</span>
          </label>`
const order = (name, what, total, face, color) => `            <li tabindex="0">
              <p class="flex items-center justify-between gap-2"><span class="font-medium">${name}</span><span class="text-sm tabular-nums">${total}</span></p>
              <p class="mt-1 flex items-center justify-between gap-2 text-sm text-muted">${what}<span class="avatar xs ${color}" role="img" aria-label="Packed by ${face[1]}">${face[0]}</span></p>
            </li>`
const mei = [['MT', 'Mei'], 'primary']
const jonas = [['JW', 'Jonas'], 'info']
const column = (title, color, empty, rows) => `        <section>
          <h3 class="kanban-title"><span class="status ${color}"></span>${title} <span data-count>${rows.length}</span></h3>
          <ul data-empty="${empty}">
${rows.map((r) => order(...r)).join('\n')}
          </ul>
        </section>`
const low = (name, left, max, color) => `          <li class="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 py-3"><span>${name}</span><span class="text-sm text-muted tabular-nums">${left} left</span><progress class="progress sm col-span-2 ${color}" value="${left}" max="${max}" aria-label="${name} left in stock"></progress></li>`

const dashboard = `<div class="mx-auto grid max-w-[1280px] grid-cols-1 gap-5 p-4">
  <a class="btn primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#content">Skip to the page</a>
  <header class="navbar glass sticky top-4 z-20">
    <a class="ps-2 font-semibold tracking-tight" href="#">Fieldhouse</a>
    <nav class="max-sm:hidden" aria-label="Main">
      <a href="#" aria-current="page">Orders</a>
      <a href="#">Products</a>
      <a href="#">Customers</a>
      <a class="max-md:hidden" href="#">Reports</a>
    </nav>
    <div>
      <button class="btn primary">${plus}New order</button>
      <span class="avatar primary" role="img" aria-label="Mei Tanaka">MT</span>
    </div>
  </header>

  <main class="grid grid-cols-1 gap-5" id="content">
    <section class="card primary gap-6 rounded-[2.25rem] p-6 [counter-reset:packed] sm:p-9">
      <div class="order-2 grid grid-cols-4 gap-2 sm:grid-cols-8 xl:grid-cols-16" role="group" aria-label="Parcels for today">
${parcels.map(parcel).join('\n')}
      </div>
      <div class="order-1 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div>
          <h1 class="font-medium">Orders for today</h1>
          <p class="mt-2 text-5xl leading-none font-semibold tracking-tight tabular-nums after:content-[counter(packed)_'_of_16_packed'] sm:text-7xl"></p>
        </div>
        <div>
          <p class="text-sm">The courier comes in</p>
          <div class="countdown plain -mx-2 mt-1" role="timer" data-seconds="6120">
            <div class="text-current"><span class="text-current" data-unit="hours">01</span>hours</div>
            <div class="text-current"><span class="text-current" data-unit="minutes">42</span>minutes</div>
            <div class="text-current"><span class="text-current" data-unit="seconds">00</span>seconds</div>
          </div>
        </div>
      </div>
    </section>

    <section>
      <div class="flex flex-wrap items-center justify-between gap-3 py-2">
        <h2 class="text-xl font-semibold tracking-tight">On the bench</h2>
        <p class="text-sm text-muted">Drag an order to move it along</p>
      </div>
      <div class="kanban">
${column('To pack', 'warning', 'Nothing left to pack', [['Hana Sato', '2 linen shirts', '$128.00', ...mei], ['Samir Haddad', '1 canvas bag', '$32.00', ...jonas], ['Freya Lund', '4 stone mugs', '$72.00', ...mei]])}
${column('Packing', 'info', 'Nobody is packing', [['Otis Reed', '1 wool cap', '$26.00', ...jonas], ['Yuki Mori', '3 notebooks', '$42.00', ...mei]])}
${column('Ready to go', 'success', 'Nothing is ready yet', [['Leo Marchetti', '1 wool blanket', '$96.00', ...jonas], ['Noor Aziz', '2 canvas bags', '$64.00', ...mei]])}
      </div>
    </section>

    <div class="grid grid-cols-1 gap-5 lg:grid-cols-[1.7fr_1fr]">
      <section class="card lg gap-1 overflow-hidden pb-0">
        <h2 class="text-sm text-muted">Sales this week</h2>
        <p class="text-4xl font-semibold tracking-tight"><span class="tally">$6,482</span></p>
        <p class="text-sm"><span class="text-success-text">12% more</span> than last week</p>
        <svg class="-mx-7 mt-auto h-40 w-[calc(100%+3.5rem)] max-w-none text-primary" viewBox="0 0 600 160" preserveAspectRatio="none" fill="none" role="img" aria-label="Sales rose from $620 on Monday to $1,410 on Sunday">
          <path fill="currentColor" fill-opacity="0.14" d="M0 118C50 110 60 92 100 96S160 124 200 112 260 66 300 72 360 100 400 82 460 34 500 40 570 30 600 18V160H0Z"/>
          <path stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke" d="M0 118C50 110 60 92 100 96S160 124 200 112 260 66 300 72 360 100 400 82 460 34 500 40 570 30 600 18"/>
        </svg>
      </section>
      <section class="card lg">
        <h2 class="card-title">Running low</h2>
        <ul class="divide-y divide-line">
${[low('Canvas bag, sand', 3, 40, 'danger'), low('Stone mug', 8, 60, 'warning'), low('Linen shirt, M', 14, 50, 'warning')].join('\n')}
        </ul>
        <button class="btn mt-auto" data-toast="Added to Friday's delivery">Order more for Friday</button>
      </section>
    </div>
  </main>
</div>`

/* ---- Settings ---- */

const line = (id, title, text, on) => `        <label class="flex cursor-pointer items-center justify-between gap-6 py-4">
          <span><span class="font-medium">${title}</span><br><span class="text-sm text-muted">${text}</span></span>
          <input type="checkbox" role="switch" class="toggle" id="${id}"${on ? ' checked' : ''}>
        </label>`

const settings = `<div class="mx-auto max-w-6xl px-4 py-10">
  <a class="btn primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#content">Skip to the page</a>
  <header class="flex flex-wrap items-end justify-between gap-4">
    <h1 class="text-4xl font-semibold tracking-tight">Settings</h1>
    <nav class="tabs" aria-label="Settings">
      <a class="tab" href="#" aria-current="page">Receipts</a>
      <a class="tab" href="#">Store</a>
      <a class="tab" href="#">Billing</a>
    </nav>
  </header>

  <main class="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_24rem]" id="content">
    <form class="grid grid-cols-1 gap-6">
      <section class="card lg gap-5">
        <h2 class="card-title">Look</h2>
        <fieldset class="swatches max-w-none sm:grid-cols-6" data-for="receipt-sample">
          <legend class="mb-3 text-sm text-muted">The color of your receipts</legend>
          <label data-theme="wine"><input type="radio" name="receipt-theme" value="wine">Wine</label>
          <label data-theme="royal"><input type="radio" name="receipt-theme" value="royal" checked>Royal</label>
          <label data-theme="emerald"><input type="radio" name="receipt-theme" value="emerald">Emerald</label>
          <label data-theme="amethyst"><input type="radio" name="receipt-theme" value="amethyst">Amethyst</label>
          <label data-theme="peacock"><input type="radio" name="receipt-theme" value="peacock">Peacock</label>
          <label data-theme="onyx"><input type="radio" name="receipt-theme" value="onyx">Onyx</label>
        </fieldset>
      </section>

      <section class="card lg gap-0 pb-3">
        <h2 class="card-title mb-2">What it says</h2>
        <div class="divide-y divide-line">
${[
  line('show-date', 'Delivery day', 'When the parcel should arrive', true),
  line('show-note', 'Thank-you note', 'Two friendly lines from your team', true),
  line('show-code', 'Discount for next time', '10% off, to use within a month', false),
].join('\n')}
        </div>
      </section>

      <section class="card lg gap-5">
        <h2 class="card-title">Replies</h2>
        <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label class="field">Sender name
            <input class="input" value="Fieldhouse">
          </label>
          <label class="field">Reply address
            <input class="input" type="email" value="help@example.com">
          </label>
        </div>
      </section>

      <div class="flex flex-wrap gap-3">
        <button class="btn primary" type="button" data-toast="Settings saved" data-toast-color="success">Save changes</button>
        <button class="btn ghost" type="reset">Undo changes</button>
      </div>

      <div class="alert danger mt-4">
        <div><strong>Delete this store.</strong> Orders and customers are removed for good.</div>
        <button class="btn sm danger" type="button" command="show-modal" commandfor="delete-store">Delete</button>
      </div>
    </form>

    <aside class="top-6 lg:sticky" aria-label="Preview">
      <div class="pattern primary fade grid place-items-center rounded-[2.25rem] px-4 py-10" id="receipt-sample" data-theme="royal">
        <div class="card w-full max-w-xs gap-0 overflow-hidden p-0 shadow-xl">
          <div class="bg-primary p-6 text-primary-content">
            <p class="font-semibold">Fieldhouse</p>
            <p class="mt-8 text-2xl leading-tight font-semibold tracking-tight">We have your order, Mei</p>
          </div>
          <dl class="grid grid-cols-[1fr_auto] gap-y-2 p-6 text-sm">
            <dt>2 linen shirts</dt><dd class="tabular-nums">$128.00</dd>
            <dt>1 canvas bag</dt><dd class="tabular-nums">$32.00</dd>
            <dt class="border-t border-line pt-3 font-medium">Total</dt><dd class="border-t border-line pt-3 font-medium tabular-nums">$160.00</dd>
          </dl>
          <p class="mx-6 hidden rounded-xl bg-primary/14 p-3 text-center text-sm font-medium text-primary-text in-[body:has(#show-date:checked)]:block">Arrives Thursday, March 18</p>
          <p class="hidden px-6 pt-5 text-sm text-muted in-[body:has(#show-note:checked)]:block">Thank you for buying from a small shop. We packed this one by hand.</p>
          <p class="mx-6 mt-5 hidden rounded-xl border border-dashed border-primary-text p-3 text-center text-sm in-[body:has(#show-code:checked)]:block">Next time, take 10% off with <strong class="font-semibold">AGAIN10</strong></p>
          <p class="p-6 text-sm text-muted">Reply to this email and a person answers.</p>
        </div>
      </div>
      <p class="mt-3 text-center text-sm text-muted">This is what your customers get</p>
    </aside>
  </main>

  <dialog class="modal sm" id="delete-store" closedby="any" aria-labelledby="delete-title">
    <h2 class="modal-title" id="delete-title">Delete Fieldhouse?</h2>
    <p class="mt-2 text-muted">This removes 1,489 orders and cannot be undone.</p>
    <div class="modal-actions">
      <button class="btn" command="close" commandfor="delete-store">Keep store</button>
      <button class="btn danger" command="close" commandfor="delete-store">Delete store</button>
    </div>
  </dialog>
</div>`

/* ---- Sign in ---- */

const awning = Array.from({ length: 9 }, (_, i) => `        <path class="${i % 2 ? 'fill-accent' : 'fill-white'}" d="M${i * 40} 0h40v52a20 20 0 0 1-40 0z"/>`).join('\n')

const signIn = `<main class="grid min-h-dvh grid-cols-1 gap-4 p-4 md:grid-cols-2">
  <section class="card primary relative items-center overflow-hidden rounded-[2.25rem] p-0 max-md:min-h-80">
    <svg class="w-full flex-none drop-shadow-lg" viewBox="0 0 360 74" aria-hidden="true">
${awning}
    </svg>
    <div class="relative mx-auto mt-6 grid w-4/5 max-w-sm flex-1 justify-items-center rounded-t-[1.75rem] border-8 border-b-0 border-current/25 content-start bg-black/35 transition-colors duration-700 in-[body:has(#door-sign:checked)]:bg-[#ffd9a0] in-[body:has(#door-sign:checked)]:border-current/60">
      <svg class="h-14 w-40 text-current/60" viewBox="0 0 160 56" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M80 6 24 56M80 6l56 50"/><circle cx="80" cy="6" r="4" fill="currentColor"/></svg>
      <label class="flip mx-6 -mt-0.5 w-56 max-w-[85%] self-start">
        <input type="checkbox" id="door-sign" aria-label="Turn the door sign to open">
        <div class="rounded-2xl bg-white px-4 py-5 text-center text-[#2a1d18] shadow-xl"><p class="text-3xl font-semibold tracking-tight">Closed</p><p class="mt-1 text-sm">Turn me over</p></div>
        <div class="rounded-2xl bg-[#2a1d18] px-4 py-5 text-center text-white shadow-xl"><p class="text-3xl font-semibold tracking-tight">Open</p><p class="mt-1 text-sm">Good morning</p></div>
      </label>
    </div>
  </section>

  <section class="grid place-items-center py-10">
    <div class="w-full max-w-sm">
      <h1 class="text-4xl font-semibold tracking-tight">Open up shop</h1>
      <p class="mt-2 text-muted">Sign in to see today's orders.</p>
      <form class="mt-8 grid gap-5">
        <label class="validate">Email
          <input class="input lg" type="email" autocomplete="email" placeholder="you@example.com" required>
          <small>Enter an address like you@example.com</small>
        </label>
        <label class="validate">Password
          <input class="input lg" type="password" autocomplete="current-password" minlength="8" required>
          <small>Your password has at least 8 characters</small>
        </label>
        <div class="flex flex-wrap items-center justify-between gap-3 text-sm">
          <label class="flex items-center gap-2.5"><input type="checkbox" class="checkbox" checked>Keep me signed in</label>
          <a class="link" href="#">Forgot password?</a>
        </div>
        <button class="btn primary lg w-full">Sign in</button>
      </form>
      <div class="divider my-6">or</div>
      <button class="btn lg w-full">${icon('<circle cx="5.5" cy="8" r="3"/><path d="M8.5 8H14v2.5M11.5 8v2"/>')}Use a passkey</button>
      <p class="mt-8 text-center text-sm text-muted">New here? <a class="link" href="#">Create an account</a></p>
    </div>
  </section>
</main>`

/* ---- Invoice ---- */

const items = [['Linen shirt, white', 'Sizes S to L', 12, 38], ['Canvas bag, sand', 'With your logo', 40, 21.5], ['Stone mug', 'Boxed in pairs', 24, 11], ['Delivery', 'Two parcels', 1, 18]]
const money = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2 })}`
const net = items.reduce((sum, [, , count, price]) => sum + count * price, 0)
const tax = Math.round(net * 8) / 100

const invoice = `<div class="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-4 py-10 lg:grid-cols-[1fr_21rem] print:block print:p-0">
  <main class="drop-shadow-xl print:drop-shadow-none">
    <article class="bg-surface px-6 pt-8 pb-14 [mask:conic-gradient(from_-45deg_at_bottom,#0000,#000_1deg_89deg,#0000_90deg)_50%/20px_100%] sm:px-12 sm:pt-12">
      <header class="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p class="text-lg font-semibold tracking-tight">Harbor Goods</p>
          <p class="mt-1 text-sm text-muted">14 Quay Street<br>Portland, ME 04101</p>
        </div>
        <span class="-rotate-6 rounded-xl border-[3px] border-warning-text px-4 py-1.5 text-lg font-semibold text-warning-text">Due April 12</span>
      </header>

      <h1 class="mt-12 text-5xl font-semibold tracking-tight sm:text-6xl">${money(net + tax)}</h1>
      <p class="mt-3 text-muted">Invoice 1048 for the spring order</p>

      <dl class="mt-10 grid grid-cols-1 gap-6 border-y border-line py-6 text-sm sm:grid-cols-3">
        <div><dt class="text-muted">Billed to</dt><dd class="mt-1 font-medium">Dockside Café<br>Aisha Bello</dd></div>
        <div><dt class="text-muted">Sent</dt><dd class="mt-1 font-medium">March 13, 2027</dd></div>
        <div><dt class="text-muted">Your reference</dt><dd class="mt-1 font-medium">Spring restock</dd></div>
      </dl>

      <table class="mt-6 w-full text-start">
        <caption class="sr-only">What was ordered</caption>
        <thead class="text-sm text-muted">
          <tr><th class="py-2 text-start font-normal" scope="col">Item</th><th class="py-2 text-end font-normal" scope="col">Count</th><th class="py-2 text-end font-normal max-sm:hidden" scope="col">Each</th><th class="py-2 text-end font-normal" scope="col">Total</th></tr>
        </thead>
        <tbody class="divide-y divide-line">
${items.map(([name, note, count, price]) => `          <tr><td class="py-3.500"><span class="font-medium">${name}</span><br><span class="text-sm text-muted">${note}</span></td><td class="py-3.500 text-end tabular-nums">${count}</td><td class="py-3.500 text-end tabular-nums max-sm:hidden">${money(price)}</td><td class="py-3.500 text-end tabular-nums">${money(count * price)}</td></tr>`).join('\n').replaceAll('py-3.500', 'py-3.5')}
        </tbody>
      </table>

      <dl class="ms-auto mt-4 grid max-w-xs grid-cols-[1fr_auto] gap-y-2 border-t border-line pt-5">
        <dt class="text-muted">Before tax</dt><dd class="text-end tabular-nums">${money(net)}</dd>
        <dt class="text-muted">Tax, 8%</dt><dd class="text-end tabular-nums">${money(tax)}</dd>
        <dt class="text-lg font-semibold">To pay</dt><dd class="text-end text-lg font-semibold tabular-nums">${money(net + tax)}</dd>
      </dl>
    </article>
  </main>

  <aside class="top-6 grid grid-cols-1 gap-4 lg:sticky print:hidden">
    <form class="card lg gap-5">
      <h2 class="card-title">Pay this invoice</h2>
      <fieldset class="grid gap-2">
        <legend class="sr-only">How to pay</legend>
        <label class="card sm cursor-pointer flex-row items-center gap-3 has-checked:ring-2 has-checked:ring-primary-text"><input type="radio" class="radio" name="pay" id="pay-card" checked>Card ending 6411</label>
        <label class="card sm cursor-pointer flex-row items-center gap-3 has-checked:ring-2 has-checked:ring-primary-text"><input type="radio" class="radio" name="pay" id="pay-bank">Bank transfer</label>
      </fieldset>
      <p class="hidden text-sm text-muted in-[body:has(#pay-card:checked)]:block">You are charged today. The receipt goes to aisha@example.com.</p>
      <p class="hidden text-sm text-muted in-[body:has(#pay-bank:checked)]:block">Write 1048 in the reference, so we can match your payment. It takes 1 to 2 days.</p>
      <button class="btn primary lg" type="button">
        <span class="hidden in-[body:has(#pay-card:checked)]:inline">Pay ${money(net + tax)}</span>
        <span class="hidden in-[body:has(#pay-bank:checked)]:inline">Show the bank details</span>
      </button>
    </form>
    <a class="btn" href="#">Download as PDF</a>
    <p class="text-center text-sm text-muted">Something wrong? <a class="link" href="#">Ask about this invoice</a></p>
  </aside>
</div>`

export const workPages = [
  { id: 'sign-in', name: 'Sign in', summary: 'A shop door with a sign you can turn, beside a form that explains mistakes.', uses: ['flip', 'validate', 'input', 'checkbox', 'button', 'divider', 'link'], html: signIn },
  { id: 'dashboard', name: 'Orders dashboard', summary: 'Parcels you tick off before the courier comes, a board, sales and stock.', uses: ['navbar', 'countdown', 'kanban', 'tally', 'progress', 'avatar', 'button'], html: dashboard },
  { id: 'settings', name: 'Settings', summary: 'Choices on one side and the receipt they change on the other.', uses: ['swatches', 'toggle', 'pattern', 'input', 'tabs', 'alert', 'modal', 'button'], html: settings },
  { id: 'invoice', name: 'Invoice', summary: 'A paper invoice that prints cleanly, with a panel to pay it.', uses: ['card', 'radio', 'button', 'link'], html: invoice },
]
