/*
  What the pages do beyond the kit and the chart readouts. Everything is one listener on the
  document, switched on by data attributes, so it works the same in Next.js and in plain HTML.
*/
import { toast } from '../ui-kit/ui-kit.js'
import { make } from './maker.js'

const root = document.documentElement
const all = (selector, from = document) => [...from.querySelectorAll(selector)]
const save = (key, value) => { try { localStorage[key] = value } catch {} }

/* Theme: mark the current choice in the picker */
const syncTheme = () => {
  const dark = root.dataset.mode ? root.dataset.mode === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  for (const input of all('[data-theme-pick] input')) input.checked = [root.dataset.theme, dark ? 'dark' : 'light'].includes(input.value)
}

/* Saves a table as a file that opens in Excel, Numbers and Google Sheets */
const saveTable = (table) => {
  const cell = (text) => `"${text.trim().replace(/\s+/g, ' ').replace(/^(?=[=+@-])/, "'").replaceAll('"', '""')}"`
  const rows = [...table.rows].map((row) => [...row.cells].filter((c) => !c.hasAttribute('data-skip')).map((c) => cell(c.textContent)).join(','))
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([`\uFEFF${rows.join('\r\n')}`], { type: 'text/csv' }))
  link.download = `${table.id.replace(/^numbers-|-table$/g, '')}.csv`
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  toast('Numbers downloaded', { color: 'success' })
}

const copy = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    toast('Copied. It needs the styles of UI Kit', { color: 'success' })
  } catch {
    toast('Your browser did not allow copying', { color: 'danger' })
  }
}

/* Make a chart */
const redraw = (form) => {
  const { numbers, kind, unit } = form.elements
  const out = document.getElementById('made')
  const result = make(numbers.value, kind.value, unit.value)
  const message = form.querySelector('[data-problem]')
  message.textContent = result.error ?? result.note ?? ''
  numbers.setAttribute('aria-invalid', String(Boolean(result.error)))
  if (result.error) return
  out.querySelector('[data-chart-box]').innerHTML = result.html
}

const clicks = {
  '[data-csv]': (button) => saveTable(document.getElementById(button.dataset.csv)),
  '[data-copy-chart]': (button) => {
    const box = button.closest('[data-plot]').querySelector('[data-chart-box]').cloneNode(true)
    for (const node of all('.chart-tip, .chart-cursor, .chart-pick', box)) node.remove()
    copy(box.innerHTML)
  },
  // Your turn: ask your server for the numbers again.
  '[data-again]': (button) => {
    button.disabled = true
    button.textContent = 'Trying again'
    setTimeout(() => { button.disabled = false; button.textContent = 'Try again'; toast('Still no answer. Try again in a minute', { color: 'danger' }) }, 900)
  },
  '[data-print]': () => print(),
  '[data-sample]': (button) => {
    const form = button.closest('form')
    form.elements.numbers.value = button.dataset.sample
    form.elements.kind.value = button.dataset.kind
    form.elements.unit.value = button.dataset.unit
    redraw(form)
  },
}

document.addEventListener('click', (event) => {
  for (const [selector, run] of Object.entries(clicks)) {
    const target = event.target.closest(selector)
    if (target) run(target)
  }
})
document.addEventListener('input', (event) => {
  const form = event.target.closest('[data-maker]')
  if (form) redraw(form)
})
document.addEventListener('submit', (event) => { if (event.target.matches('[data-maker]')) event.preventDefault() })
document.addEventListener('change', ({ target }) => { if (target.closest('[data-theme-pick]')) save(['light', 'dark'].includes(target.value) ? 'mode' : 'theme', target.value) })
document.addEventListener('toggle', syncTheme, true)

/* Right now. Your turn: replace the made-up number with one from your server. */
setInterval(() => {
  if (document.hidden) return
  for (const box of all('[data-live]')) {
    const bars = all('.spark-bars i', box)
    const values = bars.map((bar) => Number(bar.dataset.n ?? (parseFloat(bar.style.height) / 100) * Number(box.dataset.live)))
    const next = Math.round(Math.min(78, Math.max(30, values.at(-1) + (Math.random() - 0.5) * 14)))
    values.push(next)
    values.shift()
    const max = Math.max(...values)
    bars.forEach((bar, i) => { bar.dataset.n = values[i]; bar.style.height = `${(values[i] / max) * 100}%` })
    box.dataset.live = max
    box.querySelector('[data-live-now]').textContent = next
  }
}, 4000)

/* Another tab changed the theme */
addEventListener('storage', () => {
  root.dataset.theme = localStorage.theme ?? 'amethyst'
  if (localStorage.mode) root.dataset.mode = localStorage.mode
})
