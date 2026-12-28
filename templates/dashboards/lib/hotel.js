import { dayName, days } from '../data/hotel.js'
import { all, on, one, say, toast } from './tools.js'

/* ---- Tonight ---- */
const windowOf = (room) => one(`.roomwindow:has([value="${room}"])`)
const show = (node) => {
  const { state, kind, guest, until, wish, why } = node.dataset
  say('[data-room-kind]', kind)
  say('[data-room-title]', `Room ${one('input', node).value}`)
  say('[data-room-guest]', { empty: 'Free tonight', closed: 'Closed' }[state] ?? guest)
  say('[data-room-text]', { in: `Here until ${until}. ${wish}`, coming: `Arrives today, leaves ${until}. ${wish}`, empty: 'Clean and ready for someone without a booking.', closed: `${why}.` }[state])
  const button = one('[data-room-action]')
  button.hidden = state === 'closed'
  button.textContent = { in: 'Check out', coming: 'Check in', empty: 'Give to a guest' }[state]
}
/* Your turn: save who came and who left. */
const set = (node, state) => {
  const room = one('input', node).value
  node.dataset.state = state
  one('input', node).setAttribute('aria-label', `Room ${room}, ${{ in: `lights on, ${node.dataset.guest}`, coming: `${node.dataset.guest} arrives today` }[state] ?? 'free'}`)
  if (state !== 'coming') one(`[data-arrival="${room}"]`)?.remove()
  say('[data-lit]', all('.roomwindow[data-state="in"]').length)
  say('[data-coming]', all('.roomwindow[data-state="coming"]').length)
  if (one('input', node).checked) show(node)
}
const act = (node) => {
  const { state, guest } = node.dataset
  if (state === 'in') { set(node, 'empty'); return toast(`${guest} checked out`, { action: { label: 'Undo', onClick: () => set(node, 'in') } }) }
  if (state === 'empty') Object.assign(node.dataset, { guest: 'Guest without a booking', until: dayName(3), wish: '' })
  const room = one('input', node).value
  const row = one(`[data-arrival="${room}"]`)
  const [list, next] = [row?.parentElement, row?.nextSibling]
  set(node, 'in')
  toast(`Room ${room}: the light is on`, { color: 'success', action: { label: 'Undo', onClick: () => { list?.insertBefore(row, next?.isConnected ? next : list.lastElementChild); set(node, state) } } })
}
on('change', '.roomwindow input', (input) => show(input.parentElement))
on('click', '[data-room-action]', () => act(one('.roomwindow:has(:checked)')))
on('click', '[data-check-in]', (button) => { const node = windowOf(button.dataset.checkIn); one('input', node).checked = true; act(node) })

/* ---- Stays ---- */
let open
const barsIn = (room) => all(`.plan-stay[data-room="${room}"]`)
const free = (room, from, nights, except) => from + nights <= days && !barsIn(room).some((bar) => bar !== except && Number(bar.dataset.from) < from + nights && Number(bar.dataset.from) + Number(bar.dataset.nights) > from)
/* A day someone stays cannot be chosen. One free day takes the Tab key. */
const cover = () => {
  for (const cell of all('.plan-day')) cell.disabled = 'past' in cell.dataset || !free(cell.dataset.room, Number(cell.dataset.day), 1)
  if (one('.plan-day[tabindex="0"]:enabled:not([hidden])')) return
  for (const cell of all('.plan-day[tabindex="0"]')) cell.tabIndex = -1
  const first = one('.plan-day:enabled:not([hidden])')
  if (first) first.tabIndex = 0
}
const place = (bar, from, nights) => {
  Object.assign(bar.dataset, { from, nights })
  bar.style.gridColumn = `${from + 2} / span ${nights}`
  bar.style.setProperty('--nights', nights)
}
const read = (bar) => {
  const [from, nights] = [Number(bar.dataset.from), Number(bar.dataset.nights)]
  say('#stay-title', bar.textContent)
  say('[data-stay-text]', `Room ${bar.dataset.room}, ${'cut' in bar.dataset ? 'here since before' : 'from'} ${dayName(from)}, ${from + nights >= days ? 'and stays past this plan' : `leaves ${dayName(from + nights)}`}.`)
  say('[data-stay-wish]', bar.dataset.wish ?? '')
}
on('click', '.plan-stay', (bar) => { open = bar; read(bar); one('#stay').showModal() })
on('click', '[data-stay-more]', () => {
  const [from, nights] = [Number(open.dataset.from), Number(open.dataset.nights) + 1]
  if (!free(open.dataset.room, from, nights, open)) return toast('The room is taken that night', { color: 'warning' })
  place(open, from, nights)
  cover()
  read(open)
  toast('One more night added', { color: 'success' })
})
on('click', '[data-stay-cancel]', () => {
  const [bar, next, name] = [open, open.nextSibling, open.textContent]
  const plan = bar.parentElement
  bar.remove()
  cover()
  one('#stay').close()
  one(`.plan-day[data-room="${bar.dataset.room}"][data-day="${bar.dataset.from}"]`)?.focus()
  toast(`Stay of ${name} canceled`, { action: { label: 'Undo', onClick: () => { plan.insertBefore(bar, next); cover() } } })
})
on('click', '.plan-day', (cell) => {
  open = cell
  say('[data-new-text]', `Room ${cell.dataset.room}, from ${dayName(Number(cell.dataset.day))}`)
  say('[data-new-hint]', 'How long they stay')
  one('#new-stay').showModal()
  one('[data-new-stay]').elements.guest.focus()
})
on('submit', '[data-new-stay]', (form, event) => {
  event.preventDefault()
  const nights = Number(form.elements.nights.value)
  const { room, day, floor } = open.dataset
  if (!free(room, Number(day), nights)) return say('[data-new-hint]', 'The room is taken before that, or the plan ends. Try fewer nights.')
  const bar = document.createElement('button')
  bar.type = 'button'
  bar.className = 'plan-stay'
  bar.textContent = form.elements.guest.value
  Object.assign(bar.dataset, { room, floor, wish: '' })
  bar.style.gridRow = open.style.gridRowStart
  place(bar, Number(day), nights)
  open.parentElement.append(bar)
  cover()
  form.reset()
  one('#new-stay').close()
  bar.focus()
  toast(`Room ${room} is booked`, { color: 'success' })
})
on('change', '[name="floor"]', (input) => { for (const node of all('[data-plan] [data-floor]')) node.hidden = !['All', node.dataset.floor].includes(input.value); cover() })

/* ---- Rooms ---- */
document.addEventListener('kanban-move', (event) => {
  if (!event.target.closest('[data-housekeeping]')) return
  setTimeout(() => say('[data-unready]', all('[data-housekeeping] > section:not(:last-child) li').length))
  if (event.detail.toName === 'Ready' && event.detail.fromName !== 'Ready') toast(`Room ${one('b', event.target).textContent} is ready`, { color: 'success' })
})
/* Arrow keys walk over the free days, so the plan takes one Tab stop. */
on('focusin', '[data-plan]', (plan, event) => { if (event.target.matches('.plan-day')) for (const cell of all('.plan-day[tabindex="0"]', plan)) if (cell !== event.target) cell.tabIndex = -1 })
on('keydown', '.plan-day', (cell, event) => {
  const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -days, ArrowDown: days }[event.key]
  if (!step) return
  event.preventDefault()
  const cells = all('.plan-day:not([hidden])')
  let at = cells.indexOf(cell) + step
  while (cells[at]?.disabled) at += step
  const next = cells[at]
  if (next) { next.tabIndex = 0; next.focus() }
})
