/*
  What the pages do beyond the kit. Everything is switched on by data attributes, so it works
  the same in Next.js and in plain HTML.
*/
import { setChart } from '../ui-kit/charts.js'
import { toast } from '../ui-kit/ui-kit.js'

const root = document.documentElement
const all = (selector, from = document) => [...from.querySelectorAll(selector)]
const save = (key, value) => { try { localStorage[key] = value } catch {} }
const load = (key) => { try { return localStorage[key] } catch { return undefined } }
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const make = (tag, className, text) => { const node = document.createElement(tag); if (className) node.className = className; if (text) node.textContent = text; return node }

/* Theme: mark the current choice in the picker */
const syncTheme = () => {
  const dark = root.dataset.mode ? root.dataset.mode === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  for (const input of all('[data-theme-pick] input')) input.checked = [root.dataset.theme, dark ? 'dark' : 'light'].includes(input.value)
}
document.addEventListener('toggle', syncTheme, true)

/* The call sheet: asks one person after the other until someone says yes */
const queues = new WeakMap()
const wait = (ms) => new Promise((done) => setTimeout(done, calm.matches ? 0 : ms))
const first = (name) => name.split(' ')[0]
const later = (start, minutes) => {
  const [, h, m] = start.match(/(\d+):(\d+)/)
  const at = Number(h) * 60 + Number(m) + minutes
  return `${Math.floor(at / 60) % 12 || 12}:${String(at % 60).padStart(2, '0')} pm`
}
const say = (thread, text, note, who) => {
  const line = make('div', `chat${who ? '' : ' mine primary'}`)
  if (who) { const face = make('span', 'avatar', who.split(' ').map((part) => part[0]).join('')); face.role = 'img'; face.ariaLabel = who; line.append(face) }
  line.append(make('p', '', text), make('small', '', note))
  thread.append(line)
  thread.scrollTo({ top: thread.scrollHeight, behavior: calm.matches ? 'auto' : 'smooth' })
  return line
}
const count = (sheet) => {
  const rows = all('[data-shift]', sheet)
  sheet.querySelector('[data-count]').textContent = `${rows.filter((row) => row.dataset.state !== 'open').length} of ${rows.length} shifts covered`
}
const play = async (sheet, shift, start) => {
  const row = sheet.querySelector(`[data-shift="${shift.id}"]`)
  const thread = sheet.querySelector('[data-thread]')
  const run = sheet.dataset.run
  const stale = () => sheet.dataset.run !== run
  let minutes = Number(sheet.dataset.minutes ?? 0)
  thread.querySelector('[data-hint]')?.remove()
  const began = minutes
  for (const [name, takes, answer, yes] of shift.asks) {
    say(thread, `Hi ${first(name)}, can you take ${shift.job.toLowerCase()} tonight, ${shift.from} to ${shift.to}? It pays $${shift.pay}.`, `To ${name}, ${later(start, minutes)}`)
    await wait(1500)
    if (stale()) return
    minutes += takes
    say(thread, answer, later(start, minutes), name)
    await wait(900)
    if (stale()) return
    if (!yes) continue
    row.dataset.state = 'covered'
    row.querySelector('[data-name]').textContent = name
    row.querySelector('[data-cancel]').replaceWith(make('span', 'text-sm text-muted', `in ${minutes - began} min`))
    say(thread, `Great, you are on the sheet. ${row.dataset.was} knows.`, `To ${name}, ${later(start, minutes)}`)
    count(sheet)
  }
  sheet.dataset.minutes = minutes + 1
  await wait(700)
}
const cancel = (button) => {
  const sheet = button.closest('[data-sheet]')
  const { start, shifts } = JSON.parse(sheet.dataset.sheet)
  const row = button.closest('[data-shift]')
  if (row.dataset.state !== 'set') return
  sheet.untouched ??= sheet.querySelector('ol').innerHTML
  sheet.dataset.run ??= '0'
  sheet.dataset.touched = ''
  const name = row.querySelector('[data-name]')
  row.dataset.was = first(name.textContent)
  row.dataset.state = 'open'
  name.textContent = 'Asking around'
  // Not "disabled", so the keyboard does not lose its place.
  button.setAttribute('aria-disabled', 'true')
  if (document.activeElement === button) sheet.querySelector('[data-thread]').focus({ preventScroll: true })
  button.classList.add('invisible')
  sheet.querySelector('[data-reset]').hidden = false
  count(sheet)
  const shift = shifts.find((s) => s.id === row.dataset.shift)
  const run = sheet.dataset.run
  queues.set(sheet, (queues.get(sheet) ?? Promise.resolve()).then(() => (sheet.dataset.run === run ? play(sheet, shift, start) : undefined)))
}
const reset = (button) => {
  const sheet = button.closest('[data-sheet]')
  sheet.dataset.run = Number(sheet.dataset.run) + 1
  delete sheet.dataset.minutes
  sheet.querySelector('ol').innerHTML = sheet.untouched
  sheet.querySelector('[data-thread]').replaceChildren(Object.assign(make('p', 'm-auto max-w-[24ch] text-center text-muted', 'Press “Can’t come” beside a name to see who gets asked.')))
  sheet.querySelector('[data-thread]').firstChild.dataset.hint = ''
  queues.delete(sheet)
  count(sheet)
  sheet.querySelector('[data-cancel]').focus()
  button.hidden = true
}
/* Shows it once by itself, unless you were faster or prefer no motion */
const introduce = (sheet) => {
  if (calm.matches) return
  const seen = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return
    seen.disconnect()
    setTimeout(() => { if (sheet.isConnected && !('touched' in sheet.dataset)) cancel(sheet.querySelector('[data-shift="grill"] [data-cancel]')) }, 1600)
  }, { threshold: 0.4 })
  seen.observe(sheet)
}

/* Who is asked first */
const reorder = (input) => {
  const box = input.closest('[data-order]')
  const list = box.querySelector('ol')
  const people = all('li', list).map((row) => [row, JSON.parse(row.dataset.person)])
  const sort = () => people.sort((a, b) => a[1][input.value] - b[1][input.value]).forEach(([row, person], i) => {
    row.querySelector('[data-rank]').textContent = i + 1
    row.querySelector('[data-why]').textContent = person.text[input.value]
    list.append(row)
  })
  if (document.startViewTransition && !calm.matches) document.startViewTransition(sort)
  else sort()
}

/* What an empty shift costs. Your turn: change the sums here. */
const money = (n) => `$${Math.round(n).toLocaleString('en-US')}`
const reckon = (form) => {
  const v = (name) => Number(form.elements[name].value)
  const hours = (v('missed') * v('minutes')) / 60
  const less = (v('missed') * 2) / 60
  const show = { hours: Math.max(1, Math.round(hours)), saved: Math.round((hours - less) * 12), cost: money(hours * v('wage') * 12), missed: v('missed'), minutes: v('minutes'), wage: `$${v('wage')}` }
  for (const [name, value] of Object.entries(show)) for (const node of all(`[data-out="${name}"]`)) node.textContent = value
  const chart = document.querySelector('[data-chart-cost] .chart')
  if (chart) setChart(chart, { label: `By hand ${Math.round(hours)} hours a month, with Understudy ${less.toFixed(1)}`, legend: false, unit: 'h', rows: [{ name: 'By phone, one call at a time', value: Math.round(hours * 10) / 10, color: 'muted' }, { name: 'With Understudy', value: Math.round(less * 10) / 10, color: 1 }] })
}

/* Shows only what matches: customers by kind, jobs by team */
const filter = (form) => {
  const list = document.getElementById(form.dataset.filter)
  const value = new FormData(form).get('kind') ?? ''
  let left = 0
  for (const item of all('[data-kind]', list)) { item.hidden = Boolean(value) && item.dataset.kind !== value; left += !item.hidden }
  const status = document.querySelector(`[data-left="${form.dataset.filter}"]`)
  if (status) status.textContent = `${left} ${left === 1 ? status.dataset.one : status.dataset.many}`
}

const vote = (button) => {
  const on = button.getAttribute('aria-pressed') !== 'true'
  button.setAttribute('aria-pressed', String(on))
  const number = button.querySelector('[data-votes]')
  number.textContent = Number(number.textContent) + (on ? 1 : -1)
  save(`vote-${button.dataset.vote}`, on ? 'yes' : '')
}

/* Things that start by themselves. Next.js changes the page without loading it again, so this looks after each change. */
const known = new WeakSet()
const start = () => {
  for (const node of all('[data-sheet][data-auto], [data-vote]')) {
    if (known.has(node)) continue
    known.add(node)
    if ('sheet' in node.dataset) introduce(node)
    else if (load(`vote-${node.dataset.vote}`)) vote(node)
  }
}
start()
new MutationObserver(start).observe(document.body, { childList: true, subtree: true })

document.addEventListener('click', ({ target }) => {
  const button = target.closest('button')
  if (!button) return
  if ('cancel' in button.dataset) cancel(button)
  if ('reset' in button.dataset) reset(button)
  if ('vote' in button.dataset) vote(button)
  if ('copy' in button.dataset) navigator.clipboard.writeText(button.dataset.copy).then(() => toast('Copied', { color: 'success' }), () => toast('Your browser did not allow copying', { color: 'danger' }))
})
document.addEventListener('input', ({ target }) => { const form = target.closest('[data-reckon]'); if (form) reckon(form) })
document.addEventListener('change', ({ target }) => {
  if (target.closest('[data-theme-pick]')) save(['light', 'dark'].includes(target.value) ? 'mode' : 'theme', target.value)
  if (target.closest('[data-order]')) reorder(target)
  if (target.closest('[data-filter]')) filter(target.closest('[data-filter]'))
  if (target.closest('[data-pay]')) for (const node of all('[data-month]')) node.textContent = target.value === 'year' ? node.dataset.year : node.dataset.month
})
document.addEventListener('reset', ({ target }) => { if (target.matches('[data-filter]')) setTimeout(() => filter(target)) })

/* Forms. Your turn: send the answers to your server here, then show the message. */
document.addEventListener('submit', (event) => {
  const form = event.target
  if (!form.matches('[data-form]')) return
  event.preventDefault()
  const sent = form.parentElement.querySelector('[data-sent]')
  for (const node of all('[data-say]', sent)) node.textContent = new FormData(form).get(node.dataset.say)
  form.hidden = true
  sent.hidden = false
  sent.focus()
})

/* Another tab changed the theme */
addEventListener('storage', () => {
  root.dataset.theme = load('theme') ?? 'emerald'
  if (load('mode')) root.dataset.mode = load('mode')
})
