/*
  What the pages do in the browser. Everything is switched on by data attributes, so it works
  the same in Next.js, Astro and plain HTML. Search for "Your turn" to connect your newsletter.
*/
import { crickets } from '../data/sounds.js'
import { drawingOf } from './draw.js'
import { play, stop } from './play.js'
import { all, begin, each, on, one, say, toast } from './tools.js'

const root = document.documentElement
const load = (key) => { try { return localStorage[key] } catch { return undefined } }
const save = (key, value) => { try { localStorage[key] = value } catch {} }

/* ---- Theme, brightness, text size ---- */
document.addEventListener('toggle', () => {
  const dark = root.dataset.mode ? root.dataset.mode === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  const now = { theme: root.dataset.theme, mode: dark ? 'dark' : 'light', text: root.dataset.text ?? 'normal' }
  for (const input of all('[data-pick] input')) input.checked = now[input.name] === input.value
}, true)
on('change', '[data-pick] input', ({ name, value }) => { root.dataset[name] = value; save(name, value) })

/* ---- Links to the page you are on. Every page has one h1, so this runs once per page. ---- */
const path = (link) => link.pathname.replace(/(.)\/$/, '$1')
each('h1', () => {
  stop()
  for (const link of all('[data-nav] a')) {
    if (path(link) === path(location)) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  }
})

/* ---- Sounds ---- */
const show = (figure, on) => {
  figure.toggleAttribute('data-playing', on)
  const button = one('[data-play]', figure)
  button.ariaPressed = String(on)
  if (!on) figure.style.setProperty('--at', 0)
}
const listen = (figure) => new Promise((done) => {
  const box = figure.closest('[data-crickets]')
  const sound = box ? cricketsIn(box) : figure.dataset.sound
  let share = 0
  play(sound, { step: (now) => { share = now; figure.style.setProperty('--at', now.toFixed(4)) }, done: () => { show(figure, false); done(share > 0.97) } })
  show(figure, true)
})
on('click', '.sound', (figure) => { if (figure.hasAttribute('data-playing')) stop(); else listen(figure) })
on('click', '[data-play-all]', async (button) => {
  if (button.textContent === 'Stop') return stop()
  button.textContent = 'Stop'
  for (const figure of all('[data-archive-list] > li:not([hidden]) .sound')) {
    figure.scrollIntoView({ block: 'nearest' })
    if (!(await listen(figure))) break
  }
  button.textContent = 'Play them all'
})
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') stop() })

/* ---- The cricket thermometer ---- */
const cricketsIn = (box) => ({ length: 6, events: crickets(((Number(one('[data-warmth]', box).value) - 40) * 60) / 14, 5.8) })
on('input', '[data-warmth]', (input) => {
  const box = input.closest('[data-crickets]')
  say('[data-degrees]', `${input.value} °F`, box)
  say('[data-chirps]', `${input.value - 40} chirps in 14 seconds`, box)
  one('.picture path', box).setAttribute('d', drawingOf(cricketsIn(box)).tone)
  input.setAttribute('aria-valuetext', `${input.value} degrees, ${input.value - 40} chirps in 14 seconds`)
})
on('change', '[data-warmth]', (input) => listen(one('.sound', input.closest('[data-crickets]'))))

/* ---- The article ---- */
on('click', '[data-note]', (button) => { button.ariaExpanded = String(button.ariaExpanded !== 'true') })
on('click', '[data-copy-link]', async () => {
  try { await navigator.clipboard.writeText(location.href.split('#')[0]); toast('Link copied', { color: 'success' }) } catch { toast('Your browser did not allow copying. The address bar has the link.', { color: 'warning' }) }
})
each('[data-read]', (track) => {
  const body = one('[data-body]')
  const links = all('[data-contents] a')
  const heads = links.map((link) => document.getElementById(link.hash.slice(1)))
  const move = () => {
    if (!track.isConnected) return removeEventListener('scroll', move)
    const { top, height } = body.getBoundingClientRect()
    track.style.setProperty('--read', Math.max(0, Math.min(1, (innerHeight * 0.6 - top) / height)).toFixed(4))
    const here = heads.findLastIndex((head) => head.getBoundingClientRect().top < innerHeight * 0.3)
    links.forEach((link, i) => { if (i === here) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current') })
  }
  addEventListener('scroll', move, { passive: true })
  move()
})

/* ---- Saved articles ---- */
const saved = () => { try { return JSON.parse(load('earshot-saved') ?? '[]') } catch { return [] } }
const drawSaved = () => {
  const list = saved()
  for (const button of all('[data-save]')) { const on = list.includes(button.dataset.save); button.ariaPressed = String(on); button.ariaLabel = on ? 'Remove from saved' : 'Save for later' }
  for (const row of all('[data-saved-list] > li')) row.hidden = !list.includes(row.dataset.post)
  for (const empty of all('[data-saved-empty]')) empty.hidden = list.length > 0
}
const keep = (list) => { save('earshot-saved', JSON.stringify(list)); drawSaved() }
each('[data-save]', () => queueMicrotask(drawSaved))
on('click', '[data-save]', (button) => {
  const before = saved(), slug = button.dataset.save, had = before.includes(slug)
  keep(had ? before.filter((one) => one !== slug) : [...before, slug])
  toast(had ? 'Removed from saved' : 'Saved for later', { action: { label: 'Undo', onClick: () => keep(before) } })
})

/* ---- Archive ---- */
on('change', '[data-archive]', (form) => {
  stop()
  const { topic, sort } = Object.fromEntries(new FormData(form))
  const list = one('[data-archive-list]')
  const rows = all('li', list)
  const by = { newest: (a, b) => (a.dataset.date < b.dataset.date ? 1 : -1), oldest: (a, b) => (a.dataset.date > b.dataset.date ? 1 : -1), longest: (a, b) => b.dataset.long - a.dataset.long, shortest: (a, b) => a.dataset.long - b.dataset.long }
  list.append(...rows.sort(by[sort]))
  for (const row of rows) row.hidden = Boolean(topic) && row.dataset.topic !== topic
  const left = rows.filter((row) => !row.hidden)
  say('[data-archive-count]', `${left.length} sounds`)
  say('[data-archive-time]', `${left.reduce((sum, row) => sum + Number(row.dataset.long), 0)} seconds`)
})

/* ---- Search ---- */
/* A word matches from its start, so "ice" does not find "voice". */
const starting = (word) => new RegExp(`(?<![\\p{L}\\p{N}])${word.replace(/[\\^$.*+?()[\]{}|/]/g, '\\$&')}`, 'iu')
const mark = (node, text, words) => {
  node.replaceChildren()
  let from = 0
  for (const hit of text.matchAll(new RegExp(words.map((word) => starting(word).source).join('|'), 'giu'))) {
    node.append(text.slice(from, hit.index), Object.assign(document.createElement('mark'), { textContent: hit[0] }))
    from = hit.index + hit[0].length
  }
  node.append(text.slice(from))
}
const find = (asked) => {
  const words = asked.trim().split(/\s+/).filter((word) => word.length > 1)
  let count = 0
  const page = one('[data-search]')
  const rows = all('[data-post]', page).map((row) => {
    row.first ??= { title: one('[data-title]', row).textContent, summary: one('[data-summary]', row).textContent }
    const { title, summary } = row.first
    const text = row.dataset.text
    const whole = `${title} ${summary} ${text}`
    row.hidden = !words.length || !words.every((word) => starting(word).test(whole))
    if (!row.hidden) {
      count++
      const spot = text.search(starting(words[0]))
      const from = spot < 80 ? 0 : text.indexOf(' ', spot - 70) + 1
      const inside = words.some((word) => starting(word).test(summary)) || spot < 0
      mark(one('[data-title]', row), title, words)
      mark(one('[data-summary]', row), inside ? summary : `${from ? '… ' : ''}${text.slice(from, from + 170).replace(/\s\S*$/, '')} …`, words)
    }
    return [row, words.reduce((sum, word) => sum + (starting(word).test(title) ? 10 : 0) + whole.split(starting(word)).length - 1, 0)]
  })
  rows[0][0].parentElement.append(...rows.sort((a, b) => b[1] - a[1]).map(([row]) => row))
  say('[data-search-count]', !words.length ? '' : count ? `${count} ${count === 1 ? 'article' : 'articles'}` : `Nothing with “${asked.trim()}”. Try a shorter word.`)
  one('[data-search-ideas]').hidden = count > 0
  const url = new URL(location.href)
  if (words.length) url.searchParams.set('q', asked.trim())
  else url.searchParams.delete('q')
  try { history.replaceState(history.state, '', url) } catch {}
}
each('[data-search-box]', (box) => { box.value = new URLSearchParams(location.search).get('q') ?? ''; box.focus(); if (box.value) find(box.value) })
on('input', '[data-search-box]', (box) => find(box.value))
on('submit', '[data-search-form]', (form, event) => { event.preventDefault(); find(form.elements.q.value) })
on('click', '[data-idea]', (button) => { const box = one('[data-search-box]'); box.value = button.textContent; find(box.value); box.focus() })
document.addEventListener('keydown', (event) => { if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.target.closest('input, textarea, select, [contenteditable]')) { event.preventDefault(); const box = one('[data-search-box]'); if (box) box.focus(); else one('header a[aria-label="Search"]')?.click() } })

/* ---- Newsletter ---- */
/* Your turn: send the address to your newsletter service, then show the message. */
on('submit', '[data-signup]', (form, event) => {
  event.preventDefault()
  const note = document.createElement('div')
  note.className = 'grid gap-1'
  note.tabIndex = -1
  note.role = 'status'
  const line = (className, textContent) => note.append(Object.assign(document.createElement('p'), { className, textContent }))
  line('text-xl font-semibold', 'Check your email')
  line('text-muted', `We sent a link to ${form.elements.email.value}. Open it and you are on the list.`)
  form.replaceChildren(note)
  note.focus()
})

begin()
