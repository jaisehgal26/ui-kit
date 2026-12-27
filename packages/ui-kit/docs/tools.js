/* Larger tools that need a little JavaScript. components.js explains the shape. */
const key = (prefix, label) => `${prefix}-${label.toLowerCase().replace(/[^a-z]+/g, '-')}`
const svg = (d) => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const bag = svg('<path d="M3 5.5h10l.7 8H2.3zM5.5 5.5V4a2.5 2.5 0 0 1 5 0v1.5"/>')
const person = svg('<circle cx="8" cy="5.5" r="2.5"/><path d="M3 13.5c.5-2.5 2.5-3.5 5-3.5s4.5 1 5 3.5"/>')
const plus = svg('<path d="M8 3v10M3 8h10"/>')
const upload = svg('<path d="M8 10.5v-8M4.5 6 8 2.5 11.5 6M2.5 10.5v3h11v-3"/>')
const js = 'This one needs ui-kit.js. The Docs tab explains how to import it.'
const remove = svg('<path d="m4 4 8 8M12 4l-8 8"/>')

const order = ([number, customer, status, color, total, sort]) => `    <tr>
      <td><input type="checkbox" class="checkbox" aria-label="Select ${number}"></td>
      <td class="font-medium">${customer}</td>
      <td><span class="badge ${color} dot">${status}</span></td>
      <td class="tabular-nums" data-sort="${sort}">${total}</td>
    </tr>`

export const tools = [
  {
    id: 'command', name: 'Command palette', base: 'command', uses: ['size'], mods: [],
    summary: 'Finds any page or action from the keyboard.', note: js,
    sample: (c, label) => {
      const id = key('command', label)
      return `<button class="btn" command="show-modal" commandfor="${id}">${label}</button>\n<dialog class="${c}" id="${id}" closedby="any" aria-label="${label}">\n  <input role="combobox" aria-expanded="true" aria-controls="${id}-list" aria-label="Search" placeholder="Search or jump to" autocomplete="off">\n  <div id="${id}-list" role="listbox" aria-label="Results">\n    <div role="group" aria-label="Go to">\n      <a role="option" href="#" tabindex="-1">${bag}Orders</a>\n      <a role="option" href="#" tabindex="-1">${person}Customers</a>\n    </div>\n    <div role="group" aria-label="Create">\n      <button role="option" tabindex="-1">${plus}New order<kbd class="kbd sm">N</kbd></button>\n      <button role="option" tabindex="-1">${plus}New product</button>\n    </div>\n    <p data-empty hidden>Nothing found. Try another word.</p>\n  </div>\n</dialog>`
    },
    classes: [['command', 'component', 'On a <dialog> with an input and a list of links and buttons.']],
    examples: [
      { title: 'With a shortcut', text: 'data-shortcut="j" opens this one with Ctrl or Cmd + J. Most apps use "k".', html: `<button class="btn" command="show-modal" commandfor="command-key">Find a page <kbd class="kbd sm">Ctrl J</kbd></button>\n<dialog class="command" id="command-key" data-shortcut="j" closedby="any" aria-label="Find a page">\n  <input role="combobox" aria-expanded="true" aria-controls="command-key-list" aria-label="Find a page" placeholder="Page name" autocomplete="off">\n  <div id="command-key-list" role="listbox" aria-label="Pages">\n    <a role="option" href="#" tabindex="-1">Delivery times</a>\n    <a role="option" href="#" tabindex="-1">Refunds</a>\n    <a role="option" href="#" tabindex="-1">Team and roles</a>\n    <p data-empty hidden>No page has that name.</p>\n  </div>\n</dialog>` },
    ],
    attributes: [['data-shortcut', 'One letter. Ctrl or Cmd with it opens and closes the palette.'], ['role="option"', 'On each link or button. Choosing it runs it and closes the palette.'], ['role="group"', 'Groups options under its aria-label.'], ['data-empty', 'Shown when nothing matches.']],
    access: ['Arrow keys move, Enter runs, Escape closes.', 'Focus stays in the input, and screen readers announce the highlighted option.', 'Everything in it should be reachable another way too.'],
  },
  {
    id: 'combobox', name: 'Combobox', base: 'combobox', uses: [], mods: [], stack: true,
    summary: 'A select you can type in, for long lists.', note: js,
    sample: (c, label) => {
      const id = key('combobox', label)
      return `<div class="${c}">\n  <input class="input" role="combobox" aria-expanded="false" aria-controls="${id}" aria-label="Country" placeholder="Choose a country" autocomplete="off">\n  <div id="${id}" role="listbox" popover="manual" aria-label="Countries">\n${['Brazil', 'Canada', 'Germany', 'India', 'Japan', 'Nigeria', 'Portugal', 'Spain'].map((n) => `    <button type="button" role="option" tabindex="-1">${n}</button>`).join('\n')}\n    <p data-empty hidden>No country has that name</p>\n  </div>\n</div>`
    },
    classes: [['combobox', 'component', 'Holds the input and its list.']],
    examples: [
      { title: 'Rich options', text: 'data-value sets what goes in the field. Every word in the option can be searched.', html: `<div class="field">\n  <label for="combobox-person">Packed by</label>\n  <div class="combobox">\n    <input class="input" id="combobox-person" role="combobox" aria-expanded="false" aria-controls="combobox-people" autocomplete="off">\n    <div id="combobox-people" role="listbox" popover="manual" aria-label="People">\n      <button type="button" role="option" tabindex="-1" data-value="Mei Tanaka"><span class="avatar primary sm" aria-hidden="true">MT</span>Mei Tanaka <span class="text-muted">Owner</span></button>\n      <button type="button" role="option" tabindex="-1" data-value="Jonas Weber"><span class="avatar info sm" aria-hidden="true">JW</span>Jonas Weber <span class="text-muted">Manager</span></button>\n      <button type="button" role="option" tabindex="-1" data-value="Aisha Bello"><span class="avatar success sm" aria-hidden="true">AB</span>Aisha Bello <span class="text-muted">Packer</span></button>\n      <p data-empty hidden>Nobody has that name</p>\n    </div>\n  </div>\n</div>` },
    ],
    attributes: [['aria-controls', 'On the input: the id of the list.'], ['popover="manual"', 'On the list: keeps it above everything else.'], ['data-value', 'On an option: the text for the field, if it differs from what is shown.'], ['data-empty', 'Shown when nothing matches.']],
    access: ['Arrow keys move, Enter chooses, Escape closes the list.', 'People can still type something that is not on the list, so check the value on your server.', 'For fewer than about ten options, use a Select.'],
  },
  {
    id: 'tags', name: 'Tag input', base: 'tags', uses: ['color', 'size'], mods: [], stack: true,
    summary: 'Collects several words, one tag each.', note: js,
    sample: (c, label) => `<div class="${c}" data-name="tags">\n  <span data-tag="linen">linen<button type="button" aria-label="Remove linen">${remove.replace('<svg', '<svg class="size-4"')}</button><input type="hidden" name="tags" value="linen"></span>\n  <span data-tag="summer">summer<button type="button" aria-label="Remove summer">${remove.replace('<svg', '<svg class="size-4"')}</button><input type="hidden" name="tags" value="summer"></span>\n  <input placeholder="Add a tag" aria-label="Add a tag, ${label}">\n</div>`,
    classes: [['tags', 'component', 'Holds the tags and one input.']],
    examples: [{ title: 'With a label', html: `<div class="field">\n  <label for="tags-people">Send a copy to</label>\n  <div class="tags" data-name="copy">\n    <input id="tags-people" type="text" placeholder="name@example.com" aria-describedby="tags-hint">\n  </div>\n  <small id="tags-hint">Press Enter after each address</small>\n</div>` }],
    attributes: [['data-name', 'Adds a hidden input with this name for every tag, so a form sends them all.'], ['data-tag', 'On a tag you wrote yourself: its text, so it cannot be added twice.']],
    access: ['Enter or a comma adds a tag. Backspace in the empty input removes the last one.', 'In React, keep the tags in your own state and use only the class.'],
  },
  {
    id: 'dropzone', name: 'Dropzone', base: 'dropzone', uses: ['color'], mods: [], stack: true,
    summary: 'A drop area that lists the files people chose.', note: js + ' Without it you can still choose and drop files, but there is no list.',
    sample: (c, label) => `<div class="${c}">\n  <label>\n    <input type="file" multiple>\n    ${upload}\n    <strong>Drop photos here, or choose them</strong>\n    <small>${label === 'Dropzone' ? 'PNG or JPG, up to 5 MB each' : label}</small>\n  </label>\n</div>`,
    classes: [['dropzone', 'component', 'Holds a <label> with the file input, an icon and text.']],
    examples: [{ title: 'One file', html: `<div class="dropzone">\n  <label>\n    <input type="file" accept=".csv">\n    <strong>Import orders</strong>\n    <small>A CSV file from your old shop</small>\n  </label>\n</div>` }],
    attributes: [['multiple', 'Allows several files. Choosing again adds to the list.'], ['accept', 'File types to offer.']],
    access: ['It is one real file input, so a form sends the files as usual.', 'Each remove button names its file.', 'Check type and size on your server.'],
  },
  {
    id: 'empty', name: 'Empty state', base: 'empty', uses: ['color'], mods: ['outlined'], stack: true,
    summary: 'What to show when there is nothing yet.',
    sample: (c, label) => `<div class="${c}">\n  ${bag}\n  <h3 class="empty-title">${label === 'Empty state' ? 'No orders yet' : label}</h3>\n  <p>New orders appear here as soon as someone buys.</p>\n  <button class="btn primary">Share your store</button>\n</div>`,
    classes: [['empty', 'component', 'Holds an icon, a heading, text and a button. Each is optional.'], ['empty-title', 'part', 'The heading.'], ['outlined', 'modifier', 'A dashed outline.']],
    examples: [{ title: 'No results', html: `<div class="empty neutral">\n  ${svg('<circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/>')}\n  <h3 class="empty-title">Nothing matches "blue bag"</h3>\n  <p>Check the spelling, or search for a single word.</p>\n  <button class="btn">Clear search</button>\n</div>` }],
    attributes: [],
    access: ['Say what will appear here and how to start.', 'If it replaces search results, put it in an area with role="status".'],
  },
  {
    id: 'wizard', name: 'Form wizard', base: 'wizard', uses: [], mods: [], stack: true,
    summary: 'A long form, one step at a time.', note: js,
    sample: (c, label) => `<form class="${c}" aria-label="${label}">\n  <ol class="steps">\n    <li aria-current="step">Store</li>\n    <li>Address</li>\n    <li>Finish</li>\n  </ol>\n  <fieldset>\n    <legend>Name your store</legend>\n    <label class="field">Store name\n      <input class="input" name="store" required>\n    </label>\n    <div class="wizard-actions"><button class="btn primary" type="button" data-step="next">Next</button></div>\n  </fieldset>\n  <fieldset hidden>\n    <legend>Where do you ship from?</legend>\n    <label class="field">City\n      <input class="input" name="city" required>\n    </label>\n    <div class="wizard-actions"><button class="btn" type="button" data-step="back">Back</button><button class="btn primary" type="button" data-step="next">Next</button></div>\n  </fieldset>\n  <fieldset hidden>\n    <legend>Ready to open</legend>\n    <p class="text-muted">You can change all of this later.</p>\n    <div class="wizard-actions"><button class="btn" type="button" data-step="back">Back</button><button class="btn primary">Open store</button></div>\n  </fieldset>\n</form>`,
    classes: [['wizard', 'component', 'On a <form>: a Steps list, then one <fieldset> per step.'], ['wizard-actions', 'part', 'The row of buttons in a step.']],
    examples: [],
    attributes: [['data-step="next"', 'On a button: checks this step, then moves on.'], ['data-step="back"', 'On a button: goes back without checking.'], ['hidden', 'On every <fieldset> but the first.']],
    access: ['A step with a mistake does not move on, and the browser points to the field.', 'Focus moves to the new step.', 'All answers are in one form, so they are sent together.'],
  },
  {
    id: 'split', name: 'Split pane', base: 'split', uses: [], mods: ['vertical'], stack: true,
    summary: 'Two panes with a bar you can drag.', note: js,
    sample: (c, label) => `<div class="${c} h-64">\n  <div class="p-5"><p class="font-medium">Orders</p><p class="text-sm text-muted">Drag the bar to make room.</p></div>\n  <div role="separator" tabindex="0" aria-label="Resize, ${label}" aria-orientation="${c.includes('vertical') ? 'horizontal' : 'vertical'}" aria-valuenow="50" aria-valuemin="20" aria-valuemax="80"></div>\n  <div class="p-5"><p class="font-medium">ORD-4821</p><p class="text-sm text-muted">2 linen shirts for Mei Tanaka.</p></div>\n</div>`,
    classes: [['split', 'component', 'Holds a pane, the bar and another pane. Give it a height.'], ['vertical', 'modifier', 'One pane above the other.']],
    examples: [{ title: 'Start somewhere else', text: 'Set --at on the component and the same number in aria-valuenow.', html: `<div class="split h-48" style="--at:30%">\n  <div class="p-5">Files</div>\n  <div role="separator" tabindex="0" aria-label="Resize files" aria-orientation="vertical" aria-valuenow="30" aria-valuemin="20" aria-valuemax="60"></div>\n  <div class="p-5">Editor</div>\n</div>` }],
    attributes: [['role="separator"', 'The bar.'], ['aria-valuenow', 'Where the bar is, in percent.'], ['aria-valuemin, aria-valuemax', 'How far it can go. 15 and 85 if you leave them out.'], ['--at', 'The starting position, such as 30%.']],
    access: ['Arrow keys move the bar. Home and End jump to the limits.', 'On phones, consider showing one pane at a time.'],
  },
  {
    id: 'toolbar', name: 'Table toolbar', base: 'toolbar', uses: [], mods: [], stack: true,
    summary: 'Search, filter, sort and select for any table.', note: js,
    sample: (c, label) => {
      const id = key('orders', label)
      return `<div class="card gap-0 overflow-hidden p-0">\n  <div class="${c}" data-table="${id}">\n    <input class="input" type="search" placeholder="Search orders" aria-label="Search orders">\n    <select class="select" data-column="3" aria-label="Status">\n      <option value="">Any status</option>\n      <option>Paid</option>\n      <option>Waiting</option>\n    </select>\n    <div data-selected hidden>\n      <p><span data-count>0</span> selected</p>\n      <button class="btn sm primary">Fulfill</button>\n      <button class="btn sm ghost" data-clear>Clear</button>\n    </div>\n  </div>\n  <div class="overflow-x-auto">\n    <table class="table" id="${id}">\n      <thead>\n        <tr>\n          <th><input type="checkbox" class="checkbox" aria-label="Select all orders"></th>\n          <th aria-sort="none"><button class="sort">Customer</button></th>\n          <th>Status</th>\n          <th aria-sort="none"><button class="sort">Total</button></th>\n        </tr>\n      </thead>\n      <tbody>\n${[['ORD-4821', 'Mei Tanaka', 'Paid', 'success', '$128.00', 128], ['ORD-4820', 'Jonas Weber', 'Waiting', 'warning', '$64.50', 64.5], ['ORD-4819', 'Aisha Bello', 'Paid', 'success', '$212.00', 212], ['ORD-4818', 'Carlos Mendes', 'Paid', 'success', '$39.00', 39]].map(order).join('\n').replace(/^/gm, '    ')}\n        <tr data-empty hidden>\n          <td class="text-center text-muted" colspan="4">No orders match</td>\n        </tr>\n      </tbody>\n    </table>\n  </div>\n</div>`
    },
    classes: [['toolbar', 'component', 'The bar above the table.'], ['sort', 'part', 'On a button in a table heading.']],
    examples: [],
    attributes: [['data-table', 'The id of the table it controls.'], ['data-column', 'On a select: the number of the column it filters, counted from 1.'], ['data-selected', 'The part that covers the bar while rows are selected.'], ['data-count, data-clear', 'Inside it: the number of rows, and the button that clears them.'], ['aria-sort="none"', 'On a heading that can be sorted.'], ['data-sort', 'On a cell: the value to sort by, if the text will not do.'], ['data-empty', 'On a table row: shown when nothing matches.']],
    access: ['Sorting is announced through aria-sort.', 'A row that gets filtered out is also unselected, so nothing happens to rows you cannot see.', 'It works on the rows in the page. For thousands of rows, filter on your server.'],
  },
  {
    id: 'kanban', name: 'Kanban board', base: 'kanban', uses: [], mods: [], wide: true,
    summary: 'Columns of cards you move by dragging.', note: js,
    sample: (c) => `<div class="${c}">
  <section>
    <h3 class="kanban-title"><span class="status warning"></span>To pack <span data-count>3</span></h3>
    <ul data-empty="Nothing to pack">
      <li tabindex="0"><p class="font-medium">Mei Tanaka</p><p class="text-sm text-muted">2 linen shirts</p></li>
      <li tabindex="0"><p class="font-medium">Jonas Weber</p><p class="text-sm text-muted">1 canvas bag</p></li>
      <li tabindex="0"><p class="font-medium">Aisha Bello</p><p class="text-sm text-muted">3 stone mugs</p></li>
    </ul>
  </section>
  <section>
    <h3 class="kanban-title"><span class="status info"></span>Packing <span data-count>1</span></h3>
    <ul data-empty="Nobody is packing">
      <li tabindex="0"><p class="font-medium">Tomas Novak</p><p class="text-sm text-muted">1 wool cap</p></li>
    </ul>
  </section>
  <section>
    <h3 class="kanban-title"><span class="status success"></span>Sent <span data-count>0</span></h3>
    <ul data-empty="Drop a card here"></ul>
  </section>
</div>`,
    classes: [['kanban', 'component', 'Holds one <section> per column. Each has a title and a <ul>, and each <li> is a card.'], ['kanban-title', 'part', 'The heading of a column.']],
    examples: [
      { title: 'Rich cards', text: 'A card can hold anything: badges, people, links. You can drag it by any part.', html: `<div class="kanban">
  <section>
    <h3 class="kanban-title">Ideas <span data-count>2</span></h3>
    <ul data-empty="No ideas yet">
      <li tabindex="0">
        <span class="badge info sm">Website</span>
        <p class="mt-2 font-medium">New photos for the summer page</p>
        <div class="mt-3 flex items-center justify-between text-sm text-muted">Due June 4<span class="avatar xs primary" aria-hidden="true">MT</span></div>
      </li>
      <li tabindex="0">
        <span class="badge accent sm">Shop</span>
        <p class="mt-2 font-medium">Gift wrap at checkout</p>
        <div class="mt-3 flex items-center justify-between text-sm text-muted">No date<span class="avatar xs success" aria-hidden="true">AB</span></div>
      </li>
    </ul>
  </section>
  <section>
    <h3 class="kanban-title">Doing <span data-count>1</span></h3>
    <ul data-empty="Nothing started">
      <li tabindex="0">
        <span class="badge warning sm">Stock</span>
        <p class="mt-2 font-medium">Count the storage room</p>
        <progress class="progress primary xs mt-3" value="60" max="100" aria-label="Counted">60%</progress>
      </li>
    </ul>
  </section>
</div>` },
      { title: 'With buttons', text: 'data-move moves a card without dragging. Offer it where many people use a phone or a switch.', html: `<div class="kanban">
  <section>
    <h3 class="kanban-title">Waiting <span data-count>1</span></h3>
    <ul data-empty="Nobody is waiting">
      <li tabindex="0">
        <p class="font-medium">Return 1042</p>
        <div class="mt-3 flex gap-2"><button class="btn sm" data-move="back">Back</button><button class="btn sm" data-move="next">Next</button></div>
      </li>
    </ul>
  </section>
  <section>
    <h3 class="kanban-title">Checked <span data-count>0</span></h3>
    <ul data-empty="Nothing checked"></ul>
  </section>
  <section>
    <h3 class="kanban-title">Refunded <span data-count>0</span></h3>
    <ul data-empty="No refunds yet"></ul>
  </section>
</div>` },
    ],
    attributes: [['tabindex="0"', 'On each card, so the keyboard can reach it.'], ['data-count', 'In the title: the number of cards. It stays up to date.'], ['data-empty', 'On the <ul>: what to say when the column is empty.'], ['data-move', 'On a button in a card: next or back.'], ['kanban-move', 'The event a card sends after a move. Its detail has fromName, toName, index and undo(). Save the move here.']],
    access: ['Space picks a card up, arrow keys move it, Space puts it down and Escape puts it back. Each step is announced.', 'On touch screens, hold a card for a moment to pick it up. A quick swipe still scrolls.', 'In React, call event.preventDefault() on kanban-move and change your own state, so React stays in charge of the list.', 'People who ask for less motion get no gliding.'],
  },
]
