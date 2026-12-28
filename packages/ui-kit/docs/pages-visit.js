/* Single pages for visitors. templates.js puts them in order. */
const tick = '<svg class="size-4 flex-none" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7"/></svg>'

/* ---- Pricing ---- */

/* Tailwind only sees class names that are written out in full, so these are. */
const planShown = { starter: 'in-[body:has(#plan-starter:checked)]:flex', growth: 'in-[body:has(#plan-growth:checked)]:flex', scale: 'in-[body:has(#plan-scale:checked)]:flex' }
const plans = [
  ['starter', 'Starter', 'Up to 50 orders', 'A new shop, or a side project', 0, ['1 person', 'All your sales channels', 'Help by email']],
  ['growth', 'Growth', 'Up to 2,000 orders', 'A busy shop with a small team', 29, ['5 people', 'All your sales channels', 'Reports and stock counts', 'Help within a day']],
  ['scale', 'Scale', 'More than that', 'Several shops, or a warehouse', 99, ['As many people as you like', 'All your sales channels', 'Reports and stock counts', 'Your own rules for each shop', 'Help within an hour']],
]
const compare = [['Orders a month', '50', '2,000', 'No limit'], ['People', '1', '5', 'No limit'], ['Shipping labels', true, true, true], ['Stock counts', false, true, true], ['Reports', false, true, true], ['Rules for each shop', false, false, true], ['Help', 'By email', 'In a day', 'In an hour']]
const cell = (v) => (v === true ? `<span class="inline-flex text-success-text">${tick}<span class="sr-only">Included</span></span>` : v === false ? '<span class="text-muted">No</span>' : v)

const pricing = `<main class="mx-auto max-w-6xl px-4 py-12 sm:py-20">
  <h1 class="max-w-[14ch] text-5xl leading-[1.02] font-semibold tracking-[-0.04em] sm:text-7xl">Pay for the orders you ship</h1>

  <div class="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.1fr]">
    <fieldset class="grid content-start gap-3">
      <legend class="mb-4 text-lg font-medium">How many orders do you send in a month?</legend>
${plans.map(([id, , size, who], i) => `      <label class="flex cursor-pointer items-center gap-4 rounded-card bg-surface p-5 shadow-[0_0_0_1px_var(--ui-line)] transition-shadow has-checked:shadow-[0_0_0_2px_var(--ui-primary-text)] has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-primary-text sm:p-6">
        <input type="radio" class="radio" name="size" id="plan-${id}"${i === 1 ? ' checked' : ''}>
        <span><span class="text-xl font-semibold tracking-tight">${size}</span><br><span class="text-muted">${who}</span></span>
      </label>`).join('\n')}
      <label class="mt-3 flex cursor-pointer items-center justify-between gap-4 px-2">Pay once a year, get 2 months free <input type="checkbox" role="switch" class="toggle" id="pay-yearly"></label>
    </fieldset>

    <section class="card primary grid rounded-[2.25rem] p-7 sm:p-10" aria-live="polite">
${plans.map(([id, name, , , price, points]) => `      <div class="hidden min-h-96 flex-col gap-6 ${planShown[id]}">
        <h2 class="text-xl font-semibold">${name}</h2>
        <p class="text-[5.5rem] leading-none font-semibold tracking-[-0.05em] tabular-nums"><span class="in-[body:has(#pay-yearly:checked)]:hidden">$${price}</span><span class="hidden in-[body:has(#pay-yearly:checked)]:inline">$${price * 10}</span></p>
        <p><span class="in-[body:has(#pay-yearly:checked)]:hidden">${price ? 'a month, and you can stop any time' : 'for as long as you like'}</span><span class="hidden in-[body:has(#pay-yearly:checked)]:inline">${price ? `a year, which is $${price * 2} less` : 'for as long as you like'}</span></p>
        <ul class="grid gap-2.5 border-t border-current/20 pt-6">
${points.map((p) => `          <li class="flex items-center gap-3">${tick}${p}</li>`).join('\n')}
        </ul>
        <a class="btn lg mt-auto" href="#">Start with ${name}</a>
      </div>`).join('\n')}
    </section>
  </div>

  <section class="mt-24">
    <h2 class="text-3xl font-semibold tracking-tight">Side by side</h2>
    <div class="mt-6 overflow-x-auto">
      <table class="table">
        <thead><tr><th scope="col"><span class="sr-only">What you get</span></th>${plans.map(([, name]) => `<th scope="col">${name}</th>`).join('')}</tr></thead>
        <tbody>
${compare.map(([name, ...cells]) => `          <tr><th class="font-medium text-ink" scope="row">${name}</th>${cells.map((c) => `<td>${cell(c)}</td>`).join('')}</tr>`).join('\n')}
        </tbody>
      </table>
    </div>
  </section>

  <section class="mt-24 grid grid-cols-1 gap-8 md:grid-cols-[1fr_1.6fr]">
    <h2 class="text-3xl font-semibold tracking-tight">Before you choose</h2>
    <div class="accordion lg">
      <details name="pricing-faq" open><summary>What if I send more than my plan allows?</summary><p>Your orders keep coming in. We write to you, and you move up from the next month.</p></details>
      <details name="pricing-faq"><summary>Do you take a cut of my sales?</summary><p>No. You pay the price above and nothing else.</p></details>
      <details name="pricing-faq"><summary>Can I go back to a smaller plan?</summary><p>Yes, whenever you like. You keep everything you already have.</p></details>
    </div>
  </section>
</main>`

/* ---- Waitlist ---- */

const sky = (bg) => `  <div class="absolute inset-0 -z-10 opacity-0 transition-opacity duration-1000 ${bg}" aria-hidden="true"></div>`

const waitlist = `<main class="relative isolate grid min-h-dvh grid-rows-[auto_1fr_auto] overflow-hidden px-4 text-white transition-colors duration-1000 sm:px-8 in-[body:has(#at-seven:checked)]:text-[#2c1608]">
${[
  sky('bg-[linear-gradient(#070b1d,#141b3f_60%,#2a2350)] in-[body:has(#at-five:checked)]:opacity-100'),
  sky('bg-[linear-gradient(#1a1a47,#5a2a62_55%,#a8483f)] in-[body:has(#at-six:checked)]:opacity-100'),
  sky('bg-[linear-gradient(#ffd58a,#ffb978_55%,#ffe3b8)] in-[body:has(#at-seven:checked)]:opacity-100'),
].join('\n')}
  <div class="absolute bottom-[-22rem] left-1/2 -z-10 size-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#fff6da_20%,#ffcf7a_45%,transparent_70%)] opacity-0 transition-all duration-1000 ease-out xl:in-[body:has(#at-six:checked)]:opacity-50 in-[body:has(#at-seven:checked)]:-translate-y-72 in-[body:has(#at-seven:checked)]:opacity-100" aria-hidden="true"></div>

  <header class="flex items-center justify-between py-6">
    <p class="text-lg font-semibold tracking-tight">Northlight</p>
    <a class="text-sm underline underline-offset-4" href="#">Write to us</a>
  </header>

  <div class="mx-auto grid w-full max-w-6xl items-center gap-12 py-8 lg:grid-cols-[1.2fr_1fr]">
    <div>
      <h1 class="max-w-[12ch] text-5xl leading-[1.02] font-semibold tracking-[-0.04em] sm:text-7xl">A lamp that brings the morning</h1>
      <p class="mt-6 max-w-[42ch] text-lg">Northlight turns up slowly before your alarm, the way the sun does. The first 500 leave our workshop in autumn.</p>
      <form class="mt-8 flex max-w-md flex-wrap gap-3">
        <label class="min-w-56 flex-1"><span class="sr-only">Email</span><input class="input lg w-full" type="email" autocomplete="email" placeholder="you@example.com" required></label>
        <button class="btn lg neutral solid shine">Save me one</button>
      </form>
      <p class="mt-3 text-sm">One email when it is ready. No payment now.</p>
    </div>

    <div class="grid justify-items-center gap-8">
      <svg class="h-72 sm:h-80" viewBox="0 0 220 300" role="img" aria-label="A round lamp on a bedside table">
        <circle class="fill-[#ffdf9e] opacity-10 transition-opacity duration-1000 in-[body:has(#at-six:checked)]:opacity-35 in-[body:has(#at-seven:checked)]:opacity-70" cx="110" cy="112" r="108"/>
        <path fill="#3b2a22" d="M106 180h8v84h-8z"/>
        <circle fill="#8d8aa6" cx="110" cy="112" r="74"/>
        <circle class="fill-[#ffb45e] opacity-15 transition-opacity duration-1000 in-[body:has(#at-six:checked)]:opacity-80 in-[body:has(#at-seven:checked)]:opacity-0" cx="110" cy="112" r="74"/>
        <circle class="fill-[#fff8e4] opacity-0 transition-opacity duration-1000 in-[body:has(#at-seven:checked)]:opacity-100" cx="110" cy="112" r="74"/>
        <path fill="#fff" fill-opacity="0.3" d="M62 92a52 52 0 0 1 40-34c6-1 7 5 2 7a56 56 0 0 0-33 30c-3 5-11 3-9-3z"/>
        <path fill="#3b2a22" d="M74 262h72a8 8 0 0 1 8 8v4H66v-4a8 8 0 0 1 8-8z"/>
        <path fill="#7a5238" d="M8 274h204v12H8z"/>
      </svg>
      <fieldset class="flex gap-1 rounded-full bg-black/75 p-1.5 text-white">
        <legend class="sr-only">Try it at a different time</legend>
${[['at-five', '5:00'], ['at-six', '6:15'], ['at-seven', '7:00']].map(([id, t], i) => `        <label class="relative cursor-pointer rounded-full px-5 py-2.5 font-medium tabular-nums transition-colors has-checked:bg-white has-checked:text-black has-focus-visible:outline-2 has-focus-visible:outline-offset-2"><input type="radio" class="absolute inset-0 cursor-pointer opacity-0" name="time" id="${id}"${i === 1 ? ' checked' : ''}>${t}</label>`).join('\n')}
      </fieldset>
    </div>
  </div>

  <footer class="flex flex-wrap items-center justify-between gap-4 py-6 text-sm">
    <p>Made in Tromsø, where winter nights last two months</p>
    <div class="countdown plain sm" role="timer" data-until="2027-10-01T09:00:00Z">
      <div class="text-current"><span class="text-current" data-unit="days">200</span>days</div>
      <div class="text-current"><span class="text-current" data-unit="hours">00</span>hours</div>
      <div class="text-current"><span class="text-current" data-unit="minutes">00</span>minutes</div>
    </div>
  </footer>
</main>`

/* ---- Event ---- */

const talk = (time, title, who, where) => `          <li><time>${time}</time><div><p class="text-lg font-medium">${title}</p><p class="text-muted">${who}, ${where}</p></div></li>`
const maker = (name, craft, about, color) => `        <label class="flip">
          <input type="checkbox" aria-label="Read about ${name}">
          <div class="card ${color} h-52 justify-between"><p class="text-5xl font-semibold tracking-tight">${name.split(' ').map((w) => w[0]).join('')}</p><p><span class="text-lg font-semibold">${name}</span><br>${craft}</p></div>
          <div class="card h-52 justify-between"><p>${about}</p><p class="text-sm text-muted">${name}</p></div>
        </label>`

const event = `<div class="overflow-x-clip">
  <a class="btn primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#content">Skip to the page</a>
  <header class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5">
    <a class="text-lg font-semibold tracking-tight" href="#">Harbor Makers Day</a>
    <a class="btn primary" href="#tickets">Get a ticket</a>
  </header>

  <main id="content">
    <section class="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-10 lg:grid-cols-[1fr_1.1fr] lg:py-20">
      <div>
        <h1 class="max-w-[11ch] text-5xl leading-[1.02] font-semibold tracking-[-0.04em] sm:text-7xl">Spend a day making things</h1>
        <p class="mt-6 max-w-[42ch] text-lg text-muted">Forty makers open their benches on the old quay. Throw a pot, bind a book, and take home what you made.</p>
        <p class="mt-6 text-lg font-medium">Saturday, June 12, 2027<br>Quay Street, Portland</p>
      </div>
      <label class="group relative flex cursor-pointer text-start drop-shadow-xl has-focus-visible:outline-2 has-focus-visible:outline-offset-8 has-focus-visible:outline-primary-text">
        <input type="checkbox" class="absolute inset-0 z-10 cursor-pointer opacity-0" aria-label="Tear the stub off the ticket">
        <span class="card primary min-h-64 flex-1 justify-between rounded-e-none p-6 sm:p-8">
          <span class="flex justify-between gap-4 text-sm"><span>Harbor Makers Day</span><span>No. 0412</span></span>
          <span class="text-4xl leading-none font-semibold tracking-tight sm:text-5xl">June 12<br>10 to 6</span>
          <span class="text-sm">Bring this side. It gets you in all day.</span>
        </span>
        <span class="card accent w-28 origin-top-left items-center justify-between rounded-s-none border-s-2 border-dashed border-current/50 p-4 transition-transform duration-700 ease-out group-has-checked:translate-x-3 group-has-checked:rotate-[9deg] sm:w-36">
          <span class="text-sm">Lunch</span>
          <span class="text-2xl font-semibold tracking-tight whitespace-nowrap [writing-mode:vertical-rl]">Soup and bread</span>
          <span class="text-sm">Tear here</span>
        </span>
      </label>
    </section>

    <div class="marquee border-y border-line py-6 [--u-time:40s]" aria-label="Crafts you can try">
      <ul class="text-2xl font-semibold tracking-tight">
${['Pottery', 'Bookbinding', 'Wood carving', 'Natural dye', 'Letterpress', 'Weaving', 'Knife making'].map((t) => `      <li>${t}</li>`).join('\n')}
      </ul>
    </div>

    <div class="mx-auto max-w-6xl px-4">
      <section class="grid grid-cols-1 gap-10 py-24 md:grid-cols-[1fr_1.5fr]">
        <div>
          <h2 class="text-4xl font-semibold tracking-tight">The day</h2>
          <div class="tabs mt-6" role="tablist" aria-label="Part of the day">
            <button class="tab" role="tab" id="tab-morning" aria-controls="morning" aria-selected="true">Morning</button>
            <button class="tab" role="tab" id="tab-afternoon" aria-controls="afternoon" aria-selected="false" tabindex="-1">Afternoon</button>
          </div>
        </div>
        <div>
          <div role="tabpanel" id="morning" aria-labelledby="tab-morning"><ol class="timeline">
${[talk('10:00', 'Doors open, and coffee', 'Salt and Rye', 'the yard'), talk('10:30', 'Your first bowl', 'Ines Duarte', 'the kiln room'), talk('11:45', 'Fold, stitch, bind', 'Otis Reed', 'the long table')].join('\n')}
          </ol></div>
          <div role="tabpanel" id="afternoon" aria-labelledby="tab-afternoon" hidden><ol class="timeline">
${[talk('1:30', 'Blue from leaves', 'Hana Sato', 'the yard'), talk('3:00', 'A spoon in an hour', 'Leo Marchetti', 'the wood shop'), talk('5:00', 'Show what you made', 'Everyone', 'the long table')].join('\n')}
          </ol></div>
        </div>
      </section>

      <section class="pb-24">
        <h2 class="text-4xl font-semibold tracking-tight">Who you will meet</h2>
        <p class="mt-2 text-muted">Turn a card to read about them</p>
        <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
${[maker('Ines Duarte', 'Pottery', 'Ines has thrown the bowls for half the cafés in town. Expect clay on your shoes.', 'primary'), maker('Otis Reed', 'Bookbinding', 'Otis binds one book a week and gives most of them away.', 'accent'), maker('Hana Sato', 'Natural dye', 'Hana grows her own indigo behind the workshop. The smell washes out.', 'secondary'), maker('Leo Marchetti', 'Wood carving', 'Leo carves with green birch, so an hour is enough for a spoon.', 'neutral')].join('\n')}
        </div>
      </section>

      <section class="card secondary mb-10 grid grid-cols-1 items-center gap-8 rounded-[2.25rem] p-7 sm:p-12 md:grid-cols-[1.4fr_1fr]" id="tickets">
        <div>
          <h2 class="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">$35 for the day, lunch included</h2>
          <p class="mt-4 max-w-[44ch]">Children under 12 come free. If you cannot make it, give your ticket back up to a week before.</p>
        </div>
        <form class="card gap-4">
          <label class="field">How many are coming?
            <select class="select"><option>1 person</option><option>2 people</option><option>3 people</option><option>4 people</option></select>
          </label>
          <label class="field">Email for the tickets
            <input class="input" type="email" autocomplete="email" placeholder="you@example.com" required>
          </label>
          <button class="btn primary lg">Go to payment</button>
        </form>
      </section>
    </div>
  </main>

  <footer class="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-4 pb-10 text-sm text-muted"><p>Harbor Makers Day, Quay Street, Portland</p><a class="hover:underline" href="#">Getting here</a></footer>
</div>`

/* ---- Portfolio ---- */

const works = [
  ['label', 'Rosa, a table wine', 'Bottle label, 2027', 'The grower wanted no vineyard on the label. We drew the bird that eats the grapes.', 'bg-primary text-primary-content', 'md:col-span-2 md:row-span-2 h-80 md:h-full',
    '<path fill="currentColor" fill-opacity="0.92" d="M178 20h44v80c0 26 40 34 40 84v186H138V184c0-50 40-58 40-84z"/><path class="fill-accent" d="M178 20h44v52h-44z"/><path class="fill-surface" d="M138 214h124v118H138z"/><path class="fill-primary-text" d="M166 296c8-40 34-52 58-44l14-10-4 18c0 24-22 40-44 38l-6 12-4-12z"/><circle class="fill-surface" cx="221" cy="262" r="3"/>'],
  ['book', 'Short Walks', 'Book cover, 2026', 'Thirty walks under an hour. The path runs off the front and onto the back.', 'bg-accent text-accent-content', 'h-80',
    '<path class="fill-secondary" d="M110 50h180v290H110z"/><path class="fill-surface" d="M124 50h166v290H124z"/><path class="stroke-primary" fill="none" stroke-width="12" stroke-linecap="round" d="M150 330c0-70 110-40 110-110s-100-40-100-96 60-46 60-74"/><circle class="fill-accent" cx="246" cy="96" r="20"/>'],
  ['poster', 'Night Market', 'Poster, 2026', 'Printed in two colors on the cheapest paper we could find. People took them home.', 'bg-secondary text-secondary-content', 'h-80',
    '<path class="fill-[#171433]" d="M100 30h200v320H100z"/><circle class="fill-accent" cx="200" cy="120" r="46"/><path class="fill-primary" d="M100 230h200v120H100z"/><path fill="#fff" d="M118 230h34v22a17 17 0 0 1-34 0zM186 230h34v22a17 17 0 0 1-34 0zM254 230h34v22a17 17 0 0 1-34 0z"/><path class="fill-accent" d="M152 230h34v22a17 17 0 0 1-34 0zM220 230h34v22a17 17 0 0 1-34 0z"/>'],
  ['label', 'Dockside sardines', 'Tin, 2025', 'Three fish, because that is how many are in the tin.', 'bg-info text-info-content', 'h-80 md:col-span-2',
    '<rect fill="#fff" x="50" y="110" width="300" height="160" rx="44"/><rect class="fill-primary" x="66" y="126" width="268" height="128" rx="32"/><path class="fill-accent" d="M96 158c40-22 104-22 140 0l22-14v28l-22-14c-36 22-100 22-140 0zM136 190c40-22 104-22 140 0l22-14v28l-22-14c-36 22-100 22-140 0zM96 222c40-22 104-22 140 0l22-14v28l-22-14c-36 22-100 22-140 0z"/>'],
  ['poster', 'Harbor Makers Day', 'Poster, 2027', 'Every shape is a tool someone brought to our studio.', 'bg-warning text-warning-content', 'h-80',
    '<path fill="#fff" d="M100 30h200v320H100z"/><circle class="fill-primary" cx="160" cy="110" r="44"/><path class="fill-secondary" d="M204 66h72v88h-72z"/><path class="fill-accent" d="M116 176h72l-36 84z"/><path class="fill-info" d="M204 176h72a72 72 0 0 1-72 72z"/><path fill="#171433" d="M116 282h160v14H116zM116 308h104v14H116z"/>'],
]
const kinds = [['all', 'Everything'], ['label', 'Labels'], ['book', 'Books'], ['poster', 'Posters']]
const workHidden = {
  label: 'in-[body:has(#only-book:checked)]:hidden in-[body:has(#only-poster:checked)]:hidden',
  book: 'in-[body:has(#only-label:checked)]:hidden in-[body:has(#only-poster:checked)]:hidden',
  poster: 'in-[body:has(#only-label:checked)]:hidden in-[body:has(#only-book:checked)]:hidden',
}
const work = ([kind, name, what, story, color, size, art]) => `      <label class="flip ${size} ${workHidden[kind]}">
        <input type="checkbox" aria-label="Read about ${name}">
        <div class="grid place-items-center overflow-hidden rounded-[1.75rem] ${color}"><svg class="h-full max-h-[34rem] max-w-full py-5 drop-shadow-xl" viewBox="0 0 400 380" role="img" aria-label="${name}">${art}</svg></div>
        <div class="card justify-between rounded-[1.75rem] p-7"><p class="text-xl leading-snug font-medium">${story}</p><p><span class="font-semibold">${name}</span><br><span class="text-muted">${what}</span></p></div>
      </label>`

const portfolio = `<div class="mx-auto max-w-6xl px-4">
  <a class="btn primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#content">Skip to the page</a>
  <header class="flex items-center justify-between gap-4 py-6">
    <a class="font-semibold tracking-tight" href="#">Vera Lindqvist</a>
    <nav class="flex gap-6 text-sm" aria-label="Main"><a class="hover:underline hover:underline-offset-4" href="#work">Work</a><a class="hover:underline hover:underline-offset-4" href="#about">About</a><a class="hover:underline hover:underline-offset-4" href="#hello">Contact</a></nav>
  </header>

  <main id="content">
    <h1 class="max-w-[15ch] py-14 text-5xl leading-[1.02] font-semibold tracking-[-0.045em] sm:py-24 sm:text-8xl">I draw things you pick up in shops</h1>

    <section id="work" aria-label="Work">
      <form class="chips" aria-label="Show">
${kinds.map(([id, name], i) => `        <label><input type="radio" name="kind" id="only-${id}"${i ? '' : ' checked'}>${name}</label>`).join('\n')}
      </form>
      <div class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[20rem]">
${works.map(work).join('\n')}
      </div>
      <p class="mt-4 text-sm text-muted">Turn a piece over to read how it came about</p>
    </section>

    <section class="grid grid-cols-1 gap-10 py-28 md:grid-cols-[1fr_1.6fr]" id="about">
      <h2 class="text-4xl font-semibold tracking-tight">About</h2>
      <div class="grid gap-6 text-xl leading-relaxed">
        <p>I am an illustrator in Gothenburg. I start every job by <mark class="highlight">holding the real thing</mark>: the tin, the bottle, the paper it will be printed on.</p>
        <p>For ten years I have drawn for growers, bakers, small presses and one very patient cheesemaker.</p>
        <ul class="mt-4 divide-y divide-line border-y border-line text-base">
${[['2027', 'Best label, Nordic Print Awards'], ['2025', 'Own show at the Paper Museum'], ['2022', 'Opened the studio on Kungsgatan']].map(([y, t]) => `          <li class="flex gap-8 py-4"><span class="text-muted tabular-nums">${y}</span>${t}</li>`).join('\n')}
        </ul>
      </div>
    </section>
  </main>

  <footer class="aurora mb-4 grid justify-items-center gap-8 rounded-[2.25rem] px-6 py-24 text-center" id="hello">
    <h2 class="max-w-[14ch] text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">Have something that needs a face?</h2>
    <span class="magnet"><a class="btn neutral solid xl" href="#">Write to Vera</a></span>
    <p>Free from September. Answers within two days.</p>
  </footer>
</div>`

/* ---- What's new ---- */

const tones = { New: 'primary', Better: 'info', Fixed: 'success' }
const changeHidden = {
  New: 'in-[body:has(#show-better:checked)]:hidden in-[body:has(#show-fixed:checked)]:hidden',
  Better: 'in-[body:has(#show-new:checked)]:hidden in-[body:has(#show-fixed:checked)]:hidden',
  Fixed: 'in-[body:has(#show-new:checked)]:hidden in-[body:has(#show-better:checked)]:hidden',
}
const change = (kind, text) => `              <li class="flex items-baseline gap-3 py-2.5 ${changeHidden[kind]}"><span class="badge sm w-16 flex-none justify-center ${tones[kind]}">${kind}</span><span>${text}</span></li>`
const night = `<ul class="grid gap-2">${[['Mei Tanaka', '2 linen shirts', 'Pack now', 'warning'], ['Hana Sato', '1 canvas bag', 'Pack now', 'warning'], ['Leo Marchetti', '1 wool blanket', 'Packed', 'success'], ['Otis Reed', '4 stone mugs', 'Packed', 'success']].map(([n, what, s, c]) => `<li class="flex items-center justify-between gap-3 rounded-2xl bg-surface px-4 py-3 shadow-[0_0_0_1px_var(--ui-line)]"><span><span class="font-medium">${n}</span><br><span class="text-sm text-muted">${what}</span></span><span class="badge dot ${c}">${s}</span></li>`).join('')}</ul>`

const changelog = `<div class="mx-auto max-w-5xl px-4 py-12 sm:py-20">
  <a class="btn primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#content">Skip to the page</a>
  <header class="flex flex-wrap items-end justify-between gap-6">
    <div>
      <h1 class="text-5xl font-semibold tracking-[-0.04em] sm:text-7xl">What's new</h1>
      <p class="mt-4 text-lg text-muted">What we changed in Fieldhouse, newest first.</p>
    </div>
    <button class="btn" data-toast="You will get one email a month">Email me the changes</button>
  </header>
  <form class="chips mt-10" aria-label="Show">
${['All', ...Object.keys(tones)].map((k, i) => `    <label><input type="radio" name="kind" id="show-${k.toLowerCase()}"${i ? '' : ' checked'}>${k}</label>`).join('\n')}
  </form>

  <main class="mt-10 divide-y divide-line border-t border-line" id="content">
    <article class="grid grid-cols-1 gap-x-12 gap-y-6 py-12 md:grid-cols-[9rem_minmax(0,1fr)]">
      <p class="text-muted"><time datetime="2027-03-12">March 12</time><br>Version 4.2</p>
      <div>
        <h2 class="text-3xl leading-tight font-semibold tracking-tight">The packing list now works <mark class="highlight">after dark</mark></h2>
        <p class="mt-4 max-w-[60ch] text-lg text-muted">Late shifts asked for a list that does not light up the whole room. It follows your screen, or you can set it yourself. Drag the line to compare.</p>
        <div class="compare mt-6 bg-surface shadow-[0_0_0_1px_var(--ui-line)]">
${['light', 'dark'].map((mode) => `          <div class="bg-page p-5 text-ink sm:p-8" data-mode="${mode}">${night}</div>`).join('\n')}
          <input type="range" value="50" aria-label="Compare the light list with the dark one">
        </div>
        <ul class="mt-6">
${[change('New', 'Dark receipts for customers who read at night'), change('Better', 'The list stays where you left it after you pack an order'), change('Fixed', 'Orders placed at midnight showed up a day late')].join('\n')}
        </ul>
      </div>
    </article>

    <article class="grid grid-cols-1 gap-x-12 gap-y-6 py-12 md:grid-cols-[9rem_minmax(0,1fr)]">
      <p class="text-muted"><time datetime="2027-02-20">February 20</time><br>Version 4.1</p>
      <div>
        <h2 class="text-3xl leading-tight font-semibold tracking-tight">Print a label in one press</h2>
        <p class="mt-4 max-w-[60ch] text-lg text-muted">Press <kbd class="kbd">P</kbd> on any order. The label comes out in the size your printer had last time.</p>
        <ul class="mt-6">
${[change('New', 'Labels in 4 by 6 and A6'), change('Better', 'Search finds an order by its last four digits'), change('Better', 'The dashboard opens twice as fast on older phones'), change('Fixed', 'Refunds in euros were rounded the wrong way')].join('\n')}
        </ul>
      </div>
    </article>

    <article class="grid grid-cols-1 gap-x-12 gap-y-6 py-12 md:grid-cols-[9rem_minmax(0,1fr)]">
      <p class="text-muted"><time datetime="2027-01-28">January 28</time><br>Version 4.0</p>
      <div>
        <h2 class="text-3xl leading-tight font-semibold tracking-tight">Work on it together</h2>
        <p class="mt-4 max-w-[60ch] text-lg text-muted">You can see who is packing what, as it happens.</p>
        <div class="card primary mt-6 flex-row items-center justify-between gap-4 p-7">
          <p class="text-xl font-semibold">3 people are on this list</p>
          <div class="avatars"><span class="avatar" role="img" aria-label="Mei Tanaka">MT</span><span class="avatar" role="img" aria-label="Jonas Weber">JW</span><span class="avatar" role="img" aria-label="Aisha Bello">AB</span></div>
        </div>
        <ul class="mt-6">
${[change('New', 'Faces on orders someone is packing'), change('New', 'Leave a note for the next shift'), change('Fixed', 'Two people could pack the same order')].join('\n')}
        </ul>
      </div>
    </article>
  </main>
</div>`

/* ---- Contact ---- */

const contact = `<div class="mx-auto max-w-6xl px-4 py-12 sm:py-20">
  <main class="grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.05fr]">
    <div>
      <h1 class="text-5xl leading-[1.02] font-semibold tracking-[-0.04em] sm:text-7xl">Come and see the workshop</h1>
      <p class="mt-6 max-w-[44ch] text-lg text-muted">Pick a day, bring your questions, and we will put the kettle on. A visit takes about half an hour.</p>

      <div class="relative mt-10 overflow-hidden rounded-[2.25rem]">
        <svg class="block w-full" viewBox="0 0 560 340" role="img" aria-label="Map: the workshop is on Quay Street, two blocks from the station, by the water">
          <path class="fill-hover" d="M0 0h560v340H0z"/>
          <path class="fill-info/25" d="M0 250c90-30 150 16 250-4s190-60 310-26v120H0z"/>
          <g class="stroke-surface" fill="none" stroke-width="14"><path d="M-10 60h580M-10 150h580M90-10v230M230-10v240M370-10v220M490-10v220"/><path stroke-width="22" d="M-10 214c100-30 160 14 260-6s190-58 320-24"/></g>
          <path class="fill-success/25" d="M246 72h108v62H246z"/>
          <path class="fill-primary/20" d="M106 72h108v62H106z"/>
          <path class="stroke-primary-text" fill="none" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round" d="M160 104v46h70v52"/>
          <circle class="fill-primary-text" cx="160" cy="104" r="8"/>
          <path class="fill-primary" d="M230 206c-16-20-24-32-24-44a24 24 0 0 1 48 0c0 12-8 24-24 44z"/><circle class="fill-primary-content" cx="230" cy="162" r="9"/>
        </svg>
        <p class="absolute start-4 bottom-4 rounded-2xl bg-surface px-4 py-3 text-sm shadow-lg"><span class="font-medium">14 Quay Street, Portland</span><br><span class="text-muted">4 minutes on foot from the station</span></p>
      </div>

      <dl class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div><dt class="text-sm text-muted">Call</dt><dd class="mt-1"><a class="link text-lg" href="#">(207) 555-0142</a></dd></div>
        <div><dt class="text-sm text-muted">Write</dt><dd class="mt-1"><a class="link text-lg" href="#">hello@example.com</a></dd></div>
      </dl>
    </div>

    <form class="card lg content-start gap-7 self-start">
      <h2 class="text-2xl font-semibold tracking-tight">Plan a visit</h2>
      <fieldset class="grid justify-items-start gap-3">
        <legend class="mb-3 font-medium">Which day?</legend>
        <div class="calendar w-full shadow-none" data-calendar data-name="day" data-value="2027-03-18" data-min="2027-03-08" data-max="2027-04-30"></div>
      </fieldset>
      <fieldset>
        <legend class="mb-3 font-medium">What time?</legend>
        <div class="chips">
${['10:00', '11:30', '2:00', '3:30'].map((t, i) => `          <label><input type="radio" name="time" value="${t}"${i === 1 ? ' checked' : ''}>${t}</label>`).join('\n')}
        </div>
      </fieldset>
      <label class="validate">Your email
        <input class="input lg" type="email" name="email" autocomplete="email" placeholder="you@example.com" required>
        <small>Enter an address like you@example.com</small>
      </label>
      <label class="field">Anything we should know?
        <textarea class="textarea" name="note" rows="3" placeholder="We are bringing two children and a dog"></textarea>
      </label>
      <button class="btn primary lg">Book the visit</button>
    </form>
  </main>
</div>`

/* ---- Page not found ---- */

const boxes = [
  ['A sock', 'Just the one sock', 'bg-info text-info-content', '<path fill="#fff" d="M84 34h32v44l28 22a13 13 0 0 1-15 21L84 92z"/><path class="fill-primary" d="M84 34h32v12H84z"/>'],
  ['A cat', 'The cat would like some peace', 'bg-accent text-accent-content', '<path fill="#2a2233" d="M66 62 74 34l18 14h16l18-14 8 28v60H66z"/><circle fill="#ffd36b" cx="86" cy="68" r="5"/><circle fill="#ffd36b" cx="114" cy="68" r="5"/><path stroke="#ffd36b" stroke-width="2" fill="none" d="M94 80q6 6 12 0"/>'],
  ['A lamp', 'A lamp, still on', 'bg-warning text-warning-content', '<circle fill="#fff8e0" cx="100" cy="62" r="30"/><path fill="#5b4636" d="M90 90h20v30H90z"/>'],
  ['The lost page', 'There it is: page 404', 'bg-primary text-primary-content', '<path fill="#fff" d="M70 28h46l16 16v78H70z"/><path fill="#c9c3cf" d="M116 28v16h16z"/><path class="stroke-primary" fill="none" stroke-width="5" stroke-linecap="round" d="M82 60h36M82 74h36M82 88h22"/>'],
  ['A plant', 'Someone should water this', 'bg-success text-success-content', '<path fill="#1f5c3d" d="M98 96C60 92 58 54 62 40c26 4 38 24 38 44 0-26 12-44 38-50 4 28-8 56-34 62z"/><path fill="#fff" d="M80 94h40l-5 30H85z"/>'],
  ['Nothing', 'Nothing but packing paper', 'bg-secondary text-secondary-content', '<path fill="#fff" fill-opacity="0.85" d="m62 96 12-24 20 10 10-22 16 18 20-6-4 40H62z"/>'],
]
const boxed = ([what, says, color, thing], i) => `      <label class="group relative cursor-pointer overflow-hidden rounded-[1.75rem] ${color} has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-ink">
        <input type="checkbox" class="absolute inset-0 cursor-pointer opacity-0" id="box-${i + 1}" aria-label="Open box ${i + 1}">
        <svg class="mx-auto block w-full max-w-60 overflow-visible" viewBox="0 0 200 200" aria-hidden="true">
          <path fill="#8a5f3c" d="M36 88h128v20H36z"/>
          <g class="translate-y-13 transition-transform duration-500 ease-out group-has-checked:-translate-y-2 motion-reduce:transition-none">${thing}</g>
          <path fill="#c89466" d="M36 100h128v80H36z"/><path fill="#b07f55" d="M88 100h24v80H88z"/>
          <g class="origin-[164px_94px] transition-transform duration-500 ease-out group-has-checked:translate-x-3 group-has-checked:rotate-[112deg] motion-reduce:transition-none"><path fill="#dba877" d="M28 78h144v24H28z"/><path fill="#b98a5e" d="M88 78h24v24H88z"/></g>
        </svg>
        <span class="absolute inset-x-3 bottom-3 rounded-2xl bg-surface px-3 py-2 text-center text-sm font-medium text-ink opacity-0 transition-opacity group-has-checked:opacity-100" aria-hidden="true">${says}</span>
      </label>`

const notFound = `<main class="mx-auto grid min-h-dvh max-w-5xl content-center gap-10 px-4 py-12">
  <div class="flex flex-wrap items-end justify-between gap-6">
    <div>
      <h1 class="max-w-[13ch] text-5xl leading-[1.02] font-semibold tracking-[-0.04em] sm:text-7xl">This page is in one of the boxes</h1>
      <p class="mt-5 text-lg text-muted in-[body:has(#box-4:checked)]:hidden">We moved, and not everything is unpacked. Open a few, or go straight home.</p>
      <p class="mt-5 hidden text-lg in-[body:has(#box-4:checked)]:block" role="status">You found it. It is blank, but it is yours now.</p>
    </div>
    <a class="btn primary lg" href="#">Go to the home page</a>
  </div>
  <div class="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3" role="group" aria-label="Boxes">
${boxes.map(boxed).join('\n')}
  </div>
</main>`

export const visitPages = [
  { id: 'pricing', name: 'Pricing', summary: 'One question picks the plan, and one switch changes the price.', uses: ['radio', 'toggle', 'card', 'table', 'accordion', 'button'], html: pricing },
  { id: 'waitlist', name: 'Waitlist', summary: 'A lamp and a sky that brighten as you move the time.', uses: ['input', 'button', 'shine', 'countdown'], html: waitlist },
  { id: 'event', name: 'Event', summary: 'A ticket with a stub to tear, the day in two halves, and people to meet.', uses: ['marquee', 'tabs', 'timeline', 'flip', 'select', 'input', 'button'], html: event },
  { id: 'portfolio', name: 'Portfolio', summary: 'Large pieces of work to sort and turn over.', uses: ['chips', 'flip', 'highlight', 'aurora', 'magnet', 'button'], html: portfolio },
  { id: 'changelog', name: "What's new", summary: 'Releases you can filter, with a before and after to drag.', uses: ['chips', 'highlight', 'compare', 'badge', 'kbd', 'avatar', 'toast'], html: changelog },
  { id: 'contact', name: 'Contact', summary: 'A map, a calendar and a time to book a visit.', uses: ['calendar', 'chips', 'validate', 'textarea', 'button', 'link'], html: contact },
  { id: 'not-found', name: 'Page not found', summary: 'Six boxes to open. One of them has the missing page.', uses: ['button'], html: notFound },
]
