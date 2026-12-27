import { now } from '../data/clinic.js'
import { all, clock, copyOf, on, one, say, toast } from './tools.js'

/* ---- Today: booked, waiting, with the doctor, seen ---- */
const steps = {
  booked: { next: 'waiting', button: 'Arrived', text: 'Not here yet' },
  waiting: { next: 'room', button: 'Call in', text: 'In the waiting room' },
  room: { next: 'done', button: 'Finished', text: 'With the doctor' },
  done: { text: 'Seen and gone' },
}
const keyOf = (visit) => `${visit.dataset.room}-${visit.dataset.at}`
const nameOf = (visit) => one('b', visit).textContent
let open

const recount = () => {
  const waiting = all('[data-visit][data-state="waiting"]')
  say('[data-waiting-count]', waiting.length)
  say('[data-longest]', Math.max(0, ...waiting.map((visit) => Math.round((now - visit.dataset.came) * 60))))
  say('[data-done-count]', all('[data-visit][data-state="done"]').length)
}
/* Your turn: tell your server about each step. */
const advance = (visit) => {
  const state = steps[visit.dataset.state].next
  if (state === 'room') {
    const busy = one(`[data-visit][data-state="room"][data-room="${visit.dataset.room}"]`)
    if (busy) return toast(`${nameOf(busy)} is still in the room. Finish that visit first.`, { color: 'warning' })
    one(`[data-waiting] [data-for="${keyOf(visit)}"]`)?.remove()
    toast(`${nameOf(visit)}, please come in`)
  }
  if (state === 'waiting') {
    visit.dataset.came = now
    const row = copyOf('#waiting-row')
    row.dataset.for = keyOf(visit)
    one('[data-wait-name]', row).textContent = nameOf(visit)
    const column = [...visit.parentElement.querySelectorAll('h3')][Number(visit.style.gridColumnStart) - 2]
    one('[data-wait-room]', row).textContent = `${column.textContent}, ${clock(visit.dataset.at)}`
    one('[data-waiting] > :last-child').before(row)
  }
  visit.dataset.state = state
  recount()
}
on('click', '[data-visit]', (visit) => {
  open = visit
  const [name, reason] = [...visit.children].map((node) => node.textContent)
  if (visit.dataset.state === 'free') {
    say('[data-book-time]', `Today at ${clock(visit.dataset.at)}`)
    one('#book').showModal()
    one('#book input').focus()
    return
  }
  const step = steps[visit.dataset.state]
  say('#visit-title', name)
  say('[data-visit-reason]', reason)
  say('[data-visit-time]', clock(visit.dataset.at))
  say('[data-visit-state]', step.text)
  const button = one('[data-visit-next]')
  button.hidden = !step.next
  button.textContent = step.button
  one('#visit').showModal()
})
on('click', '[data-visit-next]', () => { one('#visit').close(); advance(open) })
on('click', '[data-call]', (button) => {
  const key = button.closest('li').dataset.for
  advance(all('[data-visit]').find((visit) => keyOf(visit) === key))
})
on('submit', '[data-book]', (form, event) => {
  event.preventDefault()
  open.dataset.state = 'booked'
  open.children[0].textContent = form.elements.name.value
  open.children[1].textContent = form.elements.reason.value
  form.reset()
  one('#book').close()
  toast(`Booked for ${clock(open.dataset.at)}`, { color: 'success' })
})

/* ---- Results: read one, go to the next ---- */
const choose = (tab) => {
  for (const other of all('[role=tab]', tab.parentElement)) {
    const here = other === tab
    other.ariaSelected = String(here)
    other.tabIndex = here ? 0 : -1
    one(`#${other.getAttribute('aria-controls')}`).hidden = !here
  }
}
on('click', '[data-results] [role=tab]', choose)
on('keydown', '[data-results] [role=tab]', (tab, event) => {
  const next = { ArrowDown: tab.nextElementSibling, ArrowUp: tab.previousElementSibling }[event.key]
  if (!next) return
  event.preventDefault()
  choose(next)
  next.focus()
})
on('submit', '[data-signoff]', (form, event) => {
  event.preventDefault()
  const panel = form.closest('[role=tabpanel]')
  const tab = one(`[aria-controls="${panel.id}"]`)
  const next = tab.nextElementSibling ?? tab.previousElementSibling
  toast(`${event.submitter.value}: ${one('b', tab).textContent}`, { color: 'success' })
  tab.remove()
  panel.hidden = true
  say('[data-results-count]', all('[data-results] [role=tab]').length)
  if (next) { choose(next); next.focus() } else one('[data-results-empty]').classList.remove('hidden')
})

/* ---- Record ---- */
on('submit', '[data-note]', (form, event) => {
  event.preventDefault()
  const item = one('[data-notes] li').cloneNode(true)
  item.children[0].textContent = 'Just now, you'
  item.children[1].textContent = form.elements.note.value
  one('[data-notes]').prepend(item)
  form.reset()
  toast('Note added', { color: 'success' })
})
on('click', '[data-renew]', (button) => {
  button.disabled = true
  button.textContent = 'Sent'
  toast(`${one('b', button.closest('li')).textContent} sent to the pharmacy`, { color: 'success' })
})
