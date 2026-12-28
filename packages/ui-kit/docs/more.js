/* The second set of components. components.js explains the shape. */
const id = (prefix, label) => `${prefix}-${label.toLowerCase().replace(/ /g, '-')}`
const svg = (d) => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const back = svg('<path d="m10 3.500-4.500 4.500 4.500 4.500"/>')
const forward = svg('<path d="m6 3.500 4.500 4.500-4.500 4.500"/>')
const cross = svg('<path d="m4 4 8 8M12 4l-8 8"/>')
const person = svg('<circle cx="8" cy="5.500" r="2.500"/><path d="M3 13.500c.5-2.500 2.500-3.500 5-3.500s4.500 1 5 3.500"/>')

export const more = [
  {
    id: 'file', name: 'File upload', base: 'file', uses: ['color', 'size'], mods: ['drop'], stack: true,
    summary: 'Chooses files, by button or by dragging them in.',
    sample: (c, label) => `<input type="file" class="${c}" aria-label="${label}">`,
    colorNote: 'The color fills the button.',
    classes: [
      ['file', 'component', 'The file field. Use it on <input type="file">.'],
      ['drop', 'modifier', 'A large area to drag files onto.'],
      ['field', 'part', 'Adds a label and hint, the same as for an input.'],
    ],
    examples: [
      { title: 'With a label', html: `<label class="field">Product photo\n  <input type="file" class="file" accept="image/*" aria-describedby="file-hint">\n  <small id="file-hint">PNG or JPG, up to 5 MB</small>\n</label>` },
      { title: 'Drop area', text: 'The browser handles dragging, so this needs no JavaScript.', html: `<label class="field">Import orders\n  <input type="file" class="file drop primary" accept=".csv" multiple>\n</label>` },
      { title: 'Error', html: `<label class="field">Invoice\n  <input type="file" class="file" aria-invalid="true" aria-describedby="file-error">\n  <small id="file-error">Choose a PDF file</small>\n</label>` },
      { title: 'Disabled', html: `<input type="file" class="file" aria-label="Upload" disabled>` },
    ],
    attributes: [['accept', 'File types to offer, such as image/* or .pdf.'], ['multiple', 'Allows more than one file.'], ['aria-invalid="true"', 'Shows the error look.'], ['disabled', 'Fades the field and blocks it.']],
    access: ['The whole field is one real file input, so keyboards and screen readers work.', 'Also check file type and size on your server. accept is only a hint.'],
  },
  {
    id: 'accordion', name: 'Accordion', base: 'accordion', uses: ['size'], mods: ['separate'], stack: true,
    summary: 'Hides details until someone asks for them.',
    sample: (c, label) => `<div class="${c}">\n  <details name="${id('accordion', label)}" open>\n    <summary>${label}</summary>\n    <p>Orders placed before noon ship the same day.</p>\n  </details>\n  <details name="${id('accordion', label)}">\n    <summary>Can I return an item?</summary>\n    <p>Yes, within 30 days of delivery.</p>\n  </details>\n</div>`,
    classes: [['accordion', 'component', 'Wraps one or more <details>.'], ['separate', 'modifier', 'Each item becomes its own panel, with a gap between.']],
    examples: [
      { title: 'Several open at once', text: 'Leave out name, and each item opens on its own.', html: `<div class="accordion">\n  <details open>\n    <summary>Shipping</summary>\n    <p>Standard delivery takes 3 to 5 days.</p>\n  </details>\n  <details open>\n    <summary>Returns</summary>\n    <p>Send items back within 30 days.</p>\n  </details>\n</div>` },
      { title: 'Rich content', text: 'Put everything after the <summary> inside one element.', html: `<div class="accordion">\n  <details open>\n    <summary>Order ORD-4821 <span class="badge success sm">Paid</span></summary>\n    <div class="grid gap-3">\n      <p>2 linen shirts and 1 canvas bag.</p>\n      <button class="btn sm justify-self-start">View order</button>\n    </div>\n  </details>\n</div>` },
    ],
    attributes: [['name', 'On <details>: items with the same name close each other.'], ['open', 'On <details>: open at the start.']],
    access: ['Enter and Space open and close an item.', 'Browser page search can open a closed item in browsers that support it.'],
  },
  {
    id: 'avatar', name: 'Avatar', base: 'avatar', uses: ['color', 'style', 'size'], mods: ['square', 'online'],
    summary: 'Shows a person by photo, initials or icon.',
    sample: (c, label) => `<span class="${c}" role="img" aria-label="${label}">${label.split(' ').map((w) => w[0]).join('').toUpperCase()}</span>`,
    classes: [['avatar', 'component', 'The circle. Holds an <img>, initials or an <svg>.'], ['avatars', 'part', 'Wraps several avatars so they overlap.'], ['square', 'modifier', 'Rounded square, for teams and stores.'], ['online', 'modifier', 'Adds a green dot.']],
    examples: [
      { title: 'Photo', text: 'Use your own image address in src.', html: `<span class="avatar xl"><img src="/person.svg" alt="Mei Tanaka"></span>\n<span class="avatar xl square"><img src="/person.svg" alt="Mei Tanaka"></span>\n<span class="avatar xl online"><img src="/person.svg" alt="Mei Tanaka, online"></span>` },
      { title: 'Icon', text: 'For someone without a photo or name.', html: `<span class="avatar lg" role="img" aria-label="Guest">\n  ${person}\n</span>` },
      { title: 'Group', html: `<div class="avatars">\n  <span class="avatar primary" role="img" aria-label="Mei Tanaka">MT</span>\n  <span class="avatar info" role="img" aria-label="Jonas Weber">JW</span>\n  <span class="avatar success" role="img" aria-label="Aisha Bello">AB</span>\n  <span class="avatar" role="img" aria-label="4 more people">+4</span>\n</div>` },
      { title: 'With a name', html: `<div class="flex items-center gap-3">\n  <span class="avatar primary lg" aria-hidden="true">MT</span>\n  <div>\n    <p class="font-medium">Mei Tanaka</p>\n    <p class="text-sm text-muted">Store owner</p>\n  </div>\n</div>` },
    ],
    attributes: [['alt', 'On the <img>: the person\'s name.'], ['role="img"', 'On initials, so they are not read letter by letter.'], ['aria-label', 'On initials: the full name.']],
    access: ['If the name is written next to the avatar, hide the avatar with aria-hidden="true".', 'Say "online" in the label too. The dot is only visual.'],
  },
  {
    id: 'toast', name: 'Toast', base: 'toast', uses: ['color'], mods: [], stack: true,
    summary: 'A short message in the corner that goes away by itself.',
    sample: (c, label) => `<div class="${c}">\n  <div>${label}</div>\n  <button aria-label="Close">${cross}</button>\n</div>`,
    note: 'toast() and data-toast need ui-kit.js. The Docs tab explains how to import it.',
    classes: [['toast', 'component', 'One message. The text goes in a <div>, then any buttons.'], ['toasts', 'part', 'The corner that holds the messages. ui-kit.js adds it for you.']],
    examples: [
      { title: 'Show one', text: 'With ui-kit.js on the page, data-toast shows a message on click. In your own code, call toast("Order saved", { color: "success" }).', stack: false, html: `<button class="btn" data-toast="Order saved" data-toast-color="success">Save order</button>\n<button class="btn" data-toast="Card declined. Try another card." data-toast-color="danger">Fail a payment</button>\n<button class="btn" data-toast="Link copied">Copy link</button>` },
      { title: 'With an action', html: `<div class="toast">\n  <div>Order archived</div>\n  <button>Undo</button>\n  <button aria-label="Close">${cross}</button>\n</div>` },
      { title: 'Title and text', html: `<div class="toast success">\n  <div><strong>Refund sent</strong><br>Mei will see it in 3 to 5 days.</div>\n  <button aria-label="Close">${cross}</button>\n</div>` },
    ],
    attributes: [['data-toast', 'On a button: the message to show on click.'], ['data-toast-color', 'On the same button: any color word.']],
    access: ['Messages are announced without moving focus.', 'The timer stops while someone hovers over or focuses a message.', 'danger messages stay until closed. The rest go after 5 seconds.', 'Do not put anything here that people must act on. Use an alert or a modal.'],
  },
  {
    id: 'progress', name: 'Progress', base: 'progress', uses: ['color', 'size'], mods: [], stack: true,
    summary: 'Shows how far along something is.',
    sample: (c, label) => `<progress class="${c}" value="60" max="100" aria-label="${label}"></progress>`,
    classes: [['progress', 'component', 'The bar. Use it on a <progress>.']],
    examples: [
      { title: 'With a label', html: `<div class="grid gap-2 text-sm">\n  <div class="flex justify-between"><label class="font-medium" for="progress-upload">Uploading photos</label><span class="text-muted tabular-nums">12 of 20</span></div>\n  <progress class="progress" id="progress-upload" value="12" max="20"></progress>\n</div>` },
      { title: 'Unknown length', text: 'Leave out value while you do not know how long it takes.', html: `<progress class="progress" aria-label="Loading orders"></progress>` },
    ],
    attributes: [['value', 'How much is done. Leave it out for a moving bar.'], ['max', 'The value that means finished.']],
    access: ['Name the bar with a <label> or aria-label.', 'The browser reads out the percentage.'],
  },
  {
    id: 'skeleton', name: 'Skeleton', base: 'skeleton', uses: [], mods: ['circle'],
    summary: 'Holds the place of content while it loads.',
    sample: (c) => `<div class="${c} size-16"></div>`,
    classes: [['skeleton', 'component', 'The shape. Set its size with Tailwind, such as h-4 w-40.'], ['circle', 'modifier', 'Fully round, for avatars and pills.']],
    examples: [
      { title: 'Lines of text', stack: true, html: `<div class="grid gap-3" aria-hidden="true">\n  <div class="skeleton h-4 w-full"></div>\n  <div class="skeleton h-4 w-11/12"></div>\n  <div class="skeleton h-4 w-2/3"></div>\n</div>` },
      { title: 'Card', stack: true, html: `<div class="card" role="group" aria-busy="true" aria-label="Loading order">\n  <div class="flex items-center gap-3">\n    <div class="skeleton circle size-11"></div>\n    <div class="grid flex-1 gap-2">\n      <div class="skeleton h-4 w-1/2"></div>\n      <div class="skeleton h-4 w-1/3"></div>\n    </div>\n  </div>\n  <div class="skeleton h-28"></div>\n</div>` },
    ],
    attributes: [['aria-busy="true"', 'On the section that is loading. Remove it when the content arrives.']],
    access: ['Hide the shapes from screen readers, or name the loading section.', 'The shimmer stops for people who ask for less motion.'],
  },
  {
    id: 'breadcrumbs', name: 'Breadcrumbs', base: 'breadcrumbs', uses: ['size'], mods: [],
    summary: 'Shows where a page sits, with links back up.',
    sample: (c, label) => `<nav aria-label="Breadcrumb, ${label}">\n  <ol class="${c}">\n    <li><a href="#">Store</a></li>\n    <li><a href="#">Orders</a></li>\n    <li aria-current="page">ORD-4821</li>\n  </ol>\n</nav>`,
    classes: [['breadcrumbs', 'component', 'The list. Use it on an <ol> inside a <nav>.']],
    examples: [
      { title: 'With an icon', html: `<nav aria-label="Breadcrumb with icon">\n  <ol class="breadcrumbs">\n    <li><a href="#">${svg('<path d="M2.500 7 8 2.500 13.500 7v6.500h-11z"/>')}Home</a></li>\n    <li><a href="#">Products</a></li>\n    <li aria-current="page">Linen shirt</li>\n  </ol>\n</nav>` },
    ],
    attributes: [['aria-current="page"', 'On the last <li>: the page you are on.'], ['aria-label', 'On the <nav>: "Breadcrumb".']],
    access: ['The arrows are drawn with CSS, so they are not read out.', 'Long trails wrap onto a second line on phones.'],
  },
  {
    id: 'pagination', name: 'Pagination', base: 'pagination', uses: ['color', 'size'], mods: [],
    summary: 'Moves through a long list, page by page.',
    sample: (c, label) => `<nav class="${c}" aria-label="Pages, ${label}">\n  <a href="#" aria-label="Previous page">${back}</a>\n  <a href="#">1</a>\n  <a href="#" aria-current="page">2</a>\n  <a href="#">3</a>\n  <span>…</span>\n  <a href="#">12</a>\n  <a href="#" aria-label="Next page">${forward}</a>\n</nav>`,
    classes: [['pagination', 'component', 'The row. Put links, buttons, or a <span> for the gap directly inside.']],
    examples: [
      { title: 'First page', text: 'Use a disabled button when there is no page to go to.', html: `<nav class="pagination" aria-label="Order pages">\n  <button aria-label="Previous page" disabled>${back}</button>\n  <button aria-current="page">1</button>\n  <button>2</button>\n  <button>3</button>\n  <button aria-label="Next page">${forward}</button>\n</nav>` },
      { title: 'Previous and next', html: `<nav class="pagination" aria-label="Orders">\n  <a href="#">${back}Previous</a>\n  <span>Page 2 of 12</span>\n  <a href="#">Next${forward}</a>\n</nav>` },
    ],
    attributes: [['aria-current="page"', 'Marks the current page.'], ['disabled', 'Fades a button and blocks clicks.'], ['aria-label', 'Names the arrows and the <nav>.']],
    access: ['Use links when each page has its own address, so people can open and share it.', 'On touch screens every target is at least 44px.'],
  },
  {
    id: 'steps', name: 'Steps', base: 'steps', uses: ['color', 'size'], mods: ['vertical', 'done'], stack: true,
    summary: 'Shows progress through a task with a few stages.',
    sample: (c) => `<ol class="${c}">\n  <li>Cart</li>\n  <li aria-current="step">Shipping</li>\n  <li>Payment</li>\n</ol>`,
    classes: [['steps', 'component', 'The list. Use it on an <ol>. Numbers and ticks are added for you.'], ['vertical', 'modifier', 'Stacks the steps.'], ['done', 'modifier', 'Ticks every step, for when the task is finished.']],
    examples: [
      { title: 'With details', html: `<ol class="steps vertical">\n  <li>\n    <div>Order placed<br><span class="text-sm font-normal text-muted">Today, 9:12 am</span></div>\n  </li>\n  <li aria-current="step">\n    <div>Packing<br><span class="text-sm font-normal text-muted">Ready by noon</span></div>\n  </li>\n  <li>\n    <div>On its way<br><span class="text-sm font-normal text-muted">Arrives tomorrow</span></div>\n  </li>\n</ol>` },
    ],
    attributes: [['aria-current="step"', 'Marks the current step. The ones before it are ticked by themselves.']],
    access: ['Finished steps are read out as "Done:" in browsers that support alternative text in CSS.', 'Keep it to about five steps, so the labels fit on a phone.'],
  },
  {
    id: 'drawer', name: 'Drawer', base: 'drawer', uses: ['size'], mods: ['left', 'bottom'],
    summary: 'A panel that slides in from the edge of the screen.',
    sample: (c, label) => {
      const key = id('drawer', label)
      return `<button class="btn" command="show-modal" commandfor="${key}">${label}</button>\n<dialog class="${c}" id="${key}" closedby="any" aria-labelledby="${key}-title">\n  <h3 class="drawer-title" id="${key}-title">Order ORD-4821</h3>\n  <p class="text-muted">2 linen shirts and 1 canvas bag.</p>\n  <div class="drawer-actions">\n    <button class="btn" command="close" commandfor="${key}">Close</button>\n    <button class="btn primary" command="close" commandfor="${key}">Mark fulfilled</button>\n  </div>\n</dialog>`
    },
    classes: [['drawer', 'component', 'The panel. Use it on a <dialog>. Opens from the right.'], ['left', 'modifier', 'Opens from the left.'], ['bottom', 'modifier', 'Opens from the bottom, at full width.'], ['drawer-title', 'part', 'The heading.'], ['drawer-actions', 'part', 'A row of buttons, kept at the bottom.']],
    examples: [
      { title: 'Page menu', html: `<button class="btn" command="show-modal" commandfor="drawer-menu">Open menu</button>\n<dialog class="drawer left sm" id="drawer-menu" closedby="any" aria-label="Main menu">\n  <ul class="menu bg-transparent p-0 shadow-none">\n    <li><a href="#" aria-current="page">Orders</a></li>\n    <li><a href="#">Products</a></li>\n    <li><a href="#">Customers</a></li>\n  </ul>\n</dialog>` },
      { title: 'With a form', html: `<button class="btn primary" command="show-modal" commandfor="drawer-form">Filter orders</button>\n<dialog class="drawer" id="drawer-form" closedby="any" aria-labelledby="drawer-form-title">\n  <h3 class="drawer-title" id="drawer-form-title">Filter orders</h3>\n  <form method="dialog" class="flex flex-1 flex-col gap-5">\n    <label class="field">Status\n      <select class="select">\n        <option>All</option>\n        <option>Unfulfilled</option>\n      </select>\n    </label>\n    <label class="field">Customer\n      <input class="input" placeholder="Name or email">\n    </label>\n    <div class="drawer-actions">\n      <button class="btn primary">Show orders</button>\n    </div>\n  </form>\n</dialog>` },
    ],
    attributes: [['command="show-modal"', 'On a button: opens the drawer named in commandfor.'], ['command="close"', 'On a button: closes it.'], ['commandfor', 'The id of the drawer.'], ['closedby="any"', 'On the dialog: a click outside also closes it.']],
    access: ['Focus moves into the panel and returns to the button after closing.', 'Escape closes it.', 'Name it with aria-labelledby or aria-label.'],
    note: 'Older browsers do not support command yet. Import ui-kit.js to cover them.',
  },
]
