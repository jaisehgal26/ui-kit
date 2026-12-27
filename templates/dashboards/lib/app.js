/*
  What the dashboards do beyond the kit. Each has its own file, so you can delete the ones you do not use.
  There is no server: search for "Your turn" to find where to call yours.
*/
import { desks } from '../data/desks.js'
import { all, begin, each, on } from './tools.js'
import './clinic.js'
import './hotel.js'
import './fleet.js'
import './money.js'
import './school.js'
import './energy.js'

/* ---- Theme: each dashboard starts with its own and remembers yours ---- */
const root = document.documentElement
const save = (key, value) => { try { localStorage[key] = value } catch {} }
const load = (key) => { try { return localStorage[key] } catch { return undefined } }
const here = () => desks.find((desk) => document.querySelector(`main[data-desk="${desk.id}"]`)) ?? { id: 'start', theme: 'royal' }
const dress = () => {
  const desk = here()
  root.dataset.theme = load(`theme-${desk.id}`) ?? desk.theme
  const mode = load(`mode-${desk.id}`) ?? desk.mode ?? load('mode')
  if (mode) root.dataset.mode = mode
  else delete root.dataset.mode
}
const sync = () => {
  const dark = root.dataset.mode ? root.dataset.mode === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  for (const input of all('[data-theme-pick] input')) input.checked = [root.dataset.theme, dark ? 'dark' : 'light'].includes(input.value)
}
each('main[data-desk]', dress)
document.addEventListener('toggle', sync, true)
on('change', '[data-theme-pick] input', (input) => save(`${input.name}-${here().id}`, input.value))
addEventListener('storage', dress)

begin()
