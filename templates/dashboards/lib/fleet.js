import { at, vans } from '../data/fleet.js'
import { all, clock, each, on, one, say, still, toast } from './tools.js'

/* ---- Map ---- */
let held = still()
const drawHold = (button) => { button.ariaPressed = String(held); one('span', button).textContent = held ? 'Move the vans' : 'Hold the map' }
/* Your turn: replace this drive with the positions your vans send. */
each('[data-citymap]', (map) => {
  const places = vans.map((van) => ({ van, node: one(`[data-van="${van.id}"]`, map), share: van.done / van.all }))
  let last = performance.now()
  const move = (time) => {
    if (!map.isConnected) return
    const passed = Math.min(100, time - last)
    last = time
    if (!held) {
      for (const place of places) {
        place.share += passed * 0.0000022
        if (place.share > 1) place.share = 0
        place.node.setAttribute('transform', `translate(${at(place.van.route, place.share).map((n) => n.toFixed(1)).join(' ')})`)
      }
    }
    requestAnimationFrame(move)
  }
  requestAnimationFrame(move)
})
each('[data-hold]', drawHold)
on('click', '[data-hold]', (button) => { held = !held; drawHold(button) })
on('change', '[data-pick-van]', (input) => {
  for (const node of all('[data-citymap] :is([data-route], [data-van])')) node.toggleAttribute('data-on', (node.dataset.route ?? node.dataset.van) === input.value)
  const van = one(`[data-citymap] [data-van="${input.value}"]`)
  van.parentElement.append(van)
  say('[data-next-driver]', input.dataset.driver)
  say('[data-next-name]', input.dataset.next)
  say('[data-next-eta]', input.dataset.eta)
  one('[data-see-van]').hidden = input.value !== '4'
})
on('click', '[data-citymap] [data-van]', (van) => one(`[data-pick-van][value="${van.dataset.van}"]`).click())
on('click', '[data-quick]', (button) => { button.form.elements.text.value = button.textContent; button.form.elements.text.focus() })
on('submit', '[data-message]', (form, event) => {
  event.preventDefault()
  form.reset()
  one('#message').close()
  toast(`Sent to ${one('[data-pick-van]:checked').dataset.driver}`, { color: 'success' })
})

/* ---- Routes ---- */
let from
const numbers = (row) => ({ left: Number(row.dataset.left), back: Number(row.dataset.back) + Number(row.dataset.over) })
const change = (row, stops) => {
  const { left } = numbers(row)
  row.dataset.left = left + stops
  let [back, over] = [Number(row.dataset.back), Number(row.dataset.over) + stops / 3]
  if (over < 0) { back += over; over = 0 }
  Object.assign(row.dataset, { back, over })
  row.toggleAttribute('data-late', over > 0.01)
  const [span, more] = all('.span', row)
  const start = parseFloat(span.style.left)
  const end = ((back - 7) / 11) * 100
  span.style.width = `${end - start}%`
  more.style.left = `${end}%`
  more.style.width = `${(over / 11) * 100}%`
  const marks = all('i:not([data-done])', row)
  if (stops < 0) for (const mark of marks.slice(stops)) mark.remove()
  else for (let i = 0; i < stops; i++) one('.dayroute', row).append(document.createElement('i'))
  const rest = all('i:not([data-done])', row)
  rest.forEach((mark, i) => { mark.style.left = `${((13.48 + ((back + over - 13.9) * i) / rest.length - 7) / 11) * 100}%` })
  one('[data-back-text]', row).textContent = `Back ${clock(back + over)}`
  one('[data-left-text]', row).textContent = `${left + stops} left`
}
const filter = () => { const only = one('[data-only-late]')?.checked; for (const row of all('[data-van-row]')) row.hidden = only && !row.hasAttribute('data-late') }
on('click', '[data-give]', (button) => {
  from = button.closest('[data-van-row]')
  const form = one('[data-give-form]')
  say('#give-title', `Move stops of van ${from.dataset.vanRow}`)
  for (const option of form.elements.to.options) option.disabled = option.value === from.dataset.vanRow
  /* The van that is back first */
  form.elements.to.value = all('[data-van-row]').filter((row) => row !== from).sort((a, b) => numbers(a).back - numbers(b).back)[0].dataset.vanRow
  form.elements.count.max = from.dataset.left
  one('#give').showModal()
})
on('submit', '[data-give-form]', (form, event) => {
  event.preventDefault()
  const count = Number(form.elements.count.value)
  const to = one(`[data-van-row="${form.elements.to.value}"]`)
  const shift = (sign) => {
    change(from, -count * sign)
    change(to, count * sign)
    say('[data-last-back]', clock(Math.max(...all('[data-van-row]').map((row) => numbers(row).back))))
    filter()
  }
  shift(1)
  one('#give').close()
  toast(`${count} ${count === 1 ? 'stop' : 'stops'} moved to van ${to.dataset.vanRow}`, { color: 'success', action: { label: 'Undo', onClick: () => shift(-1) } })
})
on('change', '[data-only-late]', filter)

/* ---- Van ---- */
on('click', '[data-delivered]', (button) => {
  const stop = button.closest('li')
  const box = one(`[data-box="${stop.dataset.stop}"]`)
  const next = stop.nextElementSibling
  box.setAttribute('data-gone', '')
  setTimeout(() => box.remove(), 500)
  stop.remove()
  one('[data-delivered]', next)?.focus()
  say('[data-van-done]', Number(one('[data-van-done]').textContent) + 1)
  toast(`Stop ${stop.dataset.stop} delivered`, { color: 'success' })
})
