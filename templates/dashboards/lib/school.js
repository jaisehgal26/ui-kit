import { bands, spread, states } from '../data/school.js'
import { setChart } from '../ui-kit/charts.js'
import { mean } from './mean.js'
import { all, on, one, say, still, toast } from './tools.js'

/* ---- Register ---- */
const seats = () => all('[data-seat]')
const sit = (seat, state) => {
  seat.dataset.state = state
  const word = state[0].toUpperCase() + state.slice(1)
  one('small', seat).textContent = word
  seat.setAttribute('aria-label', `${one('b', seat).textContent}, ${state}`)
}
const count = () => say('[data-here-count]', seats().filter((seat) => seat.dataset.state !== 'away').length)
on('click', '[data-seat]', (seat) => {
  sit(seat, states[(states.indexOf(seat.dataset.state) + 1) % 3])
  count()
  say('[data-register-say]', seat.getAttribute('aria-label'))
})
on('click', '[data-all-here]', () => {
  const before = seats().map((seat) => seat.dataset.state)
  for (const seat of seats()) sit(seat, 'here')
  count()
  toast('Everyone is here', { action: { label: 'Undo', onClick: () => { seats().forEach((seat, i) => sit(seat, before[i])); count() } } })
})
/* Your turn: send the register to your school system. */
on('click', '[data-save-register]', () => {
  const of = (state) => seats().filter((seat) => seat.dataset.state === state).length
  toast(`Register saved: ${of('late')} late, ${of('away')} away`, { color: 'success' })
})
on('click', '[data-pick-pupil]', async (button) => {
  const here = seats().filter((seat) => seat.dataset.state !== 'away')
  if (!here.length) return
  button.disabled = true
  const light = (seat) => { for (const node of all('[data-picked]')) node.removeAttribute('data-picked'); seat.setAttribute('data-picked', '') }
  const any = () => here[Math.floor(Math.random() * here.length)]
  for (let i = 0; i < (still() ? 0 : 12); i++) { light(any()); await new Promise((done) => setTimeout(done, 50 + i * 14)) }
  const chosen = any()
  light(chosen)
  say('[data-register-say]', `${one('b', chosen).textContent} was picked`)
  button.disabled = false
  setTimeout(() => chosen.removeAttribute('data-picked'), 5000)
})

/* ---- Marks ---- */
on('input', '[data-mark]', (input) => {
  const good = input.validity.valid
  input.setAttribute('aria-invalid', String(!good))
  if (!good) return
  const value = input.value === '' ? null : Number(input.value)
  input.style.setProperty('--mark', value ?? 0)
  input.toggleAttribute('data-low', value !== null && value < 50)
  input.toggleAttribute('data-none', value === null)
  const rows = all('[data-pupil]').map((row) => ({ row, name: one('th', row).firstChild.textContent, mark: mean(all('[data-mark]', row).map((node) => (node.value === '' ? null : Number(node.value)))) }))
  for (const { row, mark } of rows) one('[data-pupil-average]', row).textContent = Math.round(mark)
  say('[data-class-average]', Math.round(mean(rows.map((row) => row.mark))))
  say('[data-missing-count]', all('[data-mark]').filter((node) => node.value === '').length)
  setChart(one('[data-spread] [data-chart]'), { label: 'Pupils by average mark', labels: bands, series: [{ name: 'Pupils', values: spread(rows.map((row) => row.mark)) }], numbers: true, legend: false, height: '12rem' })
  one('[data-help]').replaceChildren(...rows.filter((row) => row.mark < 50).map(({ name, mark }) => {
    const item = document.createElement('li')
    item.className = 'flex justify-between'
    for (const text of [name, Math.round(mark)]) item.append(Object.assign(document.createElement('span'), { textContent: text }))
    return item
  }))
})
on('keydown', '[data-mark]', (input, event) => {
  const step = { Enter: 1, ArrowDown: 1, ArrowUp: -1 }[event.key]
  if (!step) return
  event.preventDefault()
  const column = all(`[data-mark][data-task="${input.dataset.task}"]`)
  const next = column[column.indexOf(input) + step]
  next?.focus()
  next?.select()
})

/* ---- Week ---- */
let open
on('click', '[data-lesson]', (lesson) => {
  open = lesson
  const form = one('[data-lesson-form]')
  say('#lesson-title', one('b', lesson).textContent)
  say('[data-lesson-when]', lesson.dataset.when)
  form.elements.topic.value = one('[data-topic]', lesson).textContent
  form.elements.plan.value = lesson.dataset.plan
  one('#lesson').showModal()
})
on('submit', '[data-lesson-form]', (form, event) => {
  event.preventDefault()
  open.dataset.plan = form.elements.plan.value.trim()
  one('[data-topic]', open).textContent = form.elements.topic.value
  one('[data-lesson-note]', open).textContent = open.dataset.plan || 'No plan yet'
  say('[data-unplanned]', all('[data-lesson][data-plan=""]').length)
  one('#lesson').close()
  toast('Plan saved', { color: 'success' })
})
