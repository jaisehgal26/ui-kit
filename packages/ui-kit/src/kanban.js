/*
  Moves the cards of <div class="kanban">. widgets.js starts it.

  Mouse and pen: drag the card from anywhere. Touch: hold it for a moment first, so the page still scrolls.
  Keyboard: Space picks the focused card up, arrow keys move it, Space puts it down, Escape puts it back.
  Buttons: data-move="next" or data-move="back" inside a card.

  Every move sends a "kanban-move" event from the card. event.detail has from, to, fromName, toName, index and undo().
  Call event.preventDefault() to refuse the move, or to update your own state instead.
*/
const card = '.kanban > section > ul > li'
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const listsOf = (board) => [...board.querySelectorAll(':scope > section > ul')]
const cardsIn = (list, except) => [...list.children].filter((node) => node.matches('li') && node !== except && !node.hasAttribute('data-place'))
const nameOf = (list) => {
  const section = list.parentElement
  if (section.dataset.name) return section.dataset.name
  const title = section.querySelector('.kanban-title')?.cloneNode(true)
  title?.querySelector('[data-count]')?.remove()
  return title?.textContent.trim() ?? ''
}
const count = (board) => {
  for (const list of listsOf(board)) {
    const place = list.parentElement.querySelector('.kanban-title [data-count]')
    if (place) place.textContent = cardsIn(list).length
  }
}

let region
const say = (text) => {
  if (!region) {
    region = document.createElement('div')
    region.setAttribute('role', 'status')
    region.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap'
    document.body.append(region)
  }
  region.textContent = text
}

/* The other cards glide to their new places instead of jumping. */
const glide = (board, change, except) => {
  const cards = calm() ? [] : [...board.querySelectorAll(':scope > section > ul > li')].filter((node) => node !== except && !node.hasAttribute('data-place'))
  const before = cards.map((node) => node.getBoundingClientRect())
  change()
  cards.forEach((node, i) => {
    const now = node.getBoundingClientRect()
    const [x, y] = [before[i].left - now.left, before[i].top - now.top]
    if (x || y) node.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], { duration: 180, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' })
  })
}

/* Tells the page about a move that already happened, and takes it back if the page refuses. */
const finish = (item, from, after) => {
  const board = item.closest('.kanban')
  const to = item.parentElement
  if (from === to && item.nextElementSibling === after) return
  const back = () => glide(board, () => { from.insertBefore(item, after?.parentElement === from ? after : null); count(board) })
  count(board)
  const detail = { from, to, fromName: nameOf(from), toName: nameOf(to), index: cardsIn(to).indexOf(item), undo: back }
  if (!item.dispatchEvent(new CustomEvent('kanban-move', { bubbles: true, cancelable: true, detail }))) back()
  else say(`Moved to ${detail.toName}, place ${detail.index + 1} of ${cardsIn(to).length}`)
}

/* ---- Dragging ---- */
let hold // pressed, not moving yet
let drag // moving

const start = () => {
  const { item, x, y } = hold
  const board = item.closest('.kanban')
  const box = item.getBoundingClientRect()
  const place = document.createElement('li')
  place.dataset.place = ''
  place.setAttribute('aria-hidden', 'true')
  place.style.height = `${box.height}px`
  drag = { item, board, place, x, y, from: item.parentElement, after: item.nextElementSibling, dx: x - box.left, dy: y - box.top, height: box.height, id: hold.id }
  hold = undefined
  item.before(place)
  Object.assign(item.style, { width: `${box.width}px`, left: '0', top: '0' })
  item.dataset.dragging = ''
  // Something above the board may be the reference for "fixed", so measure instead of assuming the window.
  const zero = item.getBoundingClientRect()
  drag.ox = zero.left
  drag.oy = zero.top
  document.documentElement.style.cursor = 'grabbing'
  getSelection()?.removeAllRanges()
  move()
  drag.frame = requestAnimationFrame(scroll)
}

const move = () => {
  const { item, board, place, x, y, dx, dy, height } = drag
  item.style.transform = `translate(${x - dx - drag.ox}px, ${y - dy - drag.oy}px)${calm() ? '' : ' rotate(1.5deg)'}`
  const lists = listsOf(board)
  const gap = (list) => { const box = list.parentElement.getBoundingClientRect(); return Math.max(box.left - x, x - box.right, 0) }
  const list = lists.reduce((best, one) => (gap(one) < gap(best) ? one : best))
  const middle = y - dy + height / 2
  const next = cardsIn(list, item).find((node) => { const box = node.getBoundingClientRect(); return middle < box.top + box.height / 2 }) ?? null
  for (const one of lists) one.parentElement.toggleAttribute('data-over', one === list)
  const now = cardsIn(list, item)
  const follower = now.find((node) => place.parentElement === list && place.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) ?? null
  if (place.parentElement !== list || follower !== next) glide(board, () => list.insertBefore(place, next), item)
}

/* Near an edge, the board or the page scrolls along. */
const scroll = () => {
  if (!drag) return
  const push = (at, low, high) => (at < low + 56 ? -Math.min(14, (low + 56 - at) / 4) : at > high - 56 ? Math.min(14, (at - high + 56) / 4) : 0)
  const box = drag.board.getBoundingClientRect()
  const before = [drag.board.scrollLeft, scrollY]
  drag.board.scrollLeft += push(drag.x, Math.max(0, box.left), Math.min(innerWidth, box.right))
  scrollBy({ top: push(drag.y, 0, innerHeight), behavior: 'instant' })
  if (before[0] !== drag.board.scrollLeft || before[1] !== scrollY) move()
  drag.frame = requestAnimationFrame(scroll)
}

const drop = (keep) => {
  const { item, board, place, from, after, frame } = drag
  cancelAnimationFrame(frame)
  drag = undefined
  document.documentElement.style.cursor = ''
  for (const list of listsOf(board)) list.parentElement.removeAttribute('data-over')
  const start = item.getBoundingClientRect()
  if (keep) place.replaceWith(item)
  else { place.remove(); from.insertBefore(item, after) }
  delete item.dataset.dragging
  for (const name of ['width', 'left', 'top', 'transform']) item.style[name] = ''
  const end = item.getBoundingClientRect()
  if (!calm()) item.animate([{ transform: `translate(${start.left - end.left}px, ${start.top - end.top}px) rotate(1.5deg)`, zIndex: 2 }, { transform: 'none', zIndex: 2 }], { duration: 200, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' })
  if (keep) finish(item, from, after)
}

/* A drag that starts on a link or button must not also click it. */
const swallow = () => {
  const stop = (event) => { event.preventDefault(); event.stopPropagation() }
  addEventListener('click', stop, { capture: true, once: true })
  setTimeout(() => removeEventListener('click', stop, { capture: true }), 60)
}

/* ---- Keyboard ---- */
let lifted
const putDown = (keep) => {
  const { item, from, after } = lifted
  lifted = undefined
  delete item.dataset.lifted
  if (keep) finish(item, from, after)
  else {
    glide(item.closest('.kanban'), () => from.insertBefore(item, after))
    say('Put back')
  }
  item.focus()
}
const step = (key) => {
  const { item } = lifted
  const board = item.closest('.kanban')
  const list = item.parentElement
  const lists = listsOf(board)
  const cards = cardsIn(list)
  const at = cards.indexOf(item)
  const side = { ArrowLeft: -1, ArrowRight: 1 }[key] * (getComputedStyle(board).direction === 'rtl' ? -1 : 1)
  const other = side ? lists[lists.indexOf(list) + side] : undefined
  if (side && !other) return
  if (key === 'ArrowUp' && !at) return
  if (key === 'ArrowDown' && at === cards.length - 1) return
  glide(board, () => {
    if (other) other.insertBefore(item, cardsIn(other)[at] ?? null)
    else if (key === 'ArrowUp') cards[at - 1].before(item)
    else cards[at + 1].after(item)
  })
  lifted.moving = true
  item.focus({ preventScroll: true })
  lifted.moving = false
  item.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: calm() ? 'auto' : 'smooth' })
  const now = item.parentElement
  say(`${nameOf(now)}, place ${cardsIn(now).indexOf(item) + 1} of ${cardsIn(now).length}`)
}

export const startKanban = () => {
  document.addEventListener('pointerdown', (event) => {
    const item = event.target.closest?.(card)
    if (!item || drag || event.button !== 0 || !event.isPrimary || event.target.closest('input, select, textarea, [contenteditable], [popover]')) return
    if (lifted) putDown(true)
    hold = { item, x: event.clientX, y: event.clientY, id: event.pointerId, touch: event.pointerType === 'touch' }
    if (hold.touch) hold.timer = setTimeout(() => { if (hold) { start(); navigator.vibrate?.(8) } }, 280)
  })
  document.addEventListener('pointermove', (event) => {
    if (drag?.id === event.pointerId) {
      drag.x = event.clientX
      drag.y = event.clientY
      return move()
    }
    if (hold?.id !== event.pointerId || Math.hypot(event.clientX - hold.x, event.clientY - hold.y) < 6) return
    if (hold.touch) { clearTimeout(hold.timer); hold = undefined } // the finger is scrolling
    else { start(); drag.x = event.clientX; drag.y = event.clientY; move() }
  })
  const end = (keep) => (event) => {
    clearTimeout(hold?.timer)
    hold = undefined
    if (drag?.id !== event.pointerId) return
    if (keep) swallow()
    drop(keep)
  }
  document.addEventListener('pointerup', end(true))
  document.addEventListener('pointercancel', end(false))
  document.addEventListener('touchmove', (event) => { if (drag) event.preventDefault() }, { passive: false })
  document.addEventListener('contextmenu', (event) => { if (drag || hold?.touch) event.preventDefault() })
  // The browser's own dragging of links and pictures would take over.
  document.addEventListener('dragstart', (event) => { if (event.target.closest?.(card)) event.preventDefault() })

  document.addEventListener('keydown', (event) => {
    if (drag && event.key === 'Escape') { event.preventDefault(); swallow(); return drop(false) }
    const item = event.target
    if (!item.matches?.(card)) return
    if (event.key === ' ') {
      event.preventDefault()
      if (lifted) return putDown(true)
      lifted = { item, from: item.parentElement, after: item.nextElementSibling }
      item.dataset.lifted = ''
      return say('Picked up. Arrow keys move it, Space puts it down, Escape puts it back')
    }
    if (!lifted) return
    if (event.key === 'Escape') { event.preventDefault(); putDown(false) }
    if (event.key.startsWith('Arrow')) { event.preventDefault(); step(event.key) }
  })
  document.addEventListener('focusout', (event) => { if (lifted?.item === event.target && !lifted.moving) putDown(true) })
  document.addEventListener('focusin', ({ target }) => { if (target.matches?.(card) && !target.hasAttribute('aria-roledescription')) target.setAttribute('aria-roledescription', 'card, press Space to move') })

  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('.kanban [data-move]')
    if (!button) return
    const item = button.closest(card)
    const board = item.closest('.kanban')
    const lists = listsOf(board)
    const [from, after] = [item.parentElement, item.nextElementSibling]
    const to = lists[lists.indexOf(from) + (button.dataset.move === 'back' ? -1 : 1)]
    if (!to) return
    glide(board, () => to.prepend(item))
    finish(item, from, after)
    button.focus({ preventScroll: true })
  })
}
