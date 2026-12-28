const icon = (d) => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const lines = icon('<path d="M2.500 5h11M2.500 11h11"/>')
const cross = icon('<path d="m4 4 8 8M12 4l-8 8"/>')
const bag = icon('<path d="M3 5.500h10l.7 8H2.300zM5.500 5.500V4a2.500 2.500 0 0 1 5 0v1.500"/>')
const plus = icon('<path d="M8 3v10M3 8h10"/>')
const dots = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="3.500" cy="8" r="1.300"/><circle cx="8" cy="8" r="1.300"/><circle cx="12.500" cy="8" r="1.300"/></svg>'
const tick = icon('<path d="m3.500 8.500 3 3 6-7"/>')

/* ---- Landing page ---- */

const orderRow = (id, name, item, packed) => `            <li>
              <label class="group flex cursor-pointer items-center gap-4 py-3">
                <input type="checkbox" class="checkbox success checked:[counter-increment:packed]" id="${id}"${packed ? ' checked' : ''}>
                <span class="flex-1"><span class="font-medium group-has-checked:line-through">${name}</span><br><span class="text-sm text-muted">${item}</span></span>
                <span class="badge sm dot warning group-has-checked:hidden">Pack now</span>
                <span class="badge sm dot success hidden group-has-checked:inline-flex">Packed</span>
              </label>
            </li>`

const landing = `<div class="mx-auto max-w-[1200px] px-4">
  <a class="btn primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#content">Skip to the page</a>
  <header class="flex items-center justify-between gap-4 py-5">
    <a class="text-lg font-semibold tracking-tight" href="#">Fieldhouse</a>
    <nav class="flex gap-7 text-sm max-md:hidden" aria-label="Main">
      <a class="hover:underline hover:underline-offset-4" href="#day">How it works</a>
      <a class="hover:underline hover:underline-offset-4" href="#price">Price</a>
      <a class="hover:underline hover:underline-offset-4" href="#questions">Questions</a>
    </nav>
    <div class="flex gap-2">
      <a class="btn ghost max-sm:hidden" href="#">Sign in</a>
      <a class="btn primary" href="#">Open your store</a>
      <button class="btn icon md:hidden" command="show-modal" commandfor="site-menu" aria-label="Menu">${lines}</button>
    </div>
  </header>
  <dialog class="drawer left sm" id="site-menu" closedby="any" aria-label="Menu">
    <ul class="menu bg-transparent p-0 shadow-none">
      <li><a href="#day">How it works</a></li>
      <li><a href="#price">Price</a></li>
      <li><a href="#questions">Questions</a></li>
      <li><hr></li>
      <li><a href="#">Sign in</a></li>
    </ul>
    <div class="drawer-actions"><button class="btn" command="close" commandfor="site-menu">Close</button></div>
  </dialog>

  <main id="content">
    <section class="card primary grid grid-cols-1 items-center gap-12 rounded-[2.25rem] p-7 sm:p-12 lg:grid-cols-[1.15fr_1fr] lg:py-20">
      <div>
        <h1 class="max-w-[12ch] text-5xl leading-[1.02] font-semibold tracking-[-0.04em] sm:text-7xl">Pack the last order by five</h1>
        <p class="mt-6 max-w-[42ch] text-lg">Fieldhouse puts every order, from every shop you sell in, on one list. Your team works from the top down and goes home on time.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a class="btn lg" href="#">Open your store</a>
          <a class="btn lg ghost text-current" href="#day">See a day with it</a>
        </div>
      </div>
      <div class="relative pb-10">
        <div class="card gap-1 [counter-reset:packed]">
          <ul class="divide-y divide-line">
${[orderRow('order-mei', 'Mei Tanaka', '2 linen shirts'), orderRow('order-jonas', 'Jonas Weber', 'Canvas bag', 1), orderRow('order-aisha', 'Aisha Bello', '3 wool caps'), orderRow('order-leo', 'Leo Marchetti', 'Wool blanket', 1)].join('\n')}
          </ul>
          <div class="order-first flex items-center justify-between gap-3 pb-2">
            <h2 class="card-title">Today</h2>
            <span class="text-sm text-muted tabular-nums after:content-[counter(packed)_'_of_4_packed']"></span>
          </div>
        </div>
        <div class="toast absolute right-0 bottom-0 max-w-64 sm:-right-4 in-[body:has(#order-mei:checked):has(#order-jonas:checked):has(#order-aisha:checked):has(#order-leo:checked)]:hidden">
          <div>The courier is 10 minutes away</div>
        </div>
        <div class="toast success absolute right-0 bottom-0 hidden max-w-64 sm:-right-4 in-[body:has(#order-mei:checked):has(#order-jonas:checked):has(#order-aisha:checked):has(#order-leo:checked)]:flex">
          <div>All packed. Time to go home</div>
        </div>
      </div>
    </section>

    <div class="marquee mt-14 [--u-gap:4rem]">
      <ul class="text-2xl font-semibold tracking-tight text-muted" aria-label="Shops that pack with Fieldhouse">
        <li>Harbor Goods</li>
        <li>Salt and Rye</li>
        <li>Dockside</li>
        <li>Wren Supply</li>
        <li>Northlight</li>
        <li>Quay Street Books</li>
      </ul>
    </div>

    <section class="py-24" id="day">
      <h2 class="max-w-[18ch] text-4xl leading-tight font-semibold tracking-tight">A day that runs in order</h2>
      <div class="mt-10 grid grid-cols-1 gap-4 md:grid-cols-6">
        <article class="card lg md:col-span-4">
          <p class="text-sm font-medium text-primary-text">9 am</p>
          <h3 class="text-2xl font-semibold tracking-tight">Orders sort themselves</h3>
          <p class="max-w-[48ch] text-muted">Express first, then the oldest. Nobody has to decide what comes next.</p>
          <ol class="steps mt-6">
            <li>Paid</li>
            <li aria-current="step">Packing</li>
            <li>Collected</li>
            <li>Delivered</li>
          </ol>
        </article>
        <article class="card secondary lg md:col-span-2">
          <p class="text-sm font-medium">Noon</p>
          <h3 class="text-2xl font-semibold tracking-tight">Stock keeps count</h3>
          <p>You hear about the last few bags while there is still time to order more.</p>
          <p class="mt-auto pt-6 text-6xl leading-none font-semibold tracking-tight">3 <span class="text-base font-normal tracking-normal">canvas bags left</span></p>
        </article>
        <article class="card lg md:col-span-2">
          <p class="text-sm font-medium text-primary-text">3 pm</p>
          <h3 class="text-2xl font-semibold tracking-tight">Everyone sees the same list</h3>
          <p class="text-muted">Whoever picks up an order puts their face on it.</p>
          <div class="avatars mt-auto pt-6">
            <span class="avatar lg primary solid" role="img" aria-label="Mei Tanaka">MT</span>
            <span class="avatar lg accent solid" role="img" aria-label="Jonas Weber">JW</span>
            <span class="avatar lg secondary solid" role="img" aria-label="Aisha Bello">AB</span>
          </div>
        </article>
        <article class="card lg md:col-span-4">
          <p class="text-sm font-medium text-primary-text">5 pm</p>
          <h3 class="text-2xl font-semibold tracking-tight">The day closes itself</h3>
          <p class="max-w-[48ch] text-muted">Labels, courier list and takings are ready when the last box is taped.</p>
          <dl class="mt-auto grid grid-cols-3 gap-4 border-t border-line pt-5">
            <div><dt class="text-sm text-muted">Orders</dt><dd class="text-2xl font-semibold tabular-nums">16</dd></div>
            <div><dt class="text-sm text-muted">Returns</dt><dd class="text-2xl font-semibold tabular-nums">1</dd></div>
            <div><dt class="text-sm text-muted">Takings</dt><dd class="text-2xl font-semibold"><span class="tally">$976</span></dd></div>
          </dl>
        </article>
      </div>
    </section>

    <section class="grid grid-cols-1 items-end gap-8 border-y border-line py-16 md:grid-cols-2" id="price">
      <h2 class="text-4xl leading-tight font-semibold tracking-tight">One price, however big your team gets</h2>
      <div>
        <p><span class="text-6xl font-semibold tracking-tight">$29</span> a month</p>
        <p class="mt-3 text-muted">Free for your first 50 orders. Leave whenever you like and take your data with you.</p>
      </div>
    </section>

    <section class="grid grid-cols-1 gap-10 py-24 md:grid-cols-[1fr_1.4fr]" id="questions">
      <h2 class="text-4xl leading-tight font-semibold tracking-tight">Before you ask</h2>
      <div class="accordion lg">
        <details name="landing-faq" open>
          <summary>Does it work with the shop I have?</summary>
          <p>Yes. Connect your current shop and orders appear within a minute. Nothing changes for your customers.</p>
        </details>
        <details name="landing-faq">
          <summary>Can I try it with real orders?</summary>
          <p>Your first 50 orders are free, and you do not need a card to start.</p>
        </details>
        <details name="landing-faq">
          <summary>What happens to my data if I leave?</summary>
          <p>Download everything as a spreadsheet. We delete our copy 30 days later.</p>
        </details>
      </div>
    </section>

    <section class="card secondary items-start gap-6 rounded-[2.25rem] p-7 sm:p-12">
      <h2 class="max-w-[16ch] text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">Start with tomorrow's orders</h2>
      <a class="btn lg accent" href="#">Open your store</a>
    </section>
  </main>

  <footer class="flex flex-wrap justify-between gap-x-8 gap-y-4 py-10 text-sm text-muted">
    <p>Fieldhouse</p>
    <nav class="flex flex-wrap gap-x-6 gap-y-3" aria-label="Footer">
      <a class="hover:underline" href="#">Help</a>
      <a class="hover:underline" href="#">Privacy</a>
      <a class="hover:underline" href="#">Terms</a>
    </nav>
  </footer>
</div>`

/* ---- Product page ---- */

const tote = (classes, label) => `<svg class="${classes}" viewBox="0 0 400 450" fill="none" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>
          <ellipse cx="200" cy="424" rx="160" ry="12" fill="#000000" fill-opacity="0.14"/>
          <path d="M150 158V98a50 50 0 0 1 100 0v60" stroke="currentColor" stroke-width="15"/>
          <path d="M150 158V98a50 50 0 0 1 100 0v60" stroke="#000000" stroke-opacity="0.3" stroke-width="15"/>
          <path d="M78 150h244l24 250a18 18 0 0 1-18 20H72a18 18 0 0 1-18-20z" fill="currentColor"/>
          <path d="M322 150l24 250a18 18 0 0 1-18 20h-46l12-270z" fill="#000000" fill-opacity="0.1"/>
          <path d="M77 166h246" stroke="#000000" stroke-opacity="0.22" stroke-width="2" stroke-dasharray="7 5"/>
          <path d="M132 262V116a68 68 0 0 1 136 0v146" stroke="currentColor" stroke-width="17"/>
          <path d="M132 262V116a68 68 0 0 1 136 0v146" stroke="#ffffff" stroke-opacity="0.16" stroke-width="17"/>
          <path d="M126 240h12M126 254h12M262 240h12M262 254h12" stroke="#000000" stroke-opacity="0.35" stroke-width="2"/>
          <rect x="176" y="318" width="48" height="30" rx="4" fill="#ffffff" fill-opacity="0.85"/>
          <path d="M186 333h28" stroke="#000000" stroke-opacity="0.55" stroke-width="3" stroke-linecap="round"/>
        </svg>`

const dye = (value, name, hex, checked) => `          <label title="${name}" style="--shade:${hex}"><input type="radio" name="color" value="${value}" aria-label="${name}"${checked ? ' checked' : ''}></label>`

const goes = (name, price, drawing) => `      <article class="card relative gap-0 p-0">
        <div class="grid h-52 place-items-center rounded-t-card bg-hover text-secondary dark:text-accent">
          <svg class="h-32" viewBox="0 0 160 130" fill="currentColor" aria-hidden="true">${drawing}</svg>
        </div>
        <div class="flex items-center justify-between gap-3 p-5">
          <h3 class="card-title"><a class="after:absolute after:inset-0" href="#">${name}</a></h3>
          <p class="tabular-nums">${price}</p>
        </div>
      </article>`

const product = `<div class="mx-auto max-w-[1200px] px-4">
  <a class="btn primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#content">Skip to the page</a>
  <header class="flex items-center justify-between gap-4 py-5">
    <a class="text-lg font-semibold tracking-tight" href="#">Harbor Goods</a>
    <button class="btn" command="show-modal" commandfor="cart">${bag}Bag <span class="badge sm primary solid">1</span></button>
  </header>

  <main id="content">
    <nav aria-label="Breadcrumb">
      <ol class="breadcrumbs">
        <li><a href="#">Shop</a></li>
        <li><a href="#">Bags</a></li>
        <li aria-current="page">Canvas bag</li>
      </ol>
    </nav>

    <form class="group mt-6 grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.25fr_1fr]">
      <div class="grid grid-cols-2 gap-4 text-[#cdb98f] group-has-[[value=olive]:checked]:text-[#737a4c] group-has-[[value=rust]:checked]:text-[#b45f3f] group-has-[[value=ink]:checked]:text-[#3c414d]">
        <div class="col-span-2 grid place-items-center rounded-[2rem] bg-hover px-8 py-10">
        ${tote('h-80 max-w-full sm:h-[460px]', 'Canvas bag with two shoulder straps')}
        </div>
        <figure class="flex flex-col justify-between gap-3.5 rounded-card bg-current p-5">
          <svg class="h-24 self-center text-black/40" viewBox="0 0 160 96" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M20 14h120v66a8 8 0 0 1-8 8H28a8 8 0 0 1-8-8z"/>
            <path d="M28 22h104v58H28z" stroke-dasharray="6 4"/>
            <path d="M20 14h120" stroke-width="5"/>
          </svg>
          <figcaption class="self-start rounded-full bg-black/70 px-3 py-1.5 text-sm text-white">Inside pocket for keys</figcaption>
        </figure>
        <figure class="card justify-between text-ink">
          <svg class="h-24 self-center" viewBox="0 0 160 96" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M48 24h64l7 62H41z"/>
            <path d="M64 24v-6a16 14 0 0 1 32 0v6"/>
            <path d="M34 92h92M34 88v8M126 88v8M134 24v62M130 24h8M130 86h8" stroke-opacity="0.5"/>
          </svg>
          <figcaption class="text-sm">38 cm wide, 42 cm tall</figcaption>
        </figure>
      </div>

      <div class="grid gap-7 lg:sticky lg:top-6">
        <div>
          <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">Canvas bag</h1>
          <p class="mt-3 text-2xl tabular-nums">$32.00</p>
          <p class="mt-4 max-w-[46ch] text-muted">Heavy cotton that stands up on its own and softens with use. The straps are long enough to go over a winter coat.</p>
        </div>
        <fieldset class="shades lg">
          <legend class="mb-3 text-sm font-medium">Color</legend>
${[dye('natural', 'Natural', '#cdb98f', true), dye('olive', 'Olive', '#737a4c'), dye('rust', 'Rust', '#b45f3f'), dye('ink', 'Ink', '#3c414d')].join('\n')}
        </fieldset>
        <fieldset>
          <legend class="mb-3 text-sm font-medium">Straps</legend>
          <div class="tabs">
            <label class="tab"><input type="radio" name="straps" checked>Shoulder</label>
            <label class="tab"><input type="radio" name="straps">Hand</label>
          </div>
        </fieldset>
        <div class="flex items-end gap-3">
          <label class="field">Quantity
            <select class="select lg w-24">
              <option>1</option>
              <option>2</option>
              <option>3</option>
            </select>
          </label>
          <button class="btn primary lg flex-1" type="button" command="show-modal" commandfor="cart">Add to bag</button>
        </div>
        <p class="flex items-center gap-2 text-sm"><span class="badge success dot">In stock</span>Order by noon and it ships today</p>
        <div class="accordion">
          <details name="product">
            <summary>Material and care</summary>
            <p>Unlined cotton canvas, 510 g per square meter. Wash cold and hang to dry.</p>
          </details>
          <details name="product">
            <summary>Shipping</summary>
            <p>Standard takes 3 to 5 days and is free over $50. Express arrives the next day for $12.</p>
          </details>
          <details name="product">
            <summary>Returns</summary>
            <p>Send it back within 30 days, unused, for a full refund.</p>
          </details>
        </div>
      </div>
    </form>

    <section class="py-20">
      <h2 class="text-3xl font-semibold tracking-tight">Goes with it</h2>
      <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
${[
  goes('Linen shirt', '$48.00', '<path d="M56 8 20 28l12 30 16-6v70h64V52l16 6 12-30-36-20a24 14 0 0 1-48 0z"/><path d="M80 24v98" stroke="#000000" stroke-opacity="0.25" stroke-width="2"/>'),
  goes('Wool cap', '$24.00', '<path d="M32 86a48 58 0 0 1 96 0z"/><rect x="26" y="84" width="108" height="26" rx="10"/><path d="M50 88v18M66 88v18M82 88v18M98 88v18M114 88v18" stroke="#000000" stroke-opacity="0.22" stroke-width="2"/>'),
  goes('Work apron', '$56.00', '<path d="M58 34h44l6 28 20 8v52H32V70l20-8z"/><path d="M58 36a22 28 0 0 1 44 0" fill="none" stroke="currentColor" stroke-width="5"/><path d="M56 82h48v24H56z" fill="none" stroke="#000000" stroke-opacity="0.28" stroke-width="2"/>'),
].join('\n')}
      </div>
    </section>
  </main>

  <dialog class="drawer" id="cart" closedby="any" aria-labelledby="cart-title">
    <div class="flex items-center justify-between gap-3">
      <h2 class="drawer-title" id="cart-title">Your bag</h2>
      <button class="btn icon ghost" command="close" commandfor="cart" aria-label="Close">${cross}</button>
    </div>
    <div class="flex items-center gap-4 border-b border-line pb-4">
      <span class="grid size-20 shrink-0 place-items-center rounded-box bg-hover text-[#cdb98f]">
        ${tote('h-16')}
      </span>
      <p class="flex-1"><span class="font-medium">Canvas bag</span><br><span class="text-sm text-muted">Natural, shoulder straps</span></p>
      <p class="tabular-nums">$32.00</p>
    </div>
    <div class="grid gap-2 text-sm">
      <p>Add $18.00 more for free shipping</p>
      <progress class="progress" value="32" max="50" aria-label="Progress to free shipping"></progress>
    </div>
    <div class="drawer-actions grid">
      <p class="flex justify-between font-medium"><span>Total</span><span class="tabular-nums">$32.00</span></p>
      <button class="btn primary lg">Check out</button>
    </div>
  </dialog>
</div>`

/* ---- Team page ---- */

const people = [
  ['Mei Tanaka', 'mei@example.com', 'Owner', 'Now', 'primary', true],
  ['Jonas Weber', 'jonas@example.com', 'Manager', '12 min ago', 'info', true],
  ['Aisha Bello', 'aisha@example.com', 'Packer', '2 hr ago', 'success', false],
  ['Carlos Mendes', 'carlos@example.com', 'Packer', 'Yesterday', 'warning', false],
  ['Priya Raman', 'priya@example.com', 'Accountant', 'Dec 19', 'accent', false],
]
const roleColor = { Owner: ' primary', Manager: ' info' }
const initials = (name) => name.split(' ').map((w) => w[0]).join('')
const key = (name) => name.split(' ')[0].toLowerCase()

const personRow = ([name, email, role, seen, color, online]) => `            <tr>
              <td class="py-2.5">
                <div class="flex items-center gap-3">
                  <span class="avatar ${color}${online ? ' online' : ''}" aria-hidden="true">${initials(name)}</span>
                  <span class="min-w-0"><span class="font-medium">${name}</span><br><span class="text-sm text-muted">${email}</span></span>
                </div>
              </td>
              <td class="max-sm:hidden"><span class="badge${roleColor[role] ?? ''}">${role}</span></td>
              <td class="text-muted max-md:hidden">${online ? '<span class="sr-only">Online, active </span>' : ''}${seen}</td>
              <td class="text-end">
                <button class="btn icon ghost sm" popovertarget="more-${key(name)}" aria-label="More for ${name}">${dots}</button>
                <ul class="dropdown end menu" id="more-${key(name)}" popover="auto">
                  <li><button>Change role</button></li>
                  <li><button>Reset password</button></li>${role === 'Owner' ? '' : `
                  <li><hr></li>
                  <li><button class="danger" command="show-modal" commandfor="remove-person">Remove</button></li>`}
                </ul>
              </td>
            </tr>`

const can = (what, ...who) => `            <tr><th class="font-normal" scope="row">${what}</th>${who.map((yes) => `<td>${yes ? `<span class="inline-flex size-5 text-success-text">${tick}</span><span class="sr-only">Yes</span>` : '<span class="text-muted" aria-hidden="true">–</span><span class="sr-only">No</span>'}</td>`).join('')}</tr>`

const shifts = [
  ['MT', 'Mei', '8 to 3', 'col-start-1 col-span-7', 'bg-primary text-primary-content'],
  ['JW', 'Jonas', '9 to 5', 'col-start-2 col-span-8', 'bg-info text-info-content'],
  ['AB', 'Aisha', '12 to 6', 'col-start-5 col-span-6', 'bg-accent text-accent-content'],
]

const team = `<div class="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 py-10">
  <a class="btn primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#content">Skip to the page</a>
  <header class="flex flex-wrap items-end justify-between gap-4">
    <div>
      <nav aria-label="Breadcrumb">
        <ol class="breadcrumbs">
          <li><a href="#">Fieldhouse</a></li>
          <li aria-current="page">Team</li>
        </ol>
      </nav>
      <h1 class="mt-2 text-4xl font-semibold tracking-tight">Team</h1>
    </div>
    <button class="btn primary" command="show-modal" commandfor="invite">${plus}Invite someone</button>
  </header>

  <main class="grid grid-cols-1 gap-10" id="content">
    <section class="card lg gap-4" aria-labelledby="today-title">
      <h2 class="card-title" id="today-title">In the shop today</h2>
      <ul class="grid gap-2">
${shifts.map(([initials, name, hours, place, color]) => `        <li class="grid grid-cols-10 rounded-full bg-hover"><span class="flex items-center gap-2.5 rounded-full p-1.5 pe-4 ${place} ${color}"><span class="grid size-8 flex-none place-items-center rounded-full bg-surface text-xs font-semibold text-ink" aria-hidden="true">${initials}</span><span class="truncate text-sm font-medium">${name}, ${hours}</span></span></li>`).join('\n')}
      </ul>
      <p class="grid grid-cols-10 text-sm whitespace-nowrap text-muted" aria-hidden="true"><span class="col-span-4">8 am</span><span class="col-span-4">Noon</span><span class="col-span-2 text-end">6 pm</span></p>
    </section>

    <section class="grid grid-cols-1 gap-4" aria-label="People">
      <div class="flex flex-wrap items-center gap-3">
        <input class="input max-w-72" type="search" placeholder="Search by name or email" aria-label="Search people">
        <select class="select w-40" aria-label="Role">
          <option>All roles</option>
          <option>Manager</option>
          <option>Packer</option>
          <option>Accountant</option>
        </select>
        <p class="ms-auto text-sm text-muted">5 of 10 seats used</p>
      </div>
      <div class="card gap-0 overflow-x-auto p-0">
        <table class="table">
          <thead><tr><th>Person</th><th class="max-sm:hidden">Role</th><th class="max-md:hidden">Last active</th><th><span class="sr-only">Actions</span></th></tr></thead>
          <tbody>
${people.map(personRow).join('\n')}
          </tbody>
        </table>
      </div>
    </section>

    <section>
      <h2 class="text-xl font-semibold tracking-tight">Waiting to join</h2>
      <div class="card mt-4 flex-row flex-wrap items-center gap-x-4 gap-y-3">
        <span class="avatar" aria-hidden="true">NO</span>
        <p class="min-w-0 flex-1 basis-48"><span class="font-medium">noor@example.com</span><br><span class="text-sm text-muted">Invited 2 days ago as Packer</span></p>
        <div class="flex gap-2">
          <button class="btn sm">Send again</button>
          <button class="btn sm ghost">Cancel invite</button>
        </div>
      </div>
    </section>

    <section>
      <h2 class="text-xl font-semibold tracking-tight">What each role can do</h2>
      <div class="card mt-4 gap-0 overflow-x-auto p-0">
        <table class="table">
          <thead><tr><th><span class="sr-only">Permission</span></th><th>Packer</th><th>Accountant</th><th>Manager</th></tr></thead>
          <tbody>
${[can('Pack orders', 1, 0, 1), can('Send refunds', 0, 1, 1), can('Download reports', 0, 1, 1), can('Invite people', 0, 0, 1)].join('\n')}
          </tbody>
        </table>
      </div>
      <p class="mt-3 text-sm text-muted">The owner can do everything, and is the only one who can close the store.</p>
    </section>
  </main>

  <dialog class="drawer" id="invite" closedby="any" aria-labelledby="invite-title">
    <h2 class="drawer-title" id="invite-title">Invite someone</h2>
    <form method="dialog" class="flex flex-1 flex-col gap-6">
      <label class="field">Email
        <input class="input" type="email" placeholder="name@example.com" required>
      </label>
      <fieldset class="grid gap-2">
        <legend class="mb-2 text-sm font-medium">Role</legend>
${[['Packer', 'Sees and packs orders'], ['Accountant', 'Refunds and reports'], ['Manager', 'Everything except closing the store']].map(([name, what], i) => `        <label class="card sm cursor-pointer flex-row items-start gap-3 has-checked:ring-2 has-checked:ring-primary-text">
          <input type="radio" class="radio" name="role"${i ? '' : ' checked'}>
          <span><span class="font-medium">${name}</span><br><span class="text-sm text-muted">${what}</span></span>
        </label>`).join('\n')}
      </fieldset>
      <div class="drawer-actions">
        <button class="btn" type="button" command="close" commandfor="invite">Cancel</button>
        <button class="btn primary">Send invite</button>
      </div>
    </form>
  </dialog>

  <dialog class="modal sm" id="remove-person" closedby="any" aria-labelledby="remove-title">
    <h2 class="modal-title" id="remove-title">Remove this person?</h2>
    <p class="mt-2 text-muted">They lose access right away. Orders they packed stay in your history.</p>
    <div class="modal-actions">
      <button class="btn" command="close" commandfor="remove-person">Keep</button>
      <button class="btn danger" command="close" commandfor="remove-person">Remove</button>
    </div>
  </dialog>
</div>`

export const moreTemplates = [
  { id: 'landing', name: 'Landing page', summary: 'A list you tick off yourself, a day told in four moments, a price and common questions.', uses: ['button', 'card', 'checkbox', 'badge', 'marquee', 'tally', 'toast', 'steps', 'avatar', 'accordion', 'drawer', 'menu'], html: landing },
  { id: 'product', name: 'Product page', summary: 'A bag that changes color as you choose, with a slide-in cart.', uses: ['breadcrumbs', 'tabs', 'select', 'button', 'badge', 'accordion', 'card', 'shades', 'drawer', 'progress'], html: product },
  { id: 'team', name: 'Team', summary: 'Who is in today, people, roles, pending invites and an invite panel.', uses: ['table', 'avatar', 'badge', 'dropdown', 'menu', 'input', 'select', 'radio', 'drawer', 'modal', 'breadcrumbs'], html: team },
]
