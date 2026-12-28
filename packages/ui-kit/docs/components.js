import { library } from './library.js'
import { more } from './more.js'
import { tools } from './tools.js'
import { effects } from './effects.js'
import { colors, sizes, styles } from './words.js'

const cap = (word) => word[0].toUpperCase() + word.slice(1)


const icons = {
  plus: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg>',
  check: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="10" r="7.500"/><path d="m6.800 10.300 2.200 2.200 4.300-4.800"/></svg>',
}

/*
  sample(classes, label) returns the smallest complete use of a component.
  The site builds the live builder and the color, style and size examples from it.
*/
const list = [
  {
    id: 'button', name: 'Button', base: 'btn', uses: ['color', 'style', 'size'], mods: [],
    summary: 'Starts an action, or links somewhere important.',
    sample: (c, label) => `<button class="${c}">${label}</button>`,
    classes: [
      ['btn', 'component', 'The button. Use it on a <button> or an <a>.'],
      ['icon', 'modifier', 'A round button for a single icon.'],
    ],
    examples: [
      { title: 'Default', text: 'With no color, a button takes the surface color, so it stays quiet next to a primary one.', html: `<button class="btn">Cancel</button>\n<button class="btn primary">Save changes</button>` },
      { title: 'With an icon', text: 'Put an <svg> inside. It scales with the text.', html: `<button class="btn primary">\n  ${icons.plus}\n  New order\n</button>` },
      { title: 'Icon only', text: 'Add aria-label, because there is no text to read out.', html: `<button class="btn icon" aria-label="Add">\n  ${icons.plus}\n</button>\n<button class="btn icon primary lg" aria-label="Add">\n  ${icons.plus}\n</button>` },
      { title: 'Loading', text: 'aria-busy="true" shows a spinner and blocks clicks.', html: `<button class="btn primary" aria-busy="true">Saving</button>` },
      { title: 'Disabled', html: `<button class="btn" disabled>Default</button>\n<button class="btn primary" disabled>Primary</button>` },
      { title: 'Link', text: 'Same look on a link.', html: `<a class="btn primary soft" href="#">View order</a>` },
      { title: 'Full width', text: 'Any Tailwind utility works on top.', html: `<button class="btn primary w-full">Pay $128.00</button>` },
      { title: 'Responsive', text: 'Small on phones, large from the md breakpoint up.', html: `<button class="btn primary sm md:lg">Check out</button>` },
    ],
    attributes: [['disabled', 'Fades the button and blocks clicks.'], ['aria-disabled="true"', 'The same look for a link, which cannot be disabled.'], ['aria-busy="true"', 'Shows a spinner and blocks clicks.'], ['aria-label', 'Names a button that only has an icon.']],
    access: ['Use a <button> for actions and an <a> for navigation.', 'Keyboard focus shows a ring in the theme color.', 'On touch screens every size is at least 44px tall.'],
  },
  {
    id: 'input', name: 'Input', base: 'input', uses: ['color', 'size'], mods: [], stack: true,
    summary: 'A text field, on its own or with a label and hint.',
    sample: (c, label) => `<input class="${c}" placeholder="${label}" aria-label="${label}">`,
    classes: [
      ['input', 'component', 'The text field. Works on <input> and <textarea>.'],
      ['field', 'part', 'A label that wraps a control. A <small> inside becomes the hint.'],
    ],
    examples: [
      { title: 'With a label', html: `<label class="field">Store name\n  <input class="input" placeholder="Shown on receipts">\n</label>` },
      { title: 'With a hint', html: `<label class="field">Support email\n  <input class="input" type="email" placeholder="help@example.com" aria-describedby="input-hint">\n  <small id="input-hint">Customers can reply to this address</small>\n</label>` },
      { title: 'Error', text: 'aria-invalid="true" turns the border and the hint red.', html: `<label class="field">Support email\n  <input class="input" type="email" value="help@example" aria-invalid="true" aria-describedby="input-error">\n  <small id="input-error">Add the ending, such as .com</small>\n</label>` },
      { title: 'Text area', html: `<label class="field">Note\n  <textarea class="input" placeholder="Anything the packer should know"></textarea>\n</label>` },
      { title: 'Disabled', html: `<input class="input" value="ORD-4821" aria-label="Order number" disabled>` },
    ],
    attributes: [['aria-invalid="true"', 'Shows the error look.'], ['required, type, pattern', 'If the value fails the browser check after typing, the error look shows on its own.'], ['disabled', 'Fades the field and blocks typing.']],
    access: ['Give every field a label, or an aria-label.', 'Link the hint with aria-describedby so it is read out.', 'Text is at least 16px on touch screens, so phones do not zoom in.'],
  },
  {
    id: 'select', name: 'Select', base: 'select', uses: ['color', 'size'], mods: [], stack: true,
    summary: "Picks one option from a list.",
    sample: (c, label) => `<select class="${c}" aria-label="${label}">\n  <option>${label}</option>\n  <option>Another option</option>\n</select>`,
    classes: [['select', 'component', 'The list. Use it on a <select>.'], ['field', 'part', 'Adds a label and hint, the same as for an input.']],
    examples: [
      { title: 'With a label', html: `<label class="field">Shipping\n  <select class="select">\n    <option>Standard, 3 to 5 days</option>\n    <option>Express, next day</option>\n  </select>\n</label>` },
      { title: 'Groups', html: `<label class="field">Pickup store\n  <select class="select">\n    <optgroup label="Mumbai">\n      <option>Bandra</option>\n      <option>Colaba</option>\n    </optgroup>\n    <optgroup label="Delhi">\n      <option>Khan Market</option>\n    </optgroup>\n  </select>\n</label>` },
      { title: 'Error', html: `<label class="field">Country\n  <select class="select" aria-invalid="true" aria-describedby="select-error">\n    <option>Choose a country</option>\n    <option>India</option>\n  </select>\n  <small id="select-error">Choose where to ship the order</small>\n</label>` },
      { title: 'Disabled', html: `<select class="select" aria-label="Currency" disabled>\n  <option>Indian rupee</option>\n</select>` },
    ],
    attributes: [['aria-invalid="true"', 'Shows the error look.'], ['disabled', 'Fades the list and blocks changes.']],
    access: ['It is a real <select>, so forms, arrow keys, typing a letter and screen readers all work.', 'Browsers that cannot style the open list show their own instead.', 'Give it a label, or an aria-label.'],
  },
  {
    id: 'checkbox', name: 'Checkbox', base: 'checkbox', uses: ['color', 'size'], mods: [],
    summary: 'Chooses any number of options.',
    sample: (c, label) => `<input type="checkbox" class="${c}" aria-label="${label}" checked>`,
    classes: [['checkbox', 'component', 'The box. Use it on <input type="checkbox">.']],
    examples: [
      { title: 'With a label', text: 'Wrap both in a <label> so the text can be clicked too.', html: `<label class="flex items-center gap-2.5">\n  <input type="checkbox" class="checkbox" checked>\n  Gift wrap\n</label>` },
      { title: 'List', stack: true, html: `<fieldset class="grid gap-3">\n  <legend class="mb-3 font-medium">Send me</legend>\n  <label class="flex items-center gap-2.5"><input type="checkbox" class="checkbox" checked>Order updates</label>\n  <label class="flex items-center gap-2.5"><input type="checkbox" class="checkbox">Stock alerts</label>\n  <label class="flex items-center gap-2.5"><input type="checkbox" class="checkbox">Monthly report</label>\n</fieldset>` },
      { title: 'Disabled', html: `<input type="checkbox" class="checkbox" aria-label="Off" disabled>\n<input type="checkbox" class="checkbox" aria-label="On" checked disabled>` },
      { title: 'Error', html: `<label class="flex items-center gap-2.5">\n  <input type="checkbox" class="checkbox" aria-invalid="true">\n  I accept the terms\n</label>` },
    ],
    attributes: [['checked', 'Ticked at the start.'], ['indeterminate', 'Shows a dash for "some of them". It can only be set from JavaScript: box.indeterminate = true.'], ['aria-invalid="true"', 'Red border.'], ['disabled', 'Fades the box and blocks clicks.']],
    access: ['The tap area is larger than the visible box.', 'Group related boxes in a <fieldset> with a <legend>.'],
  },
  {
    id: 'radio', name: 'Radio', base: 'radio', uses: ['color', 'size'], mods: [],
    summary: 'Chooses one option when all of them should be visible.',
    sample: (c, label) => `<input type="radio" class="${c}" name="radio-${label.toLowerCase().replace(/ /g, '-')}" aria-label="${label}" checked>`,
    classes: [['radio', 'component', 'The circle. Use it on <input type="radio">.']],
    examples: [
      { title: 'Group', text: 'Options with the same name belong together.', stack: true, html: `<fieldset class="grid gap-3">\n  <legend class="mb-3 font-medium">Payment</legend>\n  <label class="flex items-center gap-2.5"><input type="radio" class="radio" name="payment" checked>Card</label>\n  <label class="flex items-center gap-2.5"><input type="radio" class="radio" name="payment">Bank transfer</label>\n  <label class="flex items-center gap-2.5"><input type="radio" class="radio" name="payment">Cash on delivery</label>\n</fieldset>` },
      { title: 'As cards', stack: true, html: `<div class="grid gap-3 sm:grid-cols-2">\n  <label class="card cursor-pointer flex-row items-start has-checked:ring-2 has-checked:ring-primary">\n    <input type="radio" class="radio" name="speed" checked>\n    <span>Standard<br><span class="text-sm text-muted">3 to 5 days, free</span></span>\n  </label>\n  <label class="card cursor-pointer flex-row items-start has-checked:ring-2 has-checked:ring-primary">\n    <input type="radio" class="radio" name="speed">\n    <span>Express<br><span class="text-sm text-muted">Next day, $12.00</span></span>\n  </label>\n</div>` },
      { title: 'Disabled', html: `<input type="radio" class="radio" name="radio-off" aria-label="Off" disabled>\n<input type="radio" class="radio" name="radio-on" aria-label="On" checked disabled>` },
    ],
    attributes: [['name', 'Links the options, so only one can be chosen.'], ['checked', 'Chosen at the start.'], ['disabled', 'Fades the option and blocks clicks.']],
    access: ['Arrow keys move between options with the same name.', 'Group options in a <fieldset> with a <legend>.'],
  },
  {
    id: 'toggle', name: 'Toggle', base: 'toggle', uses: ['color', 'size'], mods: [],
    summary: 'Turns a setting on or off right away.',
    sample: (c, label) => `<input type="checkbox" role="switch" class="${c}" aria-label="${label}" checked>`,
    classes: [['toggle', 'component', 'The switch. Use it on <input type="checkbox" role="switch">.']],
    examples: [
      { title: 'With a label', html: `<label class="flex items-center gap-3">\n  <input type="checkbox" role="switch" class="toggle" checked>\n  Email receipts\n</label>` },
      { title: 'Settings list', stack: true, html: `<div class="card gap-0 divide-y divide-line py-1">\n  <label class="flex items-center justify-between gap-4 py-3">\n    Hold risky orders\n    <input type="checkbox" role="switch" class="toggle" checked>\n  </label>\n  <label class="flex items-center justify-between gap-4 py-3">\n    Weekly summary\n    <input type="checkbox" role="switch" class="toggle">\n  </label>\n</div>` },
      { title: 'Disabled', html: `<input type="checkbox" role="switch" class="toggle" aria-label="Off" disabled>\n<input type="checkbox" role="switch" class="toggle" aria-label="On" checked disabled>` },
    ],
    attributes: [['role="switch"', 'Makes screen readers say "on" and "off".'], ['checked', 'On at the start.'], ['disabled', 'Fades the switch and blocks clicks.']],
    access: ['Use a toggle when the change applies at once, and a checkbox when there is a Save button.', 'Space turns it on and off.'],
  },
  {
    id: 'card', name: 'Card', base: 'card', uses: ['color', 'style', 'size'], mods: [], grid: true,
    summary: 'Groups related content in a panel.',
    sample: (c, label) => `<div class="${c}">\n  <h3 class="card-title">${label}</h3>\n  <p class="text-sm">Orders placed before noon ship today.</p>\n</div>`,
    classes: [
      ['card', 'component', 'The panel. Stacks its content with even spacing.'],
      ['card-title', 'part', 'The heading.'],
      ['card-actions', 'part', 'A row of buttons, kept at the bottom.'],
      ['glass', 'utility', 'Frosted glass, for a card that floats over other content.'],
    ],
    examples: [
      { title: 'With actions', html: `<div class="card">\n  <h3 class="card-title">Canvas bag</h3>\n  <p class="text-sm text-muted">Heavy cotton with an inside pocket.</p>\n  <div class="card-actions">\n    <button class="btn sm primary">Add to cart</button>\n    <button class="btn sm ghost">Details</button>\n  </div>\n</div>` },
      { title: 'Bold panel', text: 'A color word fills the card with a gradient.', html: `<div class="card primary">\n  <p class="text-sm">Sales this month</p>\n  <p class="text-4xl font-semibold tracking-tight">$79,431</p>\n</div>` },
      { title: 'No padding', text: 'Use Tailwind utilities for lists and images that touch the edge.', html: `<div class="card gap-0 divide-y divide-line p-0">\n  <p class="px-5 py-3">Linen shirt</p>\n  <p class="px-5 py-3">Canvas bag</p>\n  <p class="px-5 py-3">Wool cap</p>\n</div>` },
      { title: 'Glass', html: `<div class="rounded-card bg-linear-to-br from-primary to-secondary p-8">\n  <div class="card glass text-ink">\n    <h3 class="card-title">Now playing</h3>\n    <p class="text-sm">The color behind shows through.</p>\n  </div>\n</div>` },
    ],
    attributes: [],
    access: ['Use a real heading level for card-title, such as <h2> or <h3>.', 'Text on every colored card meets 4.5:1 contrast.'],
  },
  {
    id: 'badge', name: 'Badge', base: 'badge', uses: ['color', 'style', 'size'], mods: ['dot'],
    summary: 'A short status, count or label.',
    sample: (c, label) => `<span class="${c}">${label}</span>`,
    classes: [['badge', 'component', 'The label. Soft by default.'], ['dot', 'modifier', 'Adds a small dot before the text.']],
    examples: [
      { title: 'Status dot', html: `<span class="badge success dot">Paid</span>\n<span class="badge warning dot">Due soon</span>\n<span class="badge danger dot">Failed</span>\n<span class="badge dot">Draft</span>` },
      { title: 'In a button', html: `<button class="btn">\n  Inbox\n  <span class="badge primary solid sm">12</span>\n</button>` },
      { title: 'With an icon', html: `<span class="badge success">\n  ${icons.check}\n  Verified\n</span>` },
    ],
    attributes: [],
    access: ['Do not rely on color alone. Say the status in words.'],
  },
  {
    id: 'alert', name: 'Alert', base: 'alert', uses: ['color', 'style', 'size'], mods: [], stack: true,
    summary: 'A message that stays on the page.',
    sample: (c, label) => `<div class="${c}">\n  <div><strong>${label}.</strong> Orders placed today ship on Monday.</div>\n</div>`,
    classes: [['alert', 'component', 'The message row. Put the text in a <div>, with <strong> for the lead.']],
    examples: [
      { title: 'With an icon', html: `<div class="alert success" role="status">\n  ${icons.check}\n  <div><strong>Refund sent.</strong> Mei will see it in 3 to 5 days.</div>\n</div>` },
      { title: 'With an action', html: `<div class="alert danger" role="alert">\n  <div><strong>Payment failed.</strong> Ask Jonas for another card.</div>\n  <button class="btn sm danger">Retry</button>\n</div>` },
      { title: 'Plain', text: 'With no color, for messages that are not urgent.', html: `<div class="alert">\n  <div>Your trial ends in 12 days.</div>\n  <button class="btn sm">See plans</button>\n</div>` },
    ],
    attributes: [['role="alert"', 'Read out at once. Keep it for errors.'], ['role="status"', 'Read out when the person pauses.']],
    access: ['Say what happened and what to do next.', 'Do not rely on color alone.'],
  },
  {
    id: 'modal', name: 'Modal', base: 'modal', uses: ['size'], mods: [],
    summary: 'Asks for a decision before anything else can happen.',
    sample: (c, label) => {
      const id = `modal-${label.toLowerCase().replace(/ /g, '-')}`
      return `<button class="btn" command="show-modal" commandfor="${id}">${label}</button>\n<dialog class="${c}" id="${id}" closedby="any" aria-labelledby="${id}-title">\n  <h3 class="modal-title" id="${id}-title">Cancel this order?</h3>\n  <p class="mt-2 text-muted">Mei Tanaka will be refunded $128.00.</p>\n  <div class="modal-actions">\n    <button class="btn" command="close" commandfor="${id}">Keep order</button>\n    <button class="btn danger" command="close" commandfor="${id}">Cancel order</button>\n  </div>\n</dialog>`
    },
    classes: [['modal', 'component', 'The window. Use it on a <dialog>.'], ['modal-title', 'part', 'The heading.'], ['modal-actions', 'part', 'A row of buttons at the bottom right.']],
    examples: [
      { title: 'With a form', text: 'method="dialog" closes the window when the form is sent.', html: `<button class="btn primary" command="show-modal" commandfor="modal-form">Add product</button>\n<dialog class="modal sm" id="modal-form" aria-labelledby="modal-form-title">\n  <form method="dialog" class="grid gap-5">\n    <h3 class="modal-title" id="modal-form-title">Add product</h3>\n    <label class="field">Name\n      <input class="input" placeholder="Linen shirt" required>\n    </label>\n    <label class="field">Price\n      <input class="input" inputmode="decimal" placeholder="$48.00">\n    </label>\n    <div class="modal-actions mt-0">\n      <button class="btn" type="button" command="close" commandfor="modal-form">Cancel</button>\n      <button class="btn primary">Add product</button>\n    </div>\n  </form>\n</dialog>` },
    ],
    attributes: [['command="show-modal"', 'On a button: opens the dialog named in commandfor.'], ['command="close"', 'On a button: closes it.'], ['commandfor', 'The id of the dialog.'], ['closedby="any"', 'On the dialog: a click outside also closes it.']],
    access: ['Focus moves into the window and returns to the button after closing.', 'Escape closes it.', 'Name it with aria-labelledby.'],
    note: 'Older browsers do not support command yet. Import ui-kit.js to cover them.',
  },
  {
    id: 'dropdown', name: 'Dropdown', base: 'dropdown', uses: [], mods: ['end', 'top'], menu: true,
    summary: 'Opens a panel or menu from a button.',
    sample: (c, label) => {
      const id = `dropdown-${label.toLowerCase().replace(/ /g, '-')}`
      return `<button class="btn" popovertarget="${id}">${label}</button>\n<ul class="${c} menu" id="${id}" popover="auto">\n  <li><button>Edit order</button></li>\n  <li><button>Duplicate</button></li>\n  <li><hr></li>\n  <li><button class="danger">Cancel order</button></li>\n</ul>`
    },
    classes: [['dropdown', 'component', 'Places the panel next to its button. Combine it with menu or card.'], ['end', 'modifier', "Lines up with the button's right edge."], ['top', 'modifier', 'Opens above the button.']],
    examples: [
      { title: 'Card inside', text: 'Any content works, not only a menu.', html: `<button class="btn" popovertarget="dropdown-card">Delivery details</button>\n<div class="dropdown card bg-raised" id="dropdown-card" popover="auto">\n  <h3 class="card-title">Express</h3>\n  <p class="text-sm text-muted">Arrives tomorrow before 6 pm.</p>\n</div>` },
    ],
    attributes: [['popovertarget', 'On the button: the id of the panel.'], ['popover="auto"', 'On the panel: Escape or an outside click closes it.']],
    access: ['Escape closes it and focus returns to the button.', 'Near the edge of the screen it flips to the side with room.'],
    note: 'Placement uses CSS anchor positioning. In browsers without it, the panel opens in the center of the screen.',
  },
  {
    id: 'tabs', name: 'Tabs', base: 'tabs', uses: ['color', 'size'], mods: ['line'],
    summary: 'Switches between views, or picks one value.',
    sample: (c, label) => {
      const name = `tabs-${label.toLowerCase().replace(/ /g, '-')}`
      return `<div class="${c}" role="radiogroup" aria-label="${label}">\n  <label class="tab"><input type="radio" name="${name}" checked>Day</label>\n  <label class="tab"><input type="radio" name="${name}">Week</label>\n  <label class="tab"><input type="radio" name="${name}">Month</label>\n</div>`
    },
    classes: [['tabs', 'component', 'The row. A thumb slides to the chosen tab.'], ['tab', 'part', 'One tab: a <label>, <button> or <a>.'], ['line', 'modifier', 'An underline instead of a pill.']],
    examples: [
      { title: 'Switch panels', text: 'Needs ui-kit.js, which also adds the arrow keys.', stack: true, html: `<div>\n  <div class="tabs" role="tablist" aria-label="Order">\n    <button class="tab" role="tab" aria-selected="true" aria-controls="panel-items">Items</button>\n    <button class="tab" role="tab" aria-selected="false" aria-controls="panel-shipping" tabindex="-1">Shipping</button>\n  </div>\n  <div class="pt-4" role="tabpanel" id="panel-items">2 linen shirts and 1 canvas bag.</div>\n  <div class="pt-4" role="tabpanel" id="panel-shipping" hidden>Express, arrives tomorrow.</div>\n</div>` },
      { title: 'Links to pages', text: 'Mark the current page with aria-current="page".', html: `<nav class="tabs" aria-label="Store">\n  <a class="tab" href="#" aria-current="page">Orders</a>\n  <a class="tab" href="#">Products</a>\n  <a class="tab" href="#">Customers</a>\n</nav>` },
      { title: 'Disabled tab', html: `<div class="tabs" role="radiogroup" aria-label="Plan">\n  <label class="tab"><input type="radio" name="tabs-plan" checked>Monthly</label>\n  <label class="tab"><input type="radio" name="tabs-plan" disabled>Yearly</label>\n</div>` },
    ],
    attributes: [['aria-selected="true"', 'The open tab, on a <button role="tab">.'], ['aria-controls', 'The id of the panel the tab opens.'], ['aria-current="page"', 'The current page, on an <a>.'], ['hidden', 'On every panel except the open one.']],
    access: ['Radio tabs work with arrow keys and no JavaScript.', 'Give the row an aria-label.'],
  },
  {
    id: 'table', name: 'Table', base: 'table', uses: ['color', 'size'], mods: ['striped'], stack: true,
    summary: 'Shows rows of data that people compare.',
    sample: (c, label) => `<table class="${c}">\n  <thead><tr><th>Product</th><th>Stock</th><th>Price</th></tr></thead>\n  <tbody>\n    <tr aria-selected="true"><td>${label}</td><td>24</td><td>$48.00</td></tr>\n    <tr><td>Canvas bag</td><td>6</td><td>$32.00</td></tr>\n  </tbody>\n</table>`,
    colorNote: 'The color sets the tint of a selected row.',
    classes: [['table', 'component', 'The table. Use it on a <table>.'], ['striped', 'modifier', 'Shades every second row.']],
    examples: [
      { title: 'In a card', text: 'The card scrolls sideways when the table is too wide for a phone.', html: `<div class="card gap-0 overflow-x-auto p-0">\n  <table class="table">\n    <thead><tr><th>Order</th><th>Status</th><th class="text-end">Total</th></tr></thead>\n    <tbody>\n      <tr><td>Mei Tanaka</td><td><span class="badge warning dot">Unfulfilled</span></td><td class="text-end tabular-nums">$128.00</td></tr>\n      <tr><td>Aisha Bello</td><td><span class="badge success dot">Fulfilled</span></td><td class="text-end tabular-nums">$212.00</td></tr>\n    </tbody>\n  </table>\n</div>` },
      { title: 'Choose rows', html: `<table class="table">\n  <thead><tr><th><span class="sr-only">Select</span></th><th>Customer</th><th>Total</th></tr></thead>\n  <tbody>\n    <tr aria-selected="true"><td><input type="checkbox" class="checkbox" aria-label="Select Mei Tanaka" checked></td><td>Mei Tanaka</td><td>$128.00</td></tr>\n    <tr><td><input type="checkbox" class="checkbox" aria-label="Select Jonas Weber"></td><td>Jonas Weber</td><td>$64.50</td></tr>\n  </tbody>\n</table>` },
    ],
    attributes: [['aria-selected="true"', 'On a <tr>: tints the row.']],
    access: ['Use <th> for headings, inside <thead>.', 'Right-align numbers with text-end and tabular-nums so they line up.'],
  },
  {
    id: 'menu', name: 'Menu', base: 'menu', uses: ['size'], mods: [],
    summary: 'A list of links or actions, for sidebars and dropdowns.',
    sample: (c, label) => `<ul class="${c} w-56">\n  <li><a href="#" aria-current="page">${label}</a></li>\n  <li><a href="#">Products</a></li>\n  <li><a href="#">Customers</a></li>\n</ul>`,
    classes: [['menu', 'component', 'The list. Put a link or button in each <li>.'], ['menu-title', 'part', 'A small heading, on an <li>.'], ['kbd', 'part', 'A keyboard shortcut.'], ['danger', 'color', 'On one item: colors it. Any color word works.']],
    examples: [
      { title: 'Title and divider', html: `<ul class="menu w-60">\n  <li class="menu-title">Store</li>\n  <li><a href="#" aria-current="page">Orders <span class="badge primary sm">3</span></a></li>\n  <li><a href="#">Products</a></li>\n  <li><hr></li>\n  <li><button class="danger">Sign out</button></li>\n</ul>` },
      { title: 'Icons and shortcuts', html: `<ul class="menu w-60">\n  <li><button>${icons.plus}New order <kbd class="kbd">N</kbd></button></li>\n  <li><button>${icons.check}Mark fulfilled <kbd class="kbd">F</kbd></button></li>\n</ul>` },
      { title: 'Glass', html: `<div class="rounded-card bg-linear-to-br from-primary to-secondary p-8">\n  <ul class="menu glass w-56 text-ink">\n    <li><button>Share</button></li>\n    <li><button>Duplicate</button></li>\n  </ul>\n</div>` },
    ],
    attributes: [['aria-current="page"', 'Highlights the current page.'], ['disabled', 'Fades a button and blocks clicks.']],
    access: ['Wrap a menu of pages in <nav> with an aria-label.'],
  },
  {
    id: 'tooltip', name: 'Tooltip', base: 'tooltip', uses: ['color'], mods: ['bottom', 'left', 'right'],
    summary: 'Names a control on hover or keyboard focus.',
    sample: (c, label) => `<span class="${c}" data-tip="Copy link">\n  <button class="btn">${label}</button>\n</span>`,
    classes: [['tooltip', 'component', 'Wraps the control. The text comes from data-tip.'], ['bottom', 'modifier', 'Shows below.'], ['left', 'modifier', 'Shows on the left.'], ['right', 'modifier', 'Shows on the right.']],
    examples: [
      { title: 'On an icon button', html: `<span class="tooltip" data-tip="New order">\n  <button class="btn icon" aria-label="New order">\n    ${icons.plus}\n  </button>\n</span>` },
      { title: 'Positions', html: `<span class="tooltip" data-tip="Above"><button class="btn">Top</button></span>\n<span class="tooltip bottom" data-tip="Below"><button class="btn">Bottom</button></span>\n<span class="tooltip left" data-tip="On the left"><button class="btn">Left</button></span>\n<span class="tooltip right" data-tip="On the right"><button class="btn">Right</button></span>` },
    ],
    attributes: [['data-tip', 'The text to show.']],
    access: ['The tip is visual only. Name the control itself with text or aria-label.', 'Touch screens have no hover, so never hide something people need in a tooltip.'],
  },
]

const kinds = {
  color: { title: 'Colors', words: colors },
  style: { title: 'Styles', words: styles },
  size: { title: 'Sizes', words: sizes },
}

// Sidebar groups, in order.
const groups = {
  Actions: ['button', 'dropdown', 'join', 'swap', 'fab', 'swatches', 'daynight'],
  Forms: ['input', 'textarea', 'select', 'combobox', 'checkbox', 'radio', 'toggle', 'range', 'rating', 'chips', 'shades', 'wheels', 'panels', 'tags', 'otp', 'calendar', 'file', 'dropzone', 'floating', 'fieldset', 'validate', 'wizard'],
  Content: ['card', 'table', 'toolbar', 'kanban', 'list', 'stat', 'badge', 'avatar', 'accordion', 'chat', 'timeline', 'countdown', 'kbd', 'carousel', 'gallery', 'showcase', 'compare'],
  Feedback: ['alert', 'toast', 'progress', 'radial', 'loading', 'skeleton', 'status', 'empty'],
  Navigation: ['navbar', 'megamenu', 'menu', 'dock', 'tabs', 'breadcrumbs', 'pagination', 'steps', 'link', 'command'],
  Layout: ['hero', 'footer', 'divider', 'indicator', 'stack', 'split', 'mask', 'mockup'],
  Overlays: ['modal', 'drawer', 'tooltip'],
  Effects: ['spotlight', 'shine', 'aura', 'aurora', 'pattern', 'tilt', 'flip', 'magnet', 'marquee', 'reveal', 'highlight', 'tally', 'rotator', 'scratch', 'confetti'],
}
const ordered = Object.entries(groups).flatMap(([group, ids]) =>
  ids.map((id) => ({ ...[...list, ...more, ...library, ...tools, ...effects].find((c) => c.id === id), group })),
)

export const components = ordered.map((c) => {
  const label = ([word, meaning]) => (sizes.some(([s]) => s === word) ? meaning.split(',')[0] : cap(word))
  const make = (words, extra = '') => words.map((w) => c.sample(`${c.base}${extra} ${w[0]}`, label(w))).join('\n')
  const generated = []
  if (c.uses.includes('color')) generated.push({ title: 'Colors', text: c.colorNote, html: make(colors) })
  if (c.uses.includes('style')) {
    generated.push({ title: 'Styles', html: make(styles, ' primary') })
    const initial = ['badge', 'alert', 'avatar'].includes(c.id) ? 'soft' : 'solid'
    for (const [style, meaning] of styles) {
      if (style === initial) continue
      generated.push({ title: `${cap(style)} colors`, text: `${meaning}.`, html: colors.map(([color]) => c.sample(`${c.base} ${color} ${style}`, cap(color))).join('\n') })
    }
  }
  if (c.uses.includes('size')) generated.push({ title: 'Sizes', html: make(sizes) })
  if (c.mods.length) generated.push({ title: 'Modifiers', html: c.mods.map((m) => c.sample(`${c.base} ${m}`, cap(m))).join('\n') })
  const examples = [...generated, ...c.examples].map((e) => ({
    id: e.title.toLowerCase().replace(/[^a-z]+/g, '-'),
    layout: c.wide ? 'wide' : c.grid && e.stack === undefined ? 'grid' : (e.stack ?? c.stack) ? 'stack' : c.grid ? 'grid' : 'row',
    ...e,
  }))
  const shared = c.uses.flatMap((kind) => kinds[kind].words.map(([word, meaning]) => [word, kind, meaning + '.']))
  return {
    id: c.id,
    name: c.name,
    group: c.group,
    summary: c.summary,
    base: c.base,
    note: c.note,
    uses: c.uses,
    mods: c.mods,
    layout: c.wide ? 'wide' : c.stack ? 'stack' : 'row',
    template: c.sample('{class}', { button: 'Save changes', avatar: 'Mei Tanaka' }[c.id] ?? c.name),
    classes: [...c.classes, ...shared],
    examples,
    attributes: c.attributes,
    access: c.access,
  }
})
