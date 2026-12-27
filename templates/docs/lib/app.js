/*
  What the pages do in the browser. Everything is switched on by data attributes, so it works
  the same in Next.js, Astro and plain HTML. Search for "Your turn" to receive the feedback.
*/
import { clothSvg, draftSvg, nearest, upgrade, weave } from './heddle.js'
import { highlight, paint } from './highlight.js'
import { problemHtml } from './blocks.js'
import { all, begin, each, on, one, say, toast } from './tools.js'

const root = document.documentElement
const load = (key) => { try { return localStorage[key] } catch { return undefined } }
const save = (key, value) => { try { localStorage[key] = value } catch {} }
const copy = async (text, done) => { try { await navigator.clipboard.writeText(text); toast(done, { color: 'success' }) } catch { toast('Your browser did not allow copying.', { color: 'warning' }) } }

/* ---- Theme and brightness ---- */
document.addEventListener('toggle', () => {
  const dark = root.dataset.mode ? root.dataset.mode === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  const now = { theme: root.dataset.theme, mode: dark ? 'dark' : 'light' }
  for (const input of all('[data-pick] input')) input.checked = now[input.name] === input.value
}, true)
on('change', '[data-pick] input', ({ name, value }) => { root.dataset[name] = value; save(name, value) })

/* ---- Where you are. Every page has one h1, so this runs once per page. ---- */
const pathOf = (link) => link.pathname.replace(/(.)\/$/, '$1')
const mark = (link, on) => { if (on) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current') }
each('h1', () => {
  for (const link of all('[data-nav] a')) mark(link, pathOf(link) === pathOf(location))
  /* The last part of the address is enough for the main menu: /guides/color or guide-color.html */
  const here = pathOf(location).split('/').slice(-2).join('/')
  for (const link of all('[data-area]')) mark(link, new RegExp(`(^|/)${link.dataset.area.slice(1).replace(/s$/, '')}`).test(here))
  const current = one('.side a[aria-current]')
  if (current) { const box = current.closest('.side'); const far = current.offsetTop - box.clientHeight / 2; if (far > 0) box.scrollTop = far }
  const old = one('.docpage')?.dataset.major === '2'
  say('[data-version]', old ? '2.9' : '3.2')
  for (const link of all('[data-major][href]')) mark(link, link.dataset.major === (old ? '2' : '3'))
  if (/Mac|iPhone|iPad/.test(navigator.platform)) say('[data-shortcut-name]', '⌘ K')
})
on('click', '#pages a', () => one('#pages').close())

/* ---- Looms: a text and its cloth ---- */
const draw = (box) => {
  const code = one('[data-code]', box), note = one('[data-note]', box), place = one('[data-cloth]', box)
  const cloth = weave(code.value)
  const problem = cloth.problems[0] ?? cloth.warnings[0]
  one('[data-paint]', box).innerHTML = paint(code.value, [...cloth.problems, ...cloth.warnings].map((one) => one.line))
  note.hidden = !problem
  note.classList.toggle('mild', cloth.ok)
  note.innerHTML = problem ? problemHtml(problem, box.dataset.go) : ''
  code.setAttribute('aria-invalid', String(!cloth.ok))
  /* The last good cloth stays while you type. */
  place.classList.toggle('stale', !cloth.ok)
  if (cloth.ok) {
    place.innerHTML = box.dataset.view === 'draft' ? draftSvg(cloth) : clothSvg(cloth, { id: box.dataset.id, size: Number(box.dataset.size) })
    say('[data-fact=repeat]', `${cloth.repeat.wide} by ${cloth.repeat.tall}`, box)
    say('[data-fact=shafts]', cloth.shafts, box)
    say('[data-fact=float]', cloth.float === Infinity ? 'Never caught' : cloth.float, box)
    say('[data-fact=width]', `${(cloth.repeat.wide / cloth.sett).toFixed(2)} in`, box)
  }
  const reset = one('[data-reset]', box)
  if (reset) reset.hidden = code.value === code.defaultValue
  return cloth
}
on('input', '[data-code]', (code) => {
  const box = code.closest('[data-loom]')
  draw(box)
  const pick = one('[data-example]', box)
  if (pick) { pick.value = [...pick.options].find((option) => option.dataset.text === code.value)?.value ?? ''; keepInAddress(code.value) }
})
on('click', '[data-reset]', (button) => {
  const box = button.closest('[data-loom]'), code = one('[data-code]', box)
  code.value = code.defaultValue
  draw(box)
  code.focus()
})

/* ---- Playground. The text is kept in the address, so a link is a saved pattern. ---- */
const keepInAddress = (text) => { try { history.replaceState(history.state, '', `#${encodeURIComponent(text)}`) } catch {} }
const openAddress = (box) => {
  let text
  try { text = decodeURIComponent(location.hash.slice(1)) } catch {}
  if (!text) return
  const code = one('[data-code]', box)
  code.value = text
  draw(box)
  const pick = one('[data-example]', box)
  pick.value = [...pick.options].find((option) => option.dataset.text === text)?.value ?? ''
}
each('[data-playground]', openAddress)
addEventListener('hashchange', () => { const box = one('[data-playground]'); if (box) openAddress(box) })
on('change', '[data-example]', (pick) => {
  const text = pick.selectedOptions[0].dataset.text
  if (text === undefined) return
  const box = pick.closest('[data-loom]')
  one('[data-code]', box).value = text
  keepInAddress(text)
  draw(box)
})
on('change', '[data-playground] [name=view]', (input) => {
  const box = input.closest('[data-loom]')
  box.dataset.view = input.value
  one('[data-size-box]', box).style.visibility = input.value === 'draft' ? 'hidden' : ''
  draw(box)
})
on('input', '[data-size-pick]', (input) => { const box = input.closest('[data-loom]'); box.dataset.size = input.value; draw(box) })
on('click', '[data-share]', (button) => { keepInAddress(one('[data-code]', button.closest('[data-loom]')).value); copy(location.href, 'Link copied') })
on('click', '[data-download]', (button) => {
  const box = button.closest('[data-loom]')
  const cloth = weave(one('[data-code]', box).value)
  if (!cloth.ok) return toast('Fix the problem first, then download.', { color: 'warning' })
  /* A file has no theme, so the colors are written into it. */
  const probe = document.body.appendChild(document.createElement('i'))
  const real = (color) => { probe.style.color = color; const paper = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d'); paper.fillStyle = getComputedStyle(probe).color; paper.fillRect(0, 0, 1, 1); return `rgb(${[...paper.getImageData(0, 0, 1, 1).data].slice(0, 3).join(' ')})` }
  const colors = Object.fromEntries(Object.entries(cloth.yarns).map(([name, color]) => [name, real(color)]))
  probe.remove()
  const draft = box.dataset.view === 'draft'
  const style = `<style>.gap{fill:#38332f}.grid{fill:none;stroke:#999;stroke-width:.6}.mark{fill:#222}</style>`
  const picture = draft ? draftSvg({ ...cloth, yarns: colors }) : clothSvg({ ...cloth, yarns: colors }, { size: Number(box.dataset.size) }).replace('width="100%" height="100%" role', 'width="1200" height="800" role')
  const link = Object.assign(document.createElement('a'), { download: draft ? 'draft.svg' : 'cloth.svg', href: URL.createObjectURL(new Blob([picture.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace('>', `>${style}`)], { type: 'image/svg+xml' })) })
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
})

/* ---- Version 2 to version 3 ---- */
on('input', '[data-old]', (old) => { one('[data-new]', old.closest('[data-upgrade]')).innerHTML = highlight(upgrade(old.value), 'heddle') })

/* ---- Code: copy, and tabs that stay in step ---- */
on('click', '[data-copy]', (button) => copy(one('code', button.parentElement).textContent, 'Copied'))
on('click', '[data-copy-page]', (button) => copy(one('[data-markdown]', button.parentElement).content.textContent, 'Page copied as Markdown'))
let following = false
const follow = (name) => { following = true; for (const tab of all('[data-same]')) if (tab.dataset.same === name && tab.ariaSelected !== 'true') tab.click(); following = false }
on('click', '[data-same]', (tab) => {
  if (following) return
  const top = tab.getBoundingClientRect().top
  follow(tab.dataset.same)
  scrollBy({ top: tab.getBoundingClientRect().top - top, behavior: 'instant' })
  save('heddle-tab', tab.dataset.same)
})
each('.codetabs', () => { const name = load('heddle-tab'); if (name) follow(name) })

/* ---- Contents list ---- */
each('[data-contents]', (list) => {
  const links = all('a', list)
  const heads = links.map((link) => document.getElementById(link.hash.slice(1)))
  const move = () => {
    if (!list.isConnected) return removeEventListener('scroll', move)
    const end = innerHeight + scrollY >= root.scrollHeight - 4
    const here = end ? links.length - 1 : heads.findLastIndex((head) => head.getBoundingClientRect().top < 140)
    links.forEach((link, i) => { if (i === here) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current') })
  }
  addEventListener('scroll', move, { passive: true })
  move()
})
on('click', '.heading-link', (link) => copy(link.href, 'Link copied'))

/* ---- Did this page help? ---- */
/* Your turn: send the answer and the page to your server. */
const thank = (form, text) => { all('fieldset, [data-more]', form).forEach((part) => { part.hidden = true; part.style.display = 'none' }); say('[data-thanks]', text, form) }
on('click', '[data-answer]', (button) => {
  const form = button.closest('form')
  if (button.dataset.answer === 'yes') return thank(form, 'Good to hear. Thank you.')
  one('[data-more]', form).hidden = false
  one('textarea', form).focus()
})
on('submit', '[data-useful]', (form, event) => { event.preventDefault(); thank(form, 'Thank you. We will look at this page again.') })

/* ---- Filters: sample book and changelog ---- */
on('change', '[data-filter] input', (input) => {
  const list = document.getElementById(input.closest('[data-filter]').dataset.filter)
  for (const item of all('[data-kind]', list)) item.hidden = Boolean(input.value) && item.dataset.kind !== input.value
  for (const group of all('.release', list)) group.hidden = !one('[data-kind]:not([hidden])', group)
})

/* ---- Search. The index is loaded the first time somebody searches. ---- */
let index
const ready = (url) => (index ??= new Promise((done) => {
  if (window.searchIndex) return done(window.searchIndex)
  document.head.append(Object.assign(document.createElement('script'), { src: url, onload: () => done(window.searchIndex), onerror: () => { index = undefined; done([]) } }))
}))
const quote = (word) => word.replace(/[\\^$.*+?()[\]{}|/]/g, '\\$&')
const startOf = (word) => new RegExp(`${/^[\p{L}\p{N}]/u.test(word) ? '(?<![\\p{L}\\p{N}])' : ''}${quote(word)}`, 'iu')
const look = (list, asked) => {
  const words = asked.trim().split(/\s+/).filter(Boolean)
  if (!words.length) return { words, hits: [] }
  const score = (words) => list.map((entry) => {
    const whole = `${entry.page} ${entry.title} ${entry.text}`
    if (!words.every((word) => startOf(word).test(whole))) return [0]
    return [words.reduce((sum, word) => sum + (startOf(word).test(entry.title) ? 6 : 0) + (startOf(word).test(entry.page) ? (entry.id ? 3 : 12) : 0) + (entry.page.toLowerCase() === word.toLowerCase() && !entry.id ? 20 : 0) + 1, 0), entry]
  }).filter(([points]) => points).sort((a, b) => b[0] - a[0]).map(([, entry]) => entry)
  const hits = score(words)
  if (hits.length) return { words, hits }
  /* Nothing? Try the nearest words that are really in the docs. */
  const known = [...new Set(list.flatMap((entry) => `${entry.page} ${entry.title} ${entry.text}`.toLowerCase().match(/[a-z]{3,}/g) ?? []))]
  const mended = words.map((word) => (list.some((entry) => startOf(word).test(`${entry.page} ${entry.title} ${entry.text}`)) ? word : word.length > 3 ? nearest(word, known) ?? word : word))
  const second = score(mended)
  return { words: mended, hits: second, mended: second.length ? mended.join(' ') : undefined }
}
const lit = (text, words) => {
  const node = document.createDocumentFragment()
  let from = 0
  for (const hit of text.matchAll(new RegExp(words.map((word) => startOf(word).source).join('|'), 'giu'))) {
    node.append(text.slice(from, hit.index), Object.assign(document.createElement('mark'), { textContent: hit[0] }))
    from = hit.index + hit[0].length
  }
  node.append(text.slice(from))
  return node
}
const part = (text, words) => {
  const at = Math.max(0, text.search(startOf(words[0])))
  const from = at < 50 ? 0 : text.indexOf(' ', at - 40) + 1
  return `${from ? '… ' : ''}${text.slice(from, from + 150)}`
}
const make = (tag, ...inside) => { const node = document.createElement(tag); node.append(...inside); return node }
const address = (entry) => `${entry.url}${entry.id ? `#${entry.id}` : ''}`

/* The box that opens with Ctrl K. The kit moves the highlight and presses Enter. */
const fill = async (box) => {
  const input = one('[data-query]', box), list = one('[role=listbox]', box), empty = one('[data-empty]', box)
  const data = await ready(box.dataset.go)
  const { words, hits, mended } = look(data, input.value)
  const shown = input.value.trim() ? hits.slice(0, 12) : data.filter((entry) => !entry.id).slice(0, 7)
  for (const group of all('[role=group]', list)) group.remove()
  for (const area of [...new Set(shown.map((entry) => entry.area))]) {
    const group = make('div', ...shown.filter((entry) => entry.area === area).map((entry) => {
      const title = make('span', words.length ? lit(entry.title || entry.page, words) : entry.page)
      const link = make('a', title, make('small', entry.title ? `${entry.page}: ` : '', words.length ? lit(part(entry.text, words), words) : entry.text.slice(0, 100)))
      link.href = address(entry)
      link.role = 'option'
      link.id = `found-${shown.indexOf(entry)}`
      link.tabIndex = -1
      return link
    }))
    group.role = 'group'
    group.ariaLabel = mended ? `${area}, for “${mended}”` : area
    list.append(group)
  }
  empty.hidden = shown.length > 0
  empty.textContent = `Nothing found for “${input.value.trim()}”.`
  const first = one('[role=option]', list)
  if (first) { first.dataset.active = ''; input.setAttribute('aria-activedescendant', first.id) } else input.removeAttribute('aria-activedescendant')
}
on('input', 'dialog [data-query]', (input) => fill(input.closest('[data-search]')))
document.addEventListener('toggle', ({ target }) => { if (target.matches('dialog[data-search]') && target.open) fill(target) }, true)
on('click', '#search a', () => one('#search').close())

/* The search page */
const search = async (box) => {
  const input = one('[data-query]', box)
  const { words, hits, mended } = look(await ready(box.dataset.go), input.value)
  one('[data-results]', box).replaceChildren(...hits.slice(0, 40).map((entry) => {
    const link = make('a', make('b', lit(entry.title || entry.page, words)), make('p', entry.title ? `${entry.page}. ` : '', lit(part(entry.text, words), words)))
    link.href = address(entry)
    return make('li', link)
  }))
  say('[data-count]', !words.length ? '' : mended ? `Nothing for “${input.value.trim()}”. Showing ${hits.length} for “${mended}”.` : hits.length ? `${hits.length} ${hits.length === 1 ? 'place' : 'places'}` : `Nothing for “${input.value.trim()}”.`, box)
  one('[data-hint]', box).hidden = hits.length > 0
  const url = new URL(location.href)
  if (words.length) url.searchParams.set('q', input.value.trim()); else url.searchParams.delete('q')
  try { history.replaceState(history.state, '', url) } catch {}
}
each('main [data-query]', (input) => { input.value = new URLSearchParams(location.search).get('q') ?? ''; input.focus(); if (input.value) search(input.closest('[data-search]')) })
on('input', 'main [data-query]', (input) => search(input.closest('[data-search]')))
on('submit', '[data-search-form]', (form, event) => { event.preventDefault(); search(form.closest('[data-search]')) })

begin()
