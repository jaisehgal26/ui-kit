/*
  What the pages do beyond the kit. Everything is one listener on the document, switched on
  by data attributes, so it works the same in Next.js and in plain HTML.
  Nothing here saves to a server: look for "Your turn" to connect your own.
*/
import { toast } from '../ui-kit/ui-kit.js'
import { lasts, shelf } from './shelf.js'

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

/* Live orders. The kit moves the card, this says so. */
document.addEventListener('kanban-move', ({ target, detail }) => {
  if (detail.from === detail.to) return
  // Your turn: tell your server the order changed.
  toast(`Order ${target.dataset.order} moved to ${detail.toName}`, undo(detail.undo))
})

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

const fill = (box, goods) => {
  const { here, coming } = shelf(goods)
  all('[data-place]', box).forEach((place, i) => { place.dataset.place = i < here ? 'here' : i < here + coming ? 'coming' : 'empty' })
}

/* A product is in the shelves and in the list, so both follow. */
const setStock = (changed) => {
  const value = changed.querySelector('[type=number]').value
  for (const row of all(`[data-stock-row="${changed.dataset.stockRow}"]`)) {
    const input = row.querySelector('[type=number]')
    if (input.value !== value) input.value = value
    const goods = { stock: Number(value), sold: Number(row.dataset.sold), coming: Number(row.dataset.coming) }
    fill(row, goods)
    row.querySelector('[data-lasts]').textContent = lasts(goods)
    setState(row)
  }
}
const setState = (row) => {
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
  // Shows one panel and hides its neighbours
  '[data-open-panel]': (button) => {
    const panel = document.getElementById(button.dataset.openPanel)
    for (const other of panel.parentElement.children) if (other.hasAttribute('data-panel')) other.hidden = other !== panel
    for (const other of all('[data-open-panel]', button.closest('[data-panel-buttons]') ?? button)) other.setAttribute('aria-current', String(other === button))
    button.querySelector('[data-unread]')?.remove()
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
    document.querySelector('.order-top .parcel')?.classList.toggle('closed', !['To pack', 'Packing'].includes(next.dataset.status))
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

/* Another tab changed the theme */
addEventListener('storage', () => {
  root.dataset.theme = localStorage.theme ?? 'wine'
  if (localStorage.mode) root.dataset.mode = localStorage.mode
})

/* ---- The board on the front page ---- */
const one = (selector, from = document) => from.querySelector(selector)
const calm = matchMedia('(prefers-reduced-motion: reduce)')

/* Changes the page, then lets a node travel from where it was to where it is now. */
const travel = (node, change) => {
  const from = node.getBoundingClientRect()
  change()
  const to = node.getBoundingClientRect()
  if (calm.matches || !to.width) return
  node.animate([
    { transformOrigin: '0 0', transform: `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${from.width / to.width})` },
    { transformOrigin: '0 0', transform: 'translate(0, 0) scale(1)' },
  ], { duration: 650, easing: 'cubic-bezier(.3, .9, .3, 1)' })
}

/* Hold to do it. A short press does nothing. Screen readers and voice control press once. */
const holds = {
  pack: (button) => pack(button.closest('[data-slip]').dataset.slip),
  restock: (button) => restock(button),
}
let holding
const stopHolding = () => {
  if (!holding) return
  const { button, frame } = holding
  cancelAnimationFrame(frame)
  button.style.removeProperty('--held')
  holding = undefined
}
const startHolding = (button) => {
  if (holding || button.disabled) return
  const began = performance.now()
  holding = { button }
  const step = (now) => {
    const part = Math.min(1, Math.max(0, now - began) / 800)
    button.style.setProperty('--held', part)
    if (part < 1) return (holding.frame = requestAnimationFrame(step))
    stopHolding()
    holds[button.dataset.hold](button)
  }
  holding.frame = requestAnimationFrame(step)
}
document.addEventListener('pointerdown', (event) => { const button = event.target.closest('[data-hold]'); if (button && event.button === 0) startHolding(button) })
for (const name of ['pointerup', 'pointercancel', 'blur']) addEventListener(name, stopHolding)
document.addEventListener('pointerout', (event) => { if (holding?.button === event.target.closest('[data-hold]') && !holding?.button.contains(event.relatedTarget)) stopHolding() })
let byKey = false
document.addEventListener('keydown', (event) => {
  const button = event.target.closest?.('[data-hold]')
  if (!button || ![' ', 'Enter'].includes(event.key)) return
  event.preventDefault()
  byKey = true
  if (!event.repeat) startHolding(button)
})
document.addEventListener('keyup', (event) => { if (byKey && [' ', 'Enter'].includes(event.key)) { if (event.target.closest?.('[data-hold]')) event.preventDefault(); byKey = false; stopHolding() } })
document.addEventListener('contextmenu', (event) => { if (event.target.closest('[data-hold]') && event.pointerType !== 'mouse') event.preventDefault() })
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-hold]')
  if (button && event.detail === 0 && !event.pointerType) holds[button.dataset.hold](button)
})

/* Packing bench */
const onBench = (number) => one(`[data-bench] [data-order="${number}"]`)
const showSlip = (number) => {
  const input = number && one('input', onBench(number))
  if (input) input.checked = true
  for (const slip of all('[data-slip]')) slip.hidden = slip.dataset.slip !== String(number)
  one('[data-all-packed]').hidden = Boolean(number)
}
const countBench = () => {
  const left = one('[data-queue]').children.length
  one('[data-left]').textContent = left
  one('[data-some-left]').hidden = !left
  one('[data-none-left]').hidden = left > 0
  const dial = one('[data-dial]')
  dial.dataset.leftNow = left
  setDial(dial, Number(dial.ariaValueNow))
}
const setPacked = (number, packed) => {
  const slip = one(`[data-slip="${number}"]`)
  if (packed) slip.dataset.packed = 'true'; else delete slip.dataset.packed
  for (const box of all('[type=checkbox]', slip)) box.checked = packed
  one('.parcel', onBench(number)).classList.toggle('closed', packed)
}
/* Only the last box gets a message. Any closed box can be chosen and opened again. */
let closeLast
const pack = (number) => {
  const item = onBench(number)
  if (item.closest('[data-pile]')) return
  const next = item.nextElementSibling ?? item.previousElementSibling
  const place = item.nextElementSibling
  setPacked(number, true)
  // Your turn: tell your server the order is packed.
  setTimeout(() => {
    if (!item.isConnected || item.closest('[data-pile]')) return
    travel(item, () => one('[data-pile]').append(item))
    countBench()
    showSlip(next?.dataset.order)
    closeLast?.()
    closeLast = toast(`Order ${number} is packed`, undo(() => unpack(number, place)))
  }, calm.matches ? 0 : 750)
}
const unpack = (number, place) => {
  const item = onBench(number), queue = one('[data-queue]')
  if (!item?.closest('[data-pile]')) return
  travel(item, () => queue.insertBefore(item, place?.parentElement === queue ? place : null))
  setPacked(number, false)
  countBench()
  showSlip(number)
}

/* Running low */
const restock = (button) => {
  const box = button.closest('[data-low]')
  const amount = Number(button.dataset.amount)
  const goods = { stock: Number(box.dataset.stock), sold: Number(box.dataset.sold), coming: Number(box.dataset.coming) }
  const show = (coming, done) => {
    box.dataset.coming = coming
    fill(box, { ...goods, coming })
    button.disabled = done
    button.firstElementChild.textContent = done ? `${amount} on their way` : `Hold to order ${amount}`
  }
  show(goods.coming + amount, true)
  // Your turn: send the order to your supplier.
  toast(`${amount} ordered`, undo(() => show(goods.coming, false)))
}

/* Courier dial: minutes since midnight. The ring is a 12 hour clock. */
const words = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight' }
const setDial = (dial, minutes) => {
  const time = Math.min(Number(dial.ariaValueMax), Math.max(Number(dial.ariaValueMin), minutes))
  const now = Number(dial.dataset.now), left = Number(dial.dataset.leftNow)
  const hour = Math.floor(time / 60) - 12, minute = String(time % 60).padStart(2, '0')
  dial.ariaValueNow = String(time)
  one('[data-dial-time]', dial).textContent = `${hour}:${minute}`
  const arc = one('[data-dial-arc]', dial)
  arc.setAttribute('stroke-dasharray', `${time - now} 720`)
  arc.style.strokeDasharray = `${time - now} 720`
  arc.style.strokeDashoffset = -(now % 720)
  one('[data-dial-knob]', dial).setAttribute('transform', `rotate(${(time % 720) / 2} 100 100)`)
  const each = Math.floor((time - now) / left)
  const pace = !left ? 'All packed, nothing to hurry for' : each < 1 ? 'Less than a minute for each box' : `${each} ${each === 1 ? 'minute' : 'minutes'} for each box`
  dial.ariaValueText = `${hour}:${minute} pm. ${pace}`
  one('[data-pace]').textContent = pace
  one('[data-courier]').textContent = time % 60 ? `${hour}:${minute}` : words[hour]
}
const turn = (dial, event) => {
  const box = dial.getBoundingClientRect()
  const angle = Math.atan2(event.clientX - box.x - box.width / 2, box.y + box.height / 2 - event.clientY)
  const minutes = Math.round((((angle / Math.PI) * 360 + 720) % 720) / 15) * 15 + 720
  /* Past the end, the knob waits where it is. */
  if (minutes >= Number(dial.ariaValueMin) && minutes <= Number(dial.ariaValueMax)) setDial(dial, minutes)
}
document.addEventListener('pointerdown', (event) => {
  const dial = event.target.closest('[data-dial]')
  if (!dial) return
  dial.setPointerCapture(event.pointerId)
  turn(dial, event)
  const move = (e) => turn(dial, e)
  dial.addEventListener('pointermove', move)
  dial.addEventListener('lostpointercapture', () => dial.removeEventListener('pointermove', move), { once: true })
})
document.addEventListener('keydown', (event) => {
  if (!event.target.matches?.('[data-dial]')) return
  const dial = event.target, now = Number(dial.ariaValueNow)
  const to = { ArrowUp: now + 15, ArrowRight: now + 15, ArrowDown: now - 15, ArrowLeft: now - 15, Home: Number(dial.ariaValueMin), End: Number(dial.ariaValueMax) }[event.key]
  if (to === undefined) return
  event.preventDefault()
  setDial(dial, to)
})
/* The page may come and go without a reload, so new dials are found by watching for them. */
const ready = () => { for (const dial of all('[data-dial]:not([data-set])')) { dial.dataset.set = 'true'; setDial(dial, Number(dial.ariaValueNow)) } }
new MutationObserver(ready).observe(document.body, { childList: true, subtree: true })
ready()

document.addEventListener('change', ({ target }) => {
  if (target.matches('[data-bench] [name=order]')) showSlip(target.value)
  if (target.matches('[data-takings] [name=day]')) { one('[data-day-total]').textContent = target.value; one('[data-day-name]').textContent = target.dataset.name }
  if (target.matches('[data-low-stock] [name=low]')) for (const box of all('[data-low-stock] [data-low]')) box.hidden = box.dataset.low !== target.value
  if (target.matches('.week [name=week]')) for (const list of all('[data-week-day]')) list.hidden = list.dataset.weekDay !== target.value
})

/* Waiting for you: a deck of cards. Swipe one away, or press Later, and it goes to the bottom. */
const deal = (card, side, change) => {
  const finish = () => { change(); card.style.translate = ''; card.style.rotate = '' }
  if (calm.matches) return finish()
  card.animate([{ translate: `${side * 120}% 0`, rotate: `${side * 10}deg`, opacity: 0 }], { duration: 260, easing: 'ease-in' }).finished.then(finish)
}
const later = (card, side = 1) => deal(card, side, () => card.parentElement?.append(card))
Object.assign(clicks, {
  '[data-unpack]': (button) => unpack(button.closest('[data-slip]').dataset.slip),
  '[data-deck-later]': (button) => later(button.closest('li')),
  '[data-deck-done]': (button) => {
    const card = button.closest('li'), deck = card.parentElement, empty = one('[data-deck-empty]')
    const show = () => { deck.hidden = !deck.children.length; empty.hidden = !deck.hidden }
    // Your turn: send the refund.
    deal(card, 1, () => { card.remove(); show(); toast(button.dataset.deckDone, undo(() => { deck.prepend(card); show() })) })
  },
})
document.addEventListener('pointerdown', (event) => {
  const card = event.target.closest('[data-deck] > li:first-child')
  if (!card || event.target.closest('a, button')) return
  const start = event.clientX
  let by = 0
  card.style.transition = 'none'
  card.setPointerCapture(event.pointerId)
  const move = (e) => { by = e.clientX - start; card.style.translate = `${by}px 0`; card.style.rotate = `${by / 24}deg` }
  card.addEventListener('pointermove', move)
  card.addEventListener('lostpointercapture', () => {
    card.removeEventListener('pointermove', move)
    card.style.transition = ''
    if (Math.abs(by) > 70) later(card, Math.sign(by))
    else { card.style.translate = ''; card.style.rotate = '' }
  }, { once: true })
})
