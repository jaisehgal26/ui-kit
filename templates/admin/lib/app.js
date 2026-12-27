/*
  What the pages do beyond the kit. Everything is one listener on the document, switched on
  by data attributes, so it works the same in Next.js and in plain HTML.
  Nothing here saves to a server: look for "Your turn" to connect your own.
*/
import { toast } from '../ui-kit/ui-kit.js'

const root = document.documentElement
const all = (selector, from = document) => [...from.querySelectorAll(selector)]
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const save = (key, value) => { try { localStorage[key] = value } catch {} }
const undo = (onClick) => ({ action: { label: 'Undo', onClick } })

/* Theme: mark the current choice in every picker */
const syncTheme = () => {
  const dark = root.dataset.mode ? root.dataset.mode === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  for (const input of all('[data-theme-pick] input')) input.checked = [root.dataset.theme, dark ? 'dark' : 'light'].includes(input.value)
}

const setBadge = (badge, text, color) => {
  const before = [badge.textContent, badge.className]
  badge.textContent = text
  badge.className = `badge ${color} dot whitespace-nowrap`
  return () => ([badge.textContent, badge.className] = before)
}

/* Live orders */
const countBoard = () => {
  for (const column of all('[data-column]')) {
    const count = column.querySelectorAll('[data-order]').length
    column.querySelector('[data-count]').textContent = count
    column.querySelector('[data-none]').hidden = count > 0
  }
}
const moveOrder = (card, column) => {
  const from = card.parentElement
  if (from === column.querySelector('[data-cards]')) return
  const next = card.nextElementSibling
  column.querySelector('[data-cards]').prepend(card)
  countBoard()
  // Your turn: tell your server the order changed.
  toast(`Order ${card.dataset.order} moved to ${column.dataset.column}`, undo(() => { from.insertBefore(card, next); countBoard() }))
}

/* New order */
const addUp = (form) => {
  let goods = 0
  for (const line of all('[data-line]', form)) {
    const price = Number(line.querySelector('select').selectedOptions[0].dataset.price ?? 0)
    const total = price * Math.max(0, Number(line.querySelector('[type=number]').value))
    line.querySelector('[data-line-total]').textContent = money.format(total)
    goods += total
  }
  const delivery = goods > 0 && goods < 100 && form.elements.shop.value === 'web' ? 6 : 0
  form.querySelector('[data-goods]').textContent = money.format(goods)
  form.querySelector('[data-delivery]').textContent = delivery ? money.format(delivery) : 'Free'
  form.querySelector('[data-total]').textContent = money.format(goods + delivery)
}

const setStock = (row) => {
  const count = Number(row.querySelector('[type=number]').value)
  const [text, color] = count <= 0 ? ['Sold out', 'danger'] : count < Number(row.dataset.low) ? ['Low', 'warning'] : ['In stock', 'success']
  setBadge(row.querySelector('.badge'), text, color)
}

const margin = (form) => {
  const [price, cost] = [Number(form.elements.price.value), Number(form.elements.cost.value)]
  form.querySelector('[data-margin]').textContent = price > 0 ? `You keep ${money.format(price - cost)} on each, ${Math.round((1 - cost / price) * 100)}% of the price` : 'Enter a price to see what you keep'
}

const searchList = (input) => {
  const words = input.value.trim().toLowerCase().split(/\s+/)
  const list = document.getElementById(input.dataset.search)
  let found = 0
  for (const item of list.children) {
    item.hidden = !words.every((word) => item.textContent.toLowerCase().includes(word))
    if (!item.hidden) found++
  }
  const none = document.getElementById(`${list.id}-none`)
  if (none) none.hidden = found > 0
}

/* Saves a table as a file that opens in Excel, Numbers and Google Sheets */
const saveTable = (table) => {
  const cell = (text) => `"${text.trim().replace(/\s+/g, ' ').replace(/^(?=[=+@-])/, "'").replaceAll('"', '""')}"`
  const rows = [...table.rows].filter((row) => !row.hidden).map((row) => [...row.cells].filter((c) => !c.querySelector('[type=checkbox], [popover]')).map((c) => cell(c.textContent)).join(','))
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([`\uFEFF${rows.join('\r\n')}`], { type: 'text/csv' }))
  link.download = `${table.id}.csv`
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  toast('Table downloaded', { color: 'success' })
}

const clicks = {
  // Shrinks the sidebar to icons
  '[data-shrink]': () => {
    const small = root.dataset.nav !== 'small'
    root.dataset.nav = small ? 'small' : ''
    save('nav', root.dataset.nav)
  },
  // Shows one panel and hides its neighbours
  '[data-open-panel]': (button) => {
    const panel = document.getElementById(button.dataset.openPanel)
    for (const other of panel.parentElement.children) if (other.hasAttribute('data-panel')) other.hidden = other !== panel
    for (const other of all('[data-open-panel]', button.closest('[data-panel-buttons]') ?? button)) other.setAttribute('aria-current', String(other === button))
    button.querySelector('[data-unread]')?.remove()
  },
  '[data-move]': (button) => {
    const column = button.closest('[data-column]')
    const next = column.nextElementSibling
    if (next) moveOrder(button.closest('[data-order]'), next)
  },
  // Moves a <ol class="steps"> on by one
  '[data-next-step]': (button) => {
    const now = document.querySelector('#order-steps [aria-current=step]')
    const next = now?.nextElementSibling
    if (!next) return
    now.removeAttribute('aria-current')
    next.setAttribute('aria-current', 'step')
    const badge = document.querySelector('[data-status]')
    if (badge) setBadge(badge, next.dataset.status, next.dataset.color)
    toast(`Order marked as ${next.dataset.status.toLowerCase()}`, { color: 'success' })
    button.textContent = next.dataset.next ?? ''
    button.hidden = !next.dataset.next
  },
  // Changes the status of every selected row
  '[data-bulk]': (button) => {
    const table = document.getElementById(button.closest('[data-table]').dataset.table)
    const rows = all('tbody tr', table).filter((row) => !row.hidden && row.querySelector('[type=checkbox]')?.checked)
    const back = rows.map((row) => setBadge(row.querySelector('[data-status]'), button.dataset.bulk, button.dataset.color))
    toast(`${rows.length} marked as ${button.dataset.bulk.toLowerCase()}`, undo(() => back.forEach((run) => run())))
    button.parentElement.querySelector('[data-clear]')?.click()
  },
  // Removes the nearest matching element, and can bring it back
  '[data-remove]': (button) => {
    const item = button.closest(button.dataset.remove)
    const [parent, next] = [item.parentElement, item.nextElementSibling]
    button.closest('[popover]')?.hidePopover()
    item.remove()
    toast(button.dataset.said ?? 'Removed', undo(() => parent.insertBefore(item, next)))
  },
  '[data-add-line]': (button) => {
    const form = button.form
    const line = all('[data-line]', form).at(-1).cloneNode(true)
    line.querySelector('select').selectedIndex = 0
    line.querySelector('[type=number]').value = 1
    form.querySelector('[data-lines]').append(line)
    line.querySelector('select').focus()
    addUp(form)
  },
  '[data-drop-line]': (button) => {
    const form = button.form
    if (all('[data-line]', form).length > 1) button.closest('[data-line]').remove()
    else toast('An order needs at least one product')
    addUp(form)
  },
  '[data-step-by]': (button) => {
    const input = button.parentElement.querySelector('[type=number]')
    input.value = Math.max(0, Number(input.value) + Number(button.dataset.stepBy))
    input.dispatchEvent(new Event('input', { bubbles: true }))
  },
  '[data-shift]': (button) => {
    const item = button.closest('li')
    const other = button.dataset.shift === 'up' ? item.previousElementSibling : item.nextElementSibling
    if (!other) return
    other[button.dataset.shift === 'up' ? 'before' : 'after'](item)
    button.focus()
  },
  '[data-read-all]': () => {
    for (const mark of all('[data-alert-mark]')) mark.remove()
  },
  '[data-csv]': (button) => saveTable(document.getElementById(button.dataset.csv)),
  '[data-print]': () => print(),
  '[data-show-password]': (button) => {
    const input = document.getElementById(button.dataset.showPassword)
    input.type = input.type === 'password' ? 'text' : 'password'
    button.textContent = input.type === 'password' ? 'Show' : 'Hide'
  },
}

document.addEventListener('click', (event) => {
  for (const [selector, run] of Object.entries(clicks)) {
    const target = event.target.closest(selector)
    if (target) run(target, event)
  }
  // Going to a page closes the menu or panel the link was in.
  const link = event.target.closest('a[href]')
  if (link && !event.defaultPrevented) {
    link.closest('dialog')?.close()
    link.closest('[popover]')?.hidePopover()
  }
})

document.addEventListener('submit', (event) => {
  const form = event.target
  if (form.matches('[data-send]')) {
    event.preventDefault()
    const input = form.elements.message
    if (!input.value.trim()) return
    const bubble = document.createElement('div')
    bubble.className = 'chat mine primary'
    const [text, time] = [document.createElement('p'), document.createElement('small')]
    text.textContent = input.value.trim()
    time.textContent = 'Now'
    bubble.append(text, time)
    const log = form.closest('[data-panel]').querySelector('[data-log]')
    log.append(bubble)
    log.scrollTop = log.scrollHeight
    input.value = ''
    // Your turn: send the message.
  }
  if (form.matches('[data-done]')) {
    event.preventDefault()
    // Your turn: send new FormData(form) to your server, then show the message.
    if (form.matches('[data-event]')) addEvent(form)
    form.closest('dialog')?.close()
    toast(form.dataset.done, { color: 'success' })
    if (form.dataset.go) setTimeout(() => location.assign(form.dataset.go), 900)
  }
})

const addEvent = (form) => {
  for (const day of all(`[data-date="${CSS.escape(form.elements.date.value)}"]`)) {
    const item = document.createElement('li')
    item.className = 'badge primary w-full justify-start truncate'
    item.textContent = form.elements.title.value
    day.append(item)
  }
  form.reset()
}

document.addEventListener('input', (event) => {
  const { target } = event
  if (target.matches('[data-search]')) searchList(target)
  const order = target.closest('[data-order-form]')
  if (order) addUp(order)
  const row = target.closest('[data-stock-row]')
  if (row) setStock(row)
  const product = target.closest('[data-product-form]')
  if (product) margin(product)
})

document.addEventListener('change', (event) => {
  const { target } = event
  if (target.closest('[data-theme-pick]')) save(['light', 'dark'].includes(target.value) ? 'mode' : 'theme', target.value)
  if (target.matches('[data-quiet-save]')) toast('Saved', { color: 'success' })
})
document.addEventListener('toggle', syncTheme, true)

/* Drag an order to another column. The arrow button on each card does the same. */
let dragged
document.addEventListener('dragstart', (event) => {
  dragged = event.target.closest?.('[data-order]')
  if (dragged) event.dataTransfer.effectAllowed = 'move'
})
document.addEventListener('dragover', (event) => { if (dragged && event.target.closest('[data-column]')) event.preventDefault() })
document.addEventListener('drop', (event) => {
  const column = event.target.closest('[data-column]')
  if (!dragged || !column) return
  event.preventDefault()
  moveOrder(dragged, column)
})
document.addEventListener('dragend', () => { dragged = undefined })

/* Another tab changed the theme */
addEventListener('storage', () => {
  root.dataset.theme = localStorage.theme ?? 'wine'
  if (localStorage.mode) root.dataset.mode = localStorage.mode
})
