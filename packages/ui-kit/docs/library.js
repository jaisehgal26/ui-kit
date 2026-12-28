/* The third set of components. components.js explains the shape. */
const key = (prefix, label) => `${prefix}-${label.toLowerCase().replace(/[^a-z]+/g, '-')}`
const svg = (d) => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const icon = {
  plus: svg('<path d="M8 3v10M3 8h10"/>'),
  home: svg('<path d="M2.5 7 8 2.5 13.5 7v6.5h-11z"/>'),
  bag: svg('<path d="M3 5.5h10l.7 8H2.3zM5.5 5.5V4a2.5 2.5 0 0 1 5 0v1.5"/>'),
  person: svg('<circle cx="8" cy="5.5" r="2.5"/><path d="M3 13.5c.5-2.5 2.5-3.5 5-3.5s4.5 1 5 3.5"/>'),
  search: svg('<circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/>'),
  bell: svg('<path d="M4 11V7a4 4 0 0 1 8 0v4l1 1.5H3zM6.5 14h3"/>'),
  sun: svg('<circle cx="8" cy="8" r="2.75"/><path d="M8 1.5v1M8 13.5v1M1.5 8h1M13.5 8h1M3.5 3.5l.7.7M11.8 11.8l.7.7M12.5 3.5l-.7.7M4.2 11.8l-.7.7"/>'),
  moon: svg('<path d="M13 9.5A5.5 5.5 0 0 1 6.5 3 5.5 5.5 0 1 0 13 9.5z"/>'),
  camera: svg('<path d="M2 5h3l1-1.5h4L11 5h3v7.5H2z"/><circle cx="8" cy="8.5" r="2"/>'),
  file: svg('<path d="M4 1.5h5l3 3v10H4zM9 1.5v3h3"/>'),
}
const five = (name) => [1, 2, 3, 4, 5].map((n) => `  <input type="radio" name="${name}" value="${n}" aria-label="${n} star${n > 1 ? 's' : ''}"${n === 4 ? ' checked' : ''}>`).join('\n')
const js = 'This one needs ui-kit.js. The Docs tab explains how to import it.'
const photos = [['bag', 'Canvas bag'], ['shirt', 'Linen shirt'], ['cap', 'Wool cap'], ['mug', 'Stone mug']]

const dots = [['Navy', '#24406b'], ['Rust', '#b4532f'], ['Olive', '#6c7340'], ['Sand', '#d9c3a0'], ['Black', '#1d1c1f']]
const wheel = (label, name, words, on) => `  <div role="radiogroup" aria-label="${label}">\n${words.map((word, i) => `    <label><input type="radio" name="${name}" value="${word.toLowerCase()}"${i === on ? ' checked' : ''}>${word}</label>`).join('\n')}\n  </div>`
const ways = [['primary', 'Courier', 'At your door tomorrow before noon.'], ['secondary', 'Post', 'In your mailbox within three days.'], ['neutral', 'Pick up', 'Ready in our shop in one hour.']]

export const library = [
  /* Actions */
  {
    id: 'fab', name: 'Floating button', base: 'fab', uses: [], mods: [],
    summary: 'A round button that opens a few actions above it.',
    sample: (c, label) => `<div class="${c}">\n  <button class="btn primary icon lg" popovertarget="${key('fab', label)}" aria-label="Create">${icon.plus}</button>\n  <div id="${key('fab', label)}" popover="auto">\n    <button class="btn">${icon.bag}New order</button>\n    <button class="btn">${icon.person}New customer</button>\n  </div>\n</div>`,
    classes: [['fab', 'component', 'Holds the round button and the actions.']],
    examples: [
      { title: 'One action', text: 'With a single action, skip the panel and use a button.', html: `<button class="btn primary lg shadow-xl">${icon.plus}New order</button>` },
      { title: 'Pinned to the screen', text: 'Add fixed right-5 bottom-5 z-40. This preview keeps it inside the box instead.', html: `<div class="relative h-56 w-full rounded-box bg-hover">\n  <div class="fab absolute right-5 bottom-5">\n    <button class="btn primary icon lg" popovertarget="fab-pinned" aria-label="Create">${icon.plus}</button>\n    <div id="fab-pinned" popover="auto">\n      <button class="btn">Write a note</button>\n      <button class="btn">Upload a photo</button>\n    </div>\n  </div>\n</div>` },
    ],
    attributes: [['popovertarget', 'On the round button: the id of the panel.'], ['popover="auto"', 'On the panel: closes on Escape and outside clicks.']],
    access: ['Give the round button an aria-label.', 'Keep it to about four actions.', 'Leave space at the end of the page so it does not cover content.'],
  },
  {
    id: 'swap', name: 'Swap', base: 'swap', uses: ['size'], mods: ['spin'],
    summary: 'Switches between two icons or words.',
    sample: (c, label) => `<label class="${c}">\n  <input type="checkbox" aria-label="Dark mode, ${label}">\n  ${icon.sun}\n  ${icon.moon}\n</label>`,
    classes: [['swap', 'component', 'On a <label> with a checkbox, then the "off" face, then the "on" face.'], ['spin', 'modifier', 'Turns the faces as they change.']],
    examples: [
      { title: 'Words', html: `<label class="swap px-4 font-medium">\n  <input type="checkbox">\n  <span>Follow</span>\n  <span class="text-success-text">Following</span>\n</label>` },
      { title: 'Emoji', html: `<label class="swap xl text-4xl">\n  <input type="checkbox" aria-label="Like">\n  <span>🤍</span>\n  <span>❤️</span>\n</label>` },
    ],
    attributes: [['checked', 'Starts on the second face.'], ['aria-label', 'On the checkbox: what it turns on.']],
    access: ['It is a real checkbox, so Space switches it.', 'The label should say what it does, not which icon is showing.'],
  },
  {
    id: 'join', name: 'Join', base: 'join', uses: [], mods: ['vertical'],
    summary: 'Glues buttons and fields into one control.',
    sample: (c, label) => `<div class="${c}" role="group" aria-label="${label}">\n  <button class="btn">Day</button>\n  <button class="btn">Week</button>\n  <button class="btn">Month</button>\n</div>`,
    classes: [['join', 'component', 'Wraps two or more controls.'], ['vertical', 'modifier', 'Stacks them.']],
    examples: [
      { title: 'Field and button', html: `<form class="join">\n  <input class="input w-56" type="email" placeholder="name@example.com" aria-label="Email">\n  <button class="btn primary">Subscribe</button>\n</form>` },
      { title: 'Split button', html: `<div class="join">\n  <button class="btn primary">Save</button>\n  <button class="btn primary icon" popovertarget="join-more" aria-label="More ways to save">${svg('<path d="m4 6 4 4 4-4"/>')}</button>\n</div>\n<ul class="dropdown menu" id="join-more" popover="auto">\n  <li><button>Save as draft</button></li>\n  <li><button>Save and close</button></li>\n</ul>` },
    ],
    attributes: [['role="group"', 'On related buttons, with an aria-label.']],
    access: ['To pick one option out of several, use Tabs with radio inputs instead.'],
  },
  {
    id: 'daynight', name: 'Day and night', base: 'daynight', uses: ['size'], mods: [],
    summary: 'Switches between light and dark. The sun turns into the moon.', note: js + ' It changes the page but does not remember the choice, so save it in your app.',
    sample: (c, label) => `<fieldset class="${c}">\n  <legend class="sr-only">${label}</legend>\n  <label><input type="radio" name="${key('daynight', label)}" value="light" checked>Light</label>\n  <label><input type="radio" name="${key('daynight', label)}" value="dark">Dark</label>\n</fieldset>`,
    classes: [['daynight', 'component', 'On a <fieldset> of two radios, light and dark. Pressing anywhere switches.']],
    examples: [
      { title: 'One section only', text: 'Put the id of the section in data-for, and the rest of the page stays the same.', stack: true, html: `<fieldset class="daynight" data-for="daynight-area">\n  <legend class="sr-only">Card brightness</legend>\n  <label><input type="radio" name="daynight-card" value="light">Light</label>\n  <label><input type="radio" name="daynight-card" value="dark" checked>Dark</label>\n</fieldset>\n<div class="card w-full max-w-sm" id="daynight-area" data-mode="dark">\n  <h3 class="card-title">Closing at six</h3>\n  <p class="text-muted">Two orders left to pack.</p>\n</div>` },
      { title: 'Spread over the page', text: 'With data-reveal, the new colors grow out from the switch in a circle. It works on the theme picker too.', html: `<fieldset class="daynight lg" data-reveal>\n  <legend class="sr-only">Page brightness</legend>\n  <label><input type="radio" name="daynight-page" value="light">Light</label>\n  <label><input type="radio" name="daynight-page" value="dark">Dark</label>\n</fieldset>` },
    ],
    attributes: [['value', 'light or dark.'], ['data-for', 'The id of the part to change. Leave it out for the whole page.'], ['data-reveal', 'Spreads the new colors out from the switch.']],
    access: ['Tab reaches it and the arrow keys switch.', 'Screen readers hear Light and Dark as two options.', 'For people who ask for less motion, the change is instant.'],
  },
  {
    id: 'swatches', name: 'Theme picker', base: 'swatches', uses: [], mods: [],
    summary: 'Lets visitors choose a theme.', note: js + ' It changes the page but does not remember the choice, so save it in your app.',
    sample: (c, label) => `<fieldset class="${c}">\n  <legend class="sr-only">${label}</legend>\n${['wine', 'royal', 'emerald', 'amethyst', 'peacock', 'onyx'].map((t) => `  <label data-theme="${t}"><input type="radio" name="${key('swatches', label)}" value="${t}">${t[0].toUpperCase() + t.slice(1)}</label>`).join('\n')}\n</fieldset>`,
    classes: [['swatches', 'component', 'On a <fieldset> of radios. Each label shows a gem in its own theme colors.']],
    examples: [
      { title: 'One section only', text: 'Put the id of the section in data-for, and the rest of the page stays the same.', stack: true, html: `<fieldset class="swatches" data-for="swatches-area">\n  <legend class="sr-only">Card theme</legend>\n  <label data-theme="royal"><input type="radio" name="swatches-card" value="royal" checked>Royal</label>\n  <label data-theme="emerald"><input type="radio" name="swatches-card" value="emerald">Emerald</label>\n  <label data-theme="onyx"><input type="radio" name="swatches-card" value="onyx">Onyx</label>\n</fieldset>\n<div class="card primary" id="swatches-area" data-theme="royal">\n  <h3 class="card-title">Summer sale</h3>\n  <p>20% off every bag this week.</p>\n</div>` },
    ],
    attributes: [['value', 'A theme name, or light or dark to change the brightness.'], ['data-theme', 'On each label: the theme whose colors it shows.'], ['data-for', 'The id of the part to change. Leave it out for the whole page.']],
    access: ['Arrow keys move between themes.', 'Theme names are written out, so nobody has to go by color.'],
  },

  /* Forms */
  {
    id: 'shades', name: 'Color dots', base: 'shades', uses: ['size'], mods: ['square'],
    summary: 'Color dots to choose from, such as the colors of a product.',
    sample: (c, label) => `<fieldset class="${c}">\n  <legend class="sr-only">${label}</legend>\n${dots.map(([name, hex], i) => `  <label title="${name}" style="--shade:${hex}"><input type="radio" name="${key('shades', label)}" value="${name.toLowerCase()}" aria-label="${name}"${i ? '' : ' checked'}></label>`).join('\n')}\n</fieldset>`,
    classes: [['shades', 'component', 'On a <fieldset>, with one <label> for each color. Set the color with --shade on the label.'], ['square', 'modifier', 'Rounded squares instead of circles.']],
    examples: [
      { title: 'Several colors', text: 'Use checkboxes to filter a list by more than one color.', html: `<fieldset class="shades lg">\n  <legend class="mb-2 font-medium">Show these colors</legend>\n${dots.map(([name, hex], i) => `  <label title="${name}" style="--shade:${hex}"><input type="checkbox" name="shades-filter" value="${name.toLowerCase()}" aria-label="${name}"${i < 2 ? ' checked' : ''}></label>`).join('\n')}\n</fieldset>` },
      { title: 'Sold out', text: 'Disable the ones people cannot have.', html: `<fieldset class="shades">\n  <legend class="sr-only">Color of the bag</legend>\n  <label title="Navy" style="--shade:#24406b"><input type="radio" name="shades-bag" value="navy" aria-label="Navy" checked></label>\n  <label title="Rust, sold out" style="--shade:#b4532f"><input type="radio" name="shades-bag" value="rust" aria-label="Rust, sold out" disabled></label>\n</fieldset>` },
    ],
    attributes: [['--shade', 'On each label: any CSS color.'], ['aria-label', 'On each input: the name of the color.'], ['title', 'On each label: shows the name on hover.']],
    access: ['Name every color, because a dot alone says nothing to a screen reader or to someone who sees colors differently.', 'Arrow keys move between radios. Space switches a checkbox.', 'Use lg or xl where people tap with a finger.'],
  },
  {
    id: 'wheels', name: 'Wheel picker', base: 'wheels', uses: ['color', 'size'], mods: [], stack: true, grid: true,
    summary: 'Wheels you roll to choose, like the clock on a phone. They go round without an end.', note: js + ' Without it, each wheel is a list you can scroll and click.',
    colorNote: 'The color word sets the edge of the band.',
    sample: (c, label) => `<div class="${c}">\n${wheel('Hour', key('wheels-hour', label), ['8', '9', '10', '11', '12'], 2)}\n${wheel('Minutes', key('wheels-minutes', label), ['00', '15', '30', '45'], 1)}\n</div>`,
    classes: [['wheels', 'component', 'Holds one or more wheels side by side. Each wheel is a <div role="radiogroup"> with labels in it.']],
    examples: [
      { title: 'A date', text: 'Scroll, drag, or flick a wheel and let it run.', stack: true, html: `<div class="wheels lg max-w-sm">\n${wheel('Day', 'wheels-day', Array.from({ length: 31 }, (_, i) => String(i + 1)), 13)}\n${wheel('Month', 'wheels-month', ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], 1)}\n${wheel('Year', 'wheels-year', ['2027', '2028', '2029', '2030', '2031', '2032'], 0)}\n</div>` },
      { title: 'One wheel', html: `<div class="wheels lg max-w-48">\n${wheel('Size', 'wheels-size', ['Small', 'Medium', 'Large', 'Extra large'], 1)}\n</div>` },
      { title: 'Spin button', text: 'A button with data-spin and the id of the wheels turns them all to something new.', stack: true, html: `<div class="wheels primary" id="wheels-lunch">\n${wheel('Main', 'wheels-main', ['Soup', 'Curry', 'Pasta', 'Salad', 'Tacos'], 1)}\n${wheel('Side', 'wheels-side', ['Bread', 'Rice', 'Fries', 'Fruit'], 2)}\n</div>\n<button type="button" class="btn primary justify-self-center" data-spin="wheels-lunch">Pick my lunch</button>` },
    ],
    attributes: [['role="radiogroup"', 'On each wheel, with an aria-label that says what it chooses.'], ['data-spin', 'On a button: the id of the wheels to spin.'], ['change', 'The event each radio sends as its word reaches the band. Read the value from there or from the form.'], ['spin(element, values)', 'Import it from ui-kit.js to turn the wheels from your own code. Leave out the values for random ones.']],
    access: ['They are real radios. Tab reaches each wheel and the arrow keys roll it.', 'For more than about 30 options, use a Select or a Combobox.', 'For people who ask for less motion, the wheels jump instead of rolling.'],
  },
  {
    id: 'textarea', name: 'Textarea', base: 'textarea', uses: ['size'], mods: [], stack: true,
    summary: 'A field for longer text that grows as you type.',
    sample: (c, label) => `<textarea class="${c}" placeholder="${label}" aria-label="${label}"></textarea>`,
    classes: [['textarea', 'component', 'The field. Use it on a <textarea>.']],
    examples: [
      { title: 'With a label', html: `<label class="field">Note to the packer\n  <textarea class="textarea" maxlength="200" aria-describedby="textarea-hint"></textarea>\n  <small id="textarea-hint">Up to 200 characters</small>\n</label>` },
      { title: 'Error', html: `<label class="field">Reason for the refund\n  <textarea class="textarea" aria-invalid="true" aria-describedby="textarea-error"></textarea>\n  <small id="textarea-error">Write a reason, so the customer knows why</small>\n</label>` },
      { title: 'Disabled', html: `<textarea class="textarea" placeholder="Locked" aria-label="Locked note" disabled></textarea>` },
    ],
    attributes: [['maxlength', 'The most characters allowed.'], ['aria-invalid="true"', 'Shows the error look.'], ['disabled', 'Fades the field and blocks it.']],
    access: ['Always pair it with a visible label.', 'In browsers that cannot grow it, people can drag the corner.'],
  },
  {
    id: 'range', name: 'Range', base: 'range', uses: ['color', 'size'], mods: [], stack: true,
    summary: 'Picks a value by dragging.',
    sample: (c, label) => `<input type="range" class="${c}" min="0" max="100" value="60" aria-label="${label}">`,
    classes: [['range', 'component', 'The slider. Use it on <input type="range">.']],
    examples: [
      { title: 'With a label', html: `<label class="field">Largest order to pack by hand\n  <input type="range" class="range" min="1" max="20" value="8">\n  <small class="flex justify-between"><span>1 item</span><span>20 items</span></small>\n</label>` },
      { title: 'Steps', text: 'step sets how far each move goes.', html: `<input type="range" class="range accent" min="0" max="4" step="1" value="2" aria-label="Quality">` },
      { title: 'Disabled', html: `<input type="range" class="range" value="30" aria-label="Volume" disabled>` },
    ],
    attributes: [['min and max', 'The ends of the range.'], ['step', 'How far one move goes.'], ['disabled', 'Fades the slider and blocks it.']],
    access: ['Arrow keys, Page Up and Page Down move it.', 'If the exact number matters, show it next to the slider or use a number field.'],
  },
  {
    id: 'rating', name: 'Rating', base: 'rating', uses: ['color', 'size'], mods: ['heart'],
    summary: 'Collects or shows a score out of five.',
    sample: (c, label) => `<fieldset class="${c}">\n  <legend class="sr-only">Rating, ${label}</legend>\n${five(key('rating', label))}\n</fieldset>`,
    classes: [['rating', 'component', 'On a <fieldset> of radios to collect a score, or on a <span> to show one.'], ['heart', 'modifier', 'Hearts instead of stars.']],
    examples: [
      { title: 'Show a score', text: 'Any number works, including parts of a star.', html: `<span class="rating" role="img" aria-label="4.6 out of 5 stars" style="--value:4.6"></span>\n<span class="text-sm text-muted">4.6 from 218 reviews</span>` },
    ],
    attributes: [['--value', 'On the <span>: the score to show.'], ['aria-label', 'On each radio: "1 star", "2 stars" and so on.']],
    access: ['Arrow keys change the score.', 'The score is announced in words, so it does not depend on color.'],
  },
  {
    id: 'otp', name: 'One-time code', base: 'otp', uses: ['size'], mods: [],
    summary: 'Enters the code from a text message or app.',
    sample: (c, label) => `<label class="${c}">\n  <span></span><span></span><span></span><span></span><span></span><span></span>\n  <input inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" aria-label="${label}, 6 digits" required>\n</label>`,
    classes: [['otp', 'component', 'On a <label>: one empty <span> per digit, then one <input>.']],
    examples: [
      { title: 'Four digits', html: `<label class="otp">\n  <span></span><span></span><span></span><span></span>\n  <input inputmode="numeric" autocomplete="one-time-code" maxlength="4" aria-label="PIN, 4 digits">\n</label>` },
      { title: 'Error', html: `<div class="grid gap-2">\n  <label class="otp">\n    <span></span><span></span><span></span><span></span>\n    <input inputmode="numeric" maxlength="4" aria-label="Code" aria-invalid="true" aria-describedby="otp-error">\n  </label>\n  <p class="text-sm text-danger-text" id="otp-error">That code has expired. Send a new one.</p>\n</div>` },
    ],
    attributes: [['maxlength', 'The number of digits. Match it to the number of boxes.'], ['inputmode="numeric"', 'Opens the number keys on phones.'], ['autocomplete="one-time-code"', 'Lets phones fill in the code from a message.']],
    access: ['It is one input, so pasting works and screen readers announce a single field.', 'Do not send the form the moment the last digit is typed. Let people check it.'],
  },
  {
    id: 'floating', name: 'Floating label', base: 'floating', uses: [], mods: [], stack: true,
    summary: 'A label that sits in the field and moves up as you type.',
    sample: (c, label) => `<label class="${c}">\n  <input class="input" placeholder=" ">\n  <span>${label}</span>\n</label>`,
    classes: [['floating', 'component', 'On a <label>: the control first, then the text in a <span>.']],
    examples: [
      { title: 'With an example', text: 'The placeholder shows only once the field is in use.', html: `<label class="floating">\n  <input class="input" type="email" placeholder="name@example.com">\n  <span>Email</span>\n</label>` },
      { title: 'Select and textarea', html: `<label class="floating">\n  <select class="select">\n    <option>Portugal</option>\n    <option>Japan</option>\n  </select>\n  <span>Country</span>\n</label>\n<label class="floating">\n  <textarea class="textarea" placeholder=" "></textarea>\n  <span>Delivery note</span>\n</label>` },
    ],
    attributes: [['placeholder', 'Required on inputs and textareas. Use a single space if you have no example.']],
    access: ['The text is a real label, so it is always announced.', 'A label above the field is easier to scan in long forms.'],
  },
  {
    id: 'fieldset', name: 'Fieldset', base: 'fieldset', uses: [], mods: ['plain'], stack: true,
    summary: 'Groups related fields under one title.',
    sample: (c, label) => `<fieldset class="${c}">\n  <legend>${label}</legend>\n  <label class="field">Street\n    <input class="input" autocomplete="street-address">\n  </label>\n  <label class="field">City\n    <input class="input" autocomplete="address-level2">\n  </label>\n</fieldset>`,
    classes: [['fieldset', 'component', 'On a <fieldset> that starts with a <legend>.'], ['plain', 'modifier', 'No box around it.']],
    examples: [
      { title: 'With a description', html: `<fieldset class="fieldset">\n  <legend>Alerts</legend>\n  <p>Choose what we email you about.</p>\n  <label class="flex items-center gap-3 text-sm"><input type="checkbox" class="toggle" checked>New orders</label>\n  <label class="flex items-center gap-3 text-sm"><input type="checkbox" class="toggle">Low stock</label>\n</fieldset>` },
      { title: 'Disabled', text: 'disabled on the group blocks every field in it.', html: `<fieldset class="fieldset" disabled>\n  <legend>Billing</legend>\n  <label class="field">Card name\n    <input class="input">\n  </label>\n</fieldset>` },
    ],
    attributes: [['disabled', 'Turns off every field inside.']],
    access: ['Screen readers say the legend before the first field.'],
  },
  {
    id: 'validate', name: 'Validation', base: 'validate', uses: [], mods: [], stack: true,
    summary: 'Shows an error only after someone makes one.',
    sample: (c, label) => `<label class="${c}">${label === 'Validation' ? 'Email' : label}\n  <input class="input" type="email" placeholder="name@example.com" required>\n  <small>Enter an email address, like name@example.com</small>\n</label>`,
    classes: [['validate', 'component', 'On a <label>: the text, the control, then the error in <small>.']],
    examples: [
      { title: 'Password rules', html: `<label class="validate">New password\n  <input class="input" type="password" minlength="10" autocomplete="new-password" required>\n  <small>Use at least 10 characters</small>\n</label>` },
      { title: 'Whole form', text: 'Press the button to see every message at once.', html: `<form class="grid gap-4">\n  <label class="validate">Store name\n    <input class="input" required>\n    <small>Enter a name for your store</small>\n  </label>\n  <label class="validate">Orders per day\n    <input class="input" type="number" min="1" max="500" required>\n    <small>Enter a number from 1 to 500</small>\n  </label>\n  <button class="btn primary justify-self-start">Create store</button>\n</form>` },
    ],
    attributes: [['required', 'The field cannot be empty.'], ['type', 'email, url and number check the format.'], ['pattern', 'A rule the text must match.'], ['minlength, min, max', 'Limits for length and numbers.']],
    access: ['Say how to fix the problem, not only that there is one.', 'Check everything again on your server.'],
  },
  {
    id: 'chips', name: 'Chips', base: 'chips', uses: ['color', 'size'], mods: [],
    summary: 'Filters a list by one or more choices.',
    sample: (c, label) => `<form class="${c}">\n${['All', 'Unfulfilled', 'Fulfilled'].map((t, i) => `  <label><input type="radio" name="${key('chips', label)}"${i === 1 ? ' checked' : ''}>${t}</label>`).join('\n')}\n</form>`,
    classes: [['chips', 'component', 'Holds a label and input for each choice. A reset button appears once something is chosen.']],
    examples: [
      { title: 'Several at once', text: 'Checkboxes let people pick more than one. The reset button appears by itself.', html: `<form class="chips">\n  <label><input type="checkbox" name="material" value="cotton" checked>Cotton</label>\n  <label><input type="checkbox" name="material" value="linen">Linen</label>\n  <label><input type="checkbox" name="material" value="wool">Wool</label>\n  <button type="reset">Clear</button>\n</form>` },
    ],
    attributes: [['name', 'The same for every radio in the group.'], ['type="reset"', 'On a button inside a <form>: clears the choices.']],
    access: ['These are real radios and checkboxes, so the keyboard works.', 'Put the group in a <fieldset> with a <legend> if its purpose is not clear.'],
  },
  {
    id: 'calendar', name: 'Calendar', base: 'calendar', uses: ['color', 'size'], mods: [],
    summary: 'Picks a date, on the page or from a field.', note: js,
    sample: (c) => `<div class="${c}" data-calendar data-value="2027-03-18"></div>`,
    classes: [['calendar', 'component', 'An empty <div> with data-calendar. The month is drawn for you.']],
    examples: [
      { title: 'Date field', text: 'data-for writes the date into an input and closes the panel.', html: `<label class="field w-64">Ship on\n  <span class="join">\n    <input class="input" id="calendar-ship" placeholder="Choose a date" autocomplete="off">\n    <button class="btn icon" type="button" popovertarget="calendar-panel" aria-label="Open calendar">${svg('<path d="M2.5 4h11v9.5h-11zM2.5 7h11M5.5 2.5V5M10.5 2.5V5"/>')}</button>\n  </span>\n</label>\n<div class="dropdown rounded-card" id="calendar-panel" popover="auto">\n  <div class="calendar" data-calendar data-for="calendar-ship"></div>\n</div>` },
      { title: 'Limited dates', text: 'Days outside data-min and data-max cannot be chosen.', html: `<div class="calendar" data-calendar data-value="2027-03-18" data-min="2027-03-08" data-max="2027-03-26"></div>` },
    ],
    attributes: [['data-value', 'The chosen date, as 2027-03-18.'], ['data-min, data-max', 'The first and last day allowed.'], ['data-name', 'Adds a hidden input with this name, so a form sends the date.'], ['data-for', 'The id of an input to fill in.'], ['pick event', 'Fires on each choice. event.detail.value holds the date.']],
    access: ['Arrow keys move by day and week, Page Up and Page Down by month, Home and End within the week.', 'Month names, weekday names and the first day of the week follow the page language.', 'For dates far away, such as a birthday, a plain date input is quicker.'],
  },

  /* Content */
  {
    id: 'panels', name: 'Panels', base: 'panels', uses: [], mods: [], wide: true,
    summary: 'Tall panels to choose from. The chosen one opens.',
    sample: (c, label) => `<fieldset class="${c}">\n  <legend class="sr-only">${label}</legend>\n${ways.map(([word, name, text], i) => `  <label class="${word}">\n    <input type="radio" name="${key('panels', label)}" value="${name.toLowerCase()}"${i ? '' : ' checked'}>\n    <strong>${name}</strong>\n    <span>${text}</span>\n  </label>`).join('\n')}\n</fieldset>`,
    classes: [['panels', 'component', 'On a <fieldset>. Each <label> is a panel with a radio, a <strong> name, and a <span> that shows when it is chosen. Add a color word to a label to change its color.']],
    examples: [
      { title: 'Theme picker', text: 'Give each label a data-theme, and it gets the colors and the gem of that theme. data-theme-picker makes the choice change the page, or only the part named in data-for. That needs ui-kit.js.', html: `<fieldset class="panels" data-theme-picker data-for="panels-area">\n  <legend class="sr-only">Card theme</legend>\n${[['wine', 'Wine', 'Burgundy with rose gold'], ['royal', 'Royal', 'Sapphire blue with gold'], ['emerald', 'Emerald', 'Deep green with champagne'], ['onyx', 'Onyx', 'Black with antique gold']].map(([id, name, text], i) => `  <label data-theme="${id}">\n    <input type="radio" name="panels-theme" value="${id}"${i === 1 ? ' checked' : ''}>\n    <strong>${name}</strong>\n    <span>${text}</span>\n  </label>`).join('\n')}\n</fieldset>\n<div class="card primary mt-4" id="panels-area" data-theme="royal">\n  <h3 class="card-title">Summer sale</h3>\n  <p>20% off every bag this week.</p>\n</div>` },
    ],
    attributes: [['data-theme', 'On a label: the theme it shows.'], ['data-theme-picker', 'On the fieldset: choosing a panel changes the theme.'], ['data-for', 'The id of the part to change. Leave it out for the whole page.'], ['data-reveal', 'Spreads the new colors out from the panel you press.']],
    access: ['They are real radios, so the arrow keys move between panels.', 'Only the chosen panel shows its details, so put nothing essential there.', 'Do not put buttons or links in a panel, because the whole panel is one choice.', 'On phones and tablets the panels stack as rows.'],
  },
  {
    id: 'showcase', name: 'Showcase', base: 'showcase', uses: ['color'], mods: ['plain'],
    summary: 'A gallery tile: a lit stage with the thing on it, and its name below.',
    sample: (c, label) => `<article class="${c} w-56">\n  <div><span class="text-3xl" aria-hidden="true">☕</span></div>\n  <h3><a href="#">${label}</a></h3>\n  <p>Made by hand in Bristol</p>\n</article>`,
    classes: [['showcase', 'component', 'Holds a <div> for the stage, a heading with a link, and a <p>. The link covers the whole tile. The color word sets the light.'], ['plain', 'modifier', 'A stage without the light.']],
    examples: [
      { title: 'A gallery', text: 'Put them in a grid. Set the height of every stage with a class on the <div>.', layout: 'grid', html: [['Button', '<span class="btn primary">Save changes</span>', 'Starts an action'], ['Rating', '<span class="badge accent lg">4.8 stars</span>', 'Shows a score'], ['Avatar', '<span class="avatar primary xl" aria-hidden="true">MT</span>', 'Shows a person']].map(([name, html, text]) => `<article class="showcase">\n  <div class="h-44" inert>${html}</div>\n  <h3><a href="#">${name}</a></h3>\n  <p>${text}</p>\n</article>`).join('\n') },
    ],
    attributes: [['inert', 'On the stage: use it when the thing on it could be clicked, so only the link works.']],
    access: ['Use the name as the link text, and let the stage be a picture of it.', 'Give a photo on the stage its own alt text, or an empty one if the name says enough.'],
  },
  {
    id: 'list', name: 'List', base: 'list', uses: [], mods: ['plain'], stack: true,
    summary: 'Rows of people, products or files.',
    sample: (c) => `<ul class="${c}">\n  <li>\n    <span class="avatar primary" aria-hidden="true">MT</span>\n    <div class="flex-1"><p class="font-medium">Mei Tanaka</p><p class="text-muted">2 linen shirts</p></div>\n    <span class="badge success dot">Paid</span>\n  </li>\n  <li>\n    <span class="avatar info" aria-hidden="true">JW</span>\n    <div class="flex-1"><p class="font-medium">Jonas Weber</p><p class="text-muted">1 canvas bag</p></div>\n    <span class="badge warning dot">Waiting</span>\n  </li>\n</ul>`,
    classes: [['list', 'component', 'On a <ul> or <ol>. Each <li> is a row.'], ['plain', 'modifier', 'No box, for use inside a card.']],
    examples: [
      { title: 'With actions', html: `<ul class="list">\n  <li>\n    <span class="text-muted">${icon.file.replace('<svg', '<svg class="size-5"')}</span>\n    <p class="flex-1 font-medium">invoice-4821.pdf</p>\n    <button class="btn sm">Download</button>\n  </li>\n  <li>\n    <span class="text-muted">${icon.file.replace('<svg', '<svg class="size-5"')}</span>\n    <p class="flex-1 font-medium">invoice-4820.pdf</p>\n    <button class="btn sm">Download</button>\n  </li>\n</ul>` },
    ],
    attributes: [],
    access: ['Give the part that should fill the row the Tailwind class flex-1.', 'For data with several columns to compare, use a Table.'],
  },
  {
    id: 'stat', name: 'Stat', base: 'stat', uses: ['color'], mods: [],
    summary: 'One important number, or a row of them.',
    sample: (c, label) => `<dl class="${c}">\n  <dt>${label === 'Stat' ? 'Sales' : label}</dt>\n  <dd>$90,857</dd>\n  <dd>12% more than last month</dd>\n</dl>`,
    classes: [['stat', 'component', 'On a <dl>: the name in <dt>, the number in the first <dd>, a note in the next.'], ['stats', 'part', 'Wraps several into one panel.']],
    examples: [
      { title: 'Several together', stack: true, html: `<div class="stats">\n  <dl class="stat"><dt>Orders</dt><dd>1,489</dd><dd>Last 30 days</dd></dl>\n  <dl class="stat success"><dt>Fulfilled</dt><dd>96%</dd><dd>4% more than May</dd></dl>\n  <dl class="stat"><dt>Average order</dt><dd>$61.02</dd><dd>Same as May</dd></dl>\n</div>` },
    ],
    attributes: [],
    access: ['Say what a change is compared with.', 'Do not let color alone mean good or bad. Write it.'],
  },
  {
    id: 'chat', name: 'Chat', base: 'chat', uses: ['color'], mods: ['mine'], stack: true,
    summary: 'Messages between two people.',
    sample: (c, label) => `<div class="${c}">\n  <span class="avatar" role="img" aria-label="Mei Tanaka">MT</span>\n  <p>Has my order shipped yet?</p>\n  <small>${label}, 9:12 am</small>\n</div>`,
    classes: [['chat', 'component', 'One message: an avatar if you like, the text in <p>, details in <small>.'], ['mine', 'modifier', 'Your own side, on the right.']],
    examples: [
      { title: 'Conversation', html: `<div class="chat">\n  <span class="avatar" role="img" aria-label="Mei Tanaka">MT</span>\n  <p>Hi, can I still change the size?</p>\n  <small>9:12 am</small>\n</div>\n<div class="chat mine">\n  <p>Yes, it has not left yet. Which one would you like?</p>\n  <small>9:13 am, seen</small>\n</div>\n<div class="chat">\n  <span class="avatar" role="img" aria-label="Mei Tanaka">MT</span>\n  <p><span class="loading dots sm" role="status" aria-label="Mei is typing"></span></p>\n</div>` },
    ],
    attributes: [],
    access: ['Put the messages in an area with role="log", so new ones are announced.', 'Name each side in text or with the avatar label.'],
  },
  {
    id: 'timeline', name: 'Timeline', base: 'timeline', uses: ['color'], mods: ['horizontal'], stack: true,
    summary: 'Events in the order they happened.',
    sample: (c) => `<ol class="${c}">\n  <li><time>9:12 am</time><div class="font-medium">Order placed</div></li>\n  <li><time>10:40 am</time><div class="font-medium">Packed by Jonas</div></li>\n  <li><time>1:05 pm</time><div class="font-medium">Handed to the courier</div></li>\n</ol>`,
    classes: [['timeline', 'component', 'On an <ol>. Each <li> holds a <time> and the event.'], ['horizontal', 'modifier', 'Runs left to right and scrolls on small screens.']],
    examples: [
      { title: 'With details', html: `<ol class="timeline">\n  <li>\n    <time datetime="2027-03-18">March 18</time>\n    <div><p class="font-medium">Second shop opened</p><p class="text-muted">Porto, with three people.</p></div>\n  </li>\n  <li>\n    <time datetime="2026-09-02">September 2</time>\n    <div><p class="font-medium">First wholesale order</p><p class="text-muted">120 canvas bags for a museum shop.</p></div>\n  </li>\n</ol>` },
    ],
    attributes: [['datetime', 'On <time>: the exact date, for machines.']],
    access: ['For a task with stages still to come, use Steps.'],
  },
  {
    id: 'countdown', name: 'Countdown', base: 'countdown', uses: ['color', 'size'], mods: ['plain'],
    summary: 'Counts down to a moment.', note: js + ' Without it, the numbers stay as you wrote them.',
    sample: (c) => `<div class="${c}" role="timer" data-seconds="187200">\n  <div><span data-unit="days">02</span>days</div>\n  <div><span data-unit="hours">04</span>hours</div>\n  <div><span data-unit="minutes">00</span>minutes</div>\n  <div><span data-unit="seconds">00</span>seconds</div>\n</div>`,
    classes: [['countdown', 'component', 'Holds one <div> per unit.'], ['plain', 'modifier', 'No boxes.']],
    examples: [
      { title: 'To a date', text: 'data-until takes a date and time. Add a time zone, or each visitor counts to their own.', html: `<div class="countdown" role="timer" data-until="2030-01-01T00:00:00Z">\n  <div><span data-unit="days">00</span>days</div>\n  <div><span data-unit="hours">00</span>hours</div>\n  <div><span data-unit="minutes">00</span>minutes</div>\n</div>` },
    ],
    attributes: [['data-until', 'The moment to count to, such as 2030-01-01T00:00:00Z.'], ['data-seconds', 'Counts this many seconds from when the page opened.'], ['data-unit', 'On the number: days, hours, minutes or seconds. Use the ones you need.'], ['finish event', 'Fires when it reaches zero.']],
    access: ['role="timer" keeps screen readers from reading every second.', 'Only count down to something real.'],
  },
  {
    id: 'kbd', name: 'Keyboard key', base: 'kbd', uses: ['size'], mods: [],
    summary: 'Shows which key to press.',
    sample: (c, label) => `<kbd class="${c}">${label === 'Keyboard key' ? 'K' : label}</kbd>`,
    classes: [['kbd', 'component', 'One key. Use it on a <kbd>.']],
    examples: [
      { title: 'Shortcut', html: `<span class="flex items-center gap-1.5 text-sm"><kbd class="kbd">Ctrl</kbd> + <kbd class="kbd">K</kbd> opens search</span>` },
      { title: 'In a menu', html: `<ul class="menu w-56">\n  <li><button>Copy <kbd class="kbd sm">Ctrl C</kbd></button></li>\n  <li><button>Paste <kbd class="kbd sm">Ctrl V</kbd></button></li>\n</ul>` },
    ],
    attributes: [],
    access: ['Write key names in full where there is room. Symbols are not read out well.'],
  },
  {
    id: 'carousel', name: 'Carousel', base: 'carousel', uses: ['color'], mods: ['full', 'center'], stack: true, colorNote: 'Colors the dot for the current picture, in browsers that draw dots.',
    summary: 'A row of pictures or cards to swipe through.',
    sample: (c, label) => `<ul class="${c}" tabindex="0" aria-label="Products, ${label}">\n${photos.map(([file, name]) => `  <li aria-label="${name}"><img class="h-44 rounded-card" src="/photos/${file}.svg" alt="${name}"></li>`).join('\n')}\n</ul>`,
    classes: [['carousel', 'component', 'On a <ul>. Each <li> is a slide.'], ['full', 'modifier', 'One slide at a time, at full width.'], ['center', 'modifier', 'Slides stop in the middle.']],
    examples: [
      { title: 'Cards', html: `<ul class="carousel" tabindex="0" aria-label="Reviews">\n  <li class="card w-64" aria-label="Review by Mei"><span class="rating sm" role="img" aria-label="5 out of 5 stars" style="--value:5"></span><p>The bag still looks new after a year.</p></li>\n  <li class="card w-64" aria-label="Review by Jonas"><span class="rating sm" role="img" aria-label="4 out of 5 stars" style="--value:4"></span><p>Straps fit over a winter coat.</p></li>\n  <li class="card w-64" aria-label="Review by Aisha"><span class="rating sm" role="img" aria-label="5 out of 5 stars" style="--value:5"></span><p>Arrived the next morning.</p></li>\n</ul>` },
    ],
    attributes: [['tabindex="0"', 'Lets keyboard users focus the row and scroll with the arrow keys.'], ['aria-label', 'On the row, and on each slide to name its dot.']],
    access: ['Nothing moves by itself.', 'Dots appear in browsers that support CSS scroll markers. Everywhere else people swipe or scroll.'],
  },
  {
    id: 'gallery', name: 'Hover gallery', base: 'gallery', uses: [], mods: [],
    summary: 'Shows more pictures as the pointer moves across.',
    sample: (c) => `<div class="${c} w-72">\n${photos.slice(0, 3).map(([file, name]) => `  <div><img src="/photos/${file}.svg" alt="${name}"></div>`).join('\n')}\n</div>`,
    classes: [['gallery', 'component', 'Holds one <div> per picture, up to about six.']],
    examples: [
      { title: 'In a product card', grid: true, html: `<article class="card w-72 gap-0 overflow-hidden p-0">\n  <div class="gallery rounded-none">\n    <div><img src="/photos/mug.svg" alt="Stone mug"></div>\n    <div><img src="/photos/bag.svg" alt="Canvas bag"></div>\n  </div>\n  <div class="flex justify-between p-5"><h3 class="card-title">Kitchen set</h3><p>$42.00</p></div>\n</article>` },
    ],
    attributes: [],
    access: ['On touch screens it becomes a row to swipe.', 'Keyboard users see only the first picture, so show the others on the product page too.'],
  },
  {
    id: 'compare', name: 'Before and after', base: 'compare', uses: [], mods: [],  stack: true,
    summary: 'Two pictures with a line you drag between them.', note: js,
    sample: (c, label) => `<div class="${c}">\n  <img class="grayscale" src="/photos/bag.svg" alt="Before: the photo without color">\n  <img src="/photos/bag.svg" alt="After: the photo in color">\n  <input type="range" value="50" aria-label="${label}">\n</div>`,
    classes: [['compare', 'component', 'Holds the first layer, the second layer, then a range input.']],
    examples: [
      { title: 'Any content', text: 'The layers can be anything, such as the same card in two themes.', html: `<div class="compare">\n  <div class="card primary rounded-none p-10" data-theme="wine"><h3 class="text-2xl font-semibold">Wine</h3><p>Burgundy with rose gold</p></div>\n  <div class="card primary rounded-none p-10" data-theme="royal"><h3 class="text-2xl font-semibold">Royal</h3><p>Sapphire blue with gold</p></div>\n  <input type="range" value="50" aria-label="Compare Wine and Royal">\n</div>` },
    ],
    attributes: [['value', 'On the range input: where the line starts. Keep it at 50, or set --at on the component too.']],
    access: ['Arrow keys move the line.', 'Describe the difference in the alt texts.'],
  },

  /* Feedback */
  {
    id: 'radial', name: 'Radial progress', base: 'radial', uses: ['color', 'size'], mods: [],
    summary: 'Progress as a ring.',
    sample: (c, label) => `<div class="${c}" role="progressbar" aria-label="${label}" aria-valuenow="70" style="--value:70">70%</div>`,
    classes: [['radial', 'component', 'The ring. Put the number or an icon inside.']],
    examples: [
      { title: 'Own size', text: 'Set --u-size to any length.', html: `<div class="radial success" role="progressbar" aria-label="Packed" aria-valuenow="12" aria-valuemax="16" style="--value:75;--u-size:9rem">12 / 16</div>` },
    ],
    attributes: [['--value', 'How much of the ring to fill, from 0 to 100.'], ['aria-valuenow', 'The same value, for screen readers.'], ['--u-size', 'The width of the ring.']],
    access: ['Update --value and aria-valuenow together.'],
  },
  {
    id: 'loading', name: 'Loading', base: 'loading', uses: ['color', 'size'], mods: ['dots', 'bars', 'pulse'],
    summary: 'Shows that something is on its way.',
    sample: (c, label) => `<span class="${c}" role="status" aria-label="Loading, ${label}"></span>`,
    classes: [['loading', 'component', 'A spinner. Takes the color of the text around it.'], ['dots', 'modifier', 'Three jumping dots.'], ['bars', 'modifier', 'Three bars.'], ['pulse', 'modifier', 'A growing circle.']],
    examples: [
      { title: 'With text', html: `<p class="flex items-center gap-3" role="status"><span class="loading sm" aria-hidden="true"></span>Finding your orders</p>` },
      { title: 'In a button', text: 'Buttons have their own spinner. Set aria-busy.', html: `<button class="btn primary" aria-busy="true">Saving</button>` },
    ],
    attributes: [['role="status"', 'Announces the label.'], ['aria-label', 'What is loading.']],
    access: ['For content with a known shape, a Skeleton is calmer.', 'It slows down for people who ask for less motion.'],
  },
  {
    id: 'status', name: 'Status', base: 'status', uses: ['color', 'size'], mods: ['pulse'],
    summary: 'A small dot that shows a state.',
    sample: (c, label) => `<span class="${c}" role="img" aria-label="${label}"></span>`,
    classes: [['status', 'component', 'The dot.'], ['pulse', 'modifier', 'Sends out a ring, for something live.']],
    examples: [{ title: 'With text', html: `<p class="flex items-center gap-2.5 text-sm"><span class="status success pulse" aria-hidden="true"></span>Taking orders</p>\n<p class="flex items-center gap-2.5 text-sm"><span class="status danger" aria-hidden="true"></span>Printer offline</p>` }],
    attributes: [],
    access: ['Always write the state next to the dot, or in its aria-label.'],
  },

  /* Navigation */
  {
    id: 'navbar', name: 'Navbar', base: 'navbar', uses: [], mods: ['flat'], stack: true,
    summary: 'The bar at the top of a site.',
    sample: (c, label) => `<header class="${c}">\n  <a class="navbar-brand" href="#">Fieldhouse</a>\n  <nav aria-label="Main, ${label}">\n    <a href="#" aria-current="page">Orders</a>\n    <a href="#">Products</a>\n  </nav>\n  <div><a class="btn primary sm" href="#">New order</a></div>\n</header>`,
    classes: [['navbar', 'component', 'Holds a brand, a <nav> and a last <div> for buttons. Every part is optional.'], ['navbar-brand', 'part', 'Your name or logo.'], ['flat', 'modifier', 'Square, with only a line below. For the very top of the page.'], ['glass', 'surface', 'Frosted, for a bar that floats over content.']],
    examples: [
      { title: 'With search', html: `<header class="navbar">\n  <a class="navbar-brand" href="#">Harbor Goods</a>\n  <div>\n    <input class="input sm w-36" type="search" placeholder="Search" aria-label="Search products">\n    <button class="btn icon sm ghost" aria-label="Bag">${icon.bag}</button>\n  </div>\n</header>` },
      { title: 'Floating glass', text: 'Add sticky top-3 z-40 to keep it in view.', html: `<div class="rounded-box bg-primary p-4 pb-16">\n  <header class="navbar glass">\n    <a class="navbar-brand" href="#">Fieldhouse</a>\n    <nav aria-label="Main, glass"><a href="#">Journal</a><a href="#">About</a></nav>\n  </header>\n</div>` },
    ],
    attributes: [['aria-current="page"', 'Marks the page you are on.']],
    access: ['Links scroll sideways if they do not fit. With more than four, move them into a Drawer on phones.'],
  },
  {
    id: 'megamenu', name: 'Mega menu', base: 'megamenu', uses: [], mods: [],
    summary: 'Wide panels of links under a row of buttons.',
    sample: (c, label) => `<nav class="${c}" aria-label="${label}">\n  <button class="btn ghost" popovertarget="${key('mega', label)}">Products</button>\n  <div id="${key('mega', label)}" popover="auto">\n    <section>\n      <h3>Sell</h3>\n      <ul>\n        <li><a href="#">Orders<small>Every shop on one list</small></a></li>\n        <li><a href="#">Checkout<small>Take payments anywhere</small></a></li>\n      </ul>\n    </section>\n    <section>\n      <h3>Run</h3>\n      <ul>\n        <li><a href="#">Stock<small>Know before you run out</small></a></li>\n        <li><a href="#">Team<small>Roles and shifts</small></a></li>\n      </ul>\n    </section>\n  </div>\n  <a class="btn ghost" href="#">Pricing</a>\n</nav>`,
    classes: [['megamenu', 'component', 'On a <nav>. Each button opens the panel after it.']],
    examples: [],
    attributes: [['popovertarget', 'On a button: the id of its panel.'], ['popover="auto"', 'On the panel: opening another one closes this one.']],
    access: ['It opens on click, not hover, so it works the same with touch and keyboard.', 'Escape closes it and returns to the button.'],
  },
  {
    id: 'dock', name: 'Dock', base: 'dock', uses: ['color'], mods: [], stack: true,
    summary: 'The main pages in a bar at the bottom, for phones.',
    sample: (c, label) => `<nav class="${c}" aria-label="Main, ${label}">\n  <a href="#" aria-current="page">${icon.home}Home</a>\n  <a href="#">${icon.search}Search</a>\n  <a href="#">${icon.bag}Orders</a>\n  <a href="#">${icon.person}Account</a>\n</nav>`,
    classes: [['dock', 'component', 'On a <nav>. Each link or button holds an icon and a word.'], ['glass', 'surface', 'Frosted, for a bar over content.']],
    examples: [{ title: 'With a count', html: `<nav class="dock" aria-label="Main, with a count">\n  <a href="#">${icon.home}Home</a>\n  <a href="#" aria-current="page">\n    <span class="indicator">${icon.bell.replace('<svg', '<svg class="size-5.5"')}<span class="badge danger solid xs">3</span></span>\n    Alerts\n  </a>\n  <a href="#">${icon.person}Account</a>\n</nav>` }],
    attributes: [['aria-current="page"', 'Marks the page you are on.']],
    access: ['To keep it on screen, add fixed inset-x-3 bottom-3 z-40, and hide it on large screens with md:hidden.', 'Keep the words. Icons alone are hard to guess.', 'It leaves room for the home bar on phones.'],
  },
  {
    id: 'link', name: 'Link', base: 'link', uses: ['color'], mods: ['quiet'],
    summary: 'A link inside text.',
    sample: (c, label) => `<a class="${c}" href="#">${label}</a>`,
    classes: [['link', 'component', 'The link.'], ['quiet', 'modifier', 'Takes the color around it and underlines on hover.']],
    examples: [{ title: 'In a sentence', html: `<p>We ship on weekdays. Read the <a class="link" href="#">delivery times</a> for your country.</p>` }],
    attributes: [],
    access: ['Say where the link goes. "Delivery times" is better than "click here".', 'In running text keep the underline, so links do not depend on color.'],
  },

  /* Layout */
  {
    id: 'hero', name: 'Hero', base: 'hero', uses: [], mods: ['center'], stack: true,
    summary: 'The opening of a page.',
    sample: (c, label) => `<section class="${c}">\n  <div class="grid ${c.includes('center') ? 'justify-items-center' : 'justify-items-start'} gap-5">\n    <h2 class="hero-title">Bags for a long day</h2>\n    <p class="text-lg text-muted">Heavy cotton that stands up on its own and softens with use.</p>\n    <a class="btn primary lg" href="#" aria-label="Shop bags, ${label}">Shop bags</a>\n  </div>\n</section>`,
    classes: [['hero', 'component', 'The panel. Two children sit side by side when there is room.'], ['hero-title', 'part', 'The large heading. It scales with the screen.'], ['center', 'modifier', 'Centers everything.'], ['cover', 'modifier', 'Uses the first child as a dark picture behind the text.']],
    examples: [
      { title: 'Next to a picture', html: `<section class="hero">\n  <div class="grid justify-items-start gap-5">\n    <h2 class="hero-title text-4xl">Made once, kept for years</h2>\n    <a class="btn primary" href="#">See the workshop</a>\n  </div>\n  <img class="rounded-card" src="/photos/bag.svg" alt="Canvas bag">\n</section>` },
      { title: 'Over a picture', html: `<section class="hero cover">\n  <img src="/photos/mug.svg" alt="">\n  <div class="grid justify-items-start gap-5">\n    <h2 class="hero-title text-4xl">Fired by hand in Porto</h2>\n    <p>Forty mugs a week, each a little different.</p>\n    <a class="btn" href="#">Shop mugs</a>\n  </div>\n</section>` },
    ],
    attributes: [],
    access: ['Use one <h1> per page. If this opens the page, make the title the <h1>.', 'A picture that is only decoration gets alt="".'],
  },
  {
    id: 'footer', name: 'Footer', base: 'footer', uses: [], mods: ['center'], stack: true,
    summary: 'The links at the end of every page.',
    sample: (c, label) => `<footer class="${c}">\n  <nav aria-label="Shop, ${label}"><h3 class="footer-title">Shop</h3><a href="#">Bags</a><a href="#">Shirts</a></nav>\n  <nav aria-label="Help, ${label}"><h3 class="footer-title">Help</h3><a href="#">Delivery</a><a href="#">Returns</a></nav>\n  <nav aria-label="Company, ${label}"><h3 class="footer-title">Company</h3><a href="#">About</a><a href="#">Jobs</a></nav>\n</footer>`,
    classes: [['footer', 'component', 'Holds one <nav> per column. Columns wrap by themselves.'], ['footer-title', 'part', 'The heading of a column.'], ['center', 'modifier', 'One centered column with links in a row.']],
    examples: [
      { title: 'With a sign-up', html: `<footer class="footer">\n  <form class="grid content-start gap-3">\n    <h3 class="footer-title">New things, once a month</h3>\n    <div class="join"><input class="input" type="email" placeholder="Email" aria-label="Email"><button class="btn primary">Join</button></div>\n  </form>\n  <nav aria-label="More pages"><h3 class="footer-title">More</h3><a href="#">Journal</a><a href="#">Privacy</a></nav>\n</footer>` },
      { title: 'Small', html: `<footer class="footer center">\n  <nav aria-label="Legal"><a href="#">Terms</a><a href="#">Privacy</a><a href="#">Contact</a></nav>\n  <p>Harbor Goods, Porto</p>\n</footer>` },
    ],
    attributes: [],
    access: ['Give each <nav> its own label.'],
  },
  {
    id: 'divider', name: 'Divider', base: 'divider', uses: [], mods: ['vertical'], stack: true,
    summary: 'A line between two things, with or without a word.',
    sample: (c, label) => (c.includes('vertical') ? `<div class="flex h-24">\n  <div class="${c}">or</div>\n</div>` : `<div class="${c}">${label === 'Divider' ? 'or' : label}</div>`),
    classes: [['divider', 'component', 'The line. Text inside goes in the middle.'], ['vertical', 'modifier', 'Runs top to bottom, inside a flex row.']],
    examples: [
      { title: 'Plain line', html: `<p>Orders from today</p>\n<div class="divider" role="separator"></div>\n<p>Orders from yesterday</p>` },
      { title: 'Between columns', html: `<div class="flex gap-5">\n  <button class="btn flex-1">Sign in</button>\n  <div class="divider vertical">or</div>\n  <button class="btn flex-1">Create account</button>\n</div>` },
    ],
    attributes: [['role="separator"', 'On a line without text, when it separates topics.']],
    access: ['Space alone often separates things well enough.'],
  },
  {
    id: 'indicator', name: 'Indicator', base: 'indicator', uses: [], mods: ['bottom', 'left'],
    summary: 'Pins a count or dot to a corner.',
    sample: (c) => `<span class="${c}">\n  <button class="btn icon" aria-label="Alerts, 3 new">${icon.bell}</button>\n  <span class="badge danger solid xs" aria-hidden="true">3</span>\n</span>`,
    classes: [['indicator', 'component', 'Holds the thing itself, then what to pin.'], ['bottom', 'modifier', 'Bottom corner.'], ['left', 'modifier', 'Left corner. Combine it with bottom.']],
    examples: [
      { title: 'Dot', html: `<span class="indicator">\n  <span class="avatar lg square">HG</span>\n  <span class="status success" role="img" aria-label="Open"></span>\n</span>` },
      { title: 'On a card', html: `<div class="indicator">\n  <div class="card w-56"><h3 class="card-title">Yearly plan</h3><p>$290 a year</p></div>\n  <span class="badge accent solid">Save 17%</span>\n</div>` },
    ],
    attributes: [],
    access: ['Put the count in the label of the button, and hide the badge from screen readers.'],
  },
  {
    id: 'stack', name: 'Stack', base: 'stack', uses: [], mods: ['fan'],
    summary: 'Cards piled on top of each other.',
    sample: (c) => `<div class="${c}" tabindex="0" role="group" aria-label="3 orders">\n  <div class="card w-56"><h3 class="card-title">ORD-4821</h3><p class="text-sm text-muted">Mei Tanaka</p></div>\n  <div class="card w-56"><h3 class="card-title">ORD-4820</h3><p class="text-sm text-muted">Jonas Weber</p></div>\n  <div class="card w-56"><h3 class="card-title">ORD-4819</h3><p class="text-sm text-muted">Aisha Bello</p></div>\n</div>`,
    classes: [['stack', 'component', 'Holds two or three children. The first one is in front.'], ['fan', 'modifier', 'Spreads them out on hover or focus.']],
    examples: [{ title: 'Pictures', html: `<div class="stack fan" tabindex="0" role="group" aria-label="3 photos">\n${photos.slice(0, 3).map(([file, name]) => `  <img class="w-48 rounded-card ring-4 ring-surface" src="/photos/${file}.svg" alt="${name}">`).join('\n')}\n</div>` }],
    attributes: [],
    access: ['The ones at the back are partly hidden, so give people another way to read them.'],
  },
  {
    id: 'mask', name: 'Mask', base: 'mask', uses: [], mods: ['circle', 'hexagon', 'diamond', 'triangle', 'star', 'heart'],
    summary: 'Cuts a picture into a shape.',
    sample: (c, label) => `<img class="${c} size-28" src="/photos/bag.svg" alt="Canvas bag, ${label}">`,
    classes: [['mask', 'component', 'A soft square, on an image or any element with a background.'], ...['circle', 'hexagon', 'diamond', 'triangle', 'star', 'heart'].map((s) => [s, 'modifier', `A ${s}.`])],
    examples: [{ title: 'Any element', html: `<div class="mask hexagon grid size-28 place-items-center bg-primary text-2xl font-semibold text-primary-content">12</div>` }],
    attributes: [],
    access: ['Shadows and outlines are cut off with the rest. Put them on a wrapper.'],
  },
  {
    id: 'mockup', name: 'Mockup', base: 'mockup', uses: [], mods: ['browser', 'terminal', 'phone'], stack: true,
    summary: 'A window, browser, terminal or phone around your content.',
    sample: (c, label) => {
      if (c.includes('terminal')) return `<div class="${c}">\n  <pre data-prefix="$"><code>npm install @jaisehgal26/ui-kit</code></pre>\n  <pre data-prefix=" "><code>added 1 package in 2s</code></pre>\n</div>`
      if (c.includes('phone')) return `<div class="${c} mx-auto">\n  <div class="grid gap-3 px-4"><h3 class="text-xl font-semibold">Orders</h3><div class="skeleton h-16"></div><div class="skeleton h-16"></div><div class="skeleton h-16"></div></div>\n</div>`
      return `<div class="${c}" data-url="fieldhouse.example.com">\n  <div class="grid h-40 place-items-center text-muted">${label}</div>\n</div>`
    },
    classes: [['mockup', 'component', 'A plain window.'], ['browser', 'modifier', 'Adds an address, taken from data-url.'], ['terminal', 'modifier', 'Dark, with one <pre> per line.'], ['phone', 'modifier', 'A phone.']],
    examples: [{ title: 'Highlighted line', html: `<div class="mockup terminal">\n  <pre data-prefix="1"><code>npm run build</code></pre>\n  <pre class="bg-white/10" data-prefix="2"><code>43 pages built</code></pre>\n</div>` }],
    attributes: [['data-url', 'The address to show.'], ['data-prefix', 'On a <pre>: the sign or number before the line.']],
    access: ['If the content is only a picture of your product, add role="img" and an aria-label to the frame.'],
  },

  /* Effects */
  {
    id: 'aura', name: 'Aura', base: 'aura', uses: ['color'], mods: ['still'],
    summary: 'A slow ring of light around one thing.',
    sample: (c, label) => `<div class="${c}">\n  <div class="card w-52"><h3 class="card-title">${label}</h3><p class="text-sm text-muted">$29 a month</p></div>\n</div>`,
    classes: [['aura', 'component', 'Wraps one child that has its own background.'], ['still', 'modifier', 'Keeps the glow but stops it turning.']],
    examples: [{ title: 'Around a button', text: 'Match the corners with a Tailwind radius.', html: `<span class="aura rounded-full">\n  <button class="btn lg">Start free</button>\n</span>` }],
    attributes: [],
    access: ['Use it once per page, on the one thing that matters most.', 'It stops turning for people who ask for less motion.'],
  },
  {
    id: 'tilt', name: 'Tilt card', base: 'tilt', uses: [], mods: [],
    summary: 'Leans toward the pointer.', note: js + ' Without it, the card only lifts.',
    sample: (c) => `<div class="${c}">\n  <div class="card primary w-72 gap-10">\n    <p class="font-medium">Fieldhouse</p>\n    <div><p class="text-lg tracking-widest tabular-nums">4821 0036 7719</p><p class="text-sm">Mei Tanaka</p></div>\n  </div>\n</div>`,
    classes: [['tilt', 'component', 'Wraps the one child that moves.']],
    examples: [{ title: 'Picture', html: `<a class="tilt w-64" href="#">\n  <img class="rounded-card" src="/photos/mug.svg" alt="Stone mug">\n</a>` }],
    attributes: [],
    access: ['It responds only to a mouse, and stays flat for people who ask for less motion.'],
  },
  {
    id: 'rotator', name: 'Rotating words', base: 'rotator', uses: ['color'], mods: [],
    summary: 'Swaps words in place, one after another.',
    sample: (c, label) => `<span class="${c} text-2xl font-semibold">\n  <span>${label}</span>\n  <span aria-hidden="true">Orders</span>\n  <span aria-hidden="true">Stock</span>\n</span>`,
    classes: [['rotator', 'component', 'Holds 2 to 5 words, each in its own <span>.']],
    examples: [{ title: 'In a heading', html: `<h3 class="text-3xl font-semibold tracking-tight">Built for\n  <span class="rotator primary">\n    <span>bakeries</span>\n    <span aria-hidden="true">bookshops</span>\n    <span aria-hidden="true">florists</span>\n  </span>\n</h3>` }],
    attributes: [['--u-hold', 'How long each word stays, such as 3s.']],
    access: ['Hide every word but the first from screen readers.', 'It pauses on hover, and people who ask for less motion see only the first word.', 'The sentence must make sense with each word.'],
  },
]
