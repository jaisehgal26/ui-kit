'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const all = (selector, from = document) => from.querySelectorAll(selector)

/* ui-kit.js changes the theme and brightness, this saves them. Preview frames follow through localStorage. */
const save = (key, value) => {
  try { localStorage[key] = value } catch {}
}

/* Saving also recolors the preview frames, so the big panels save after the new colors have spread, or on leaving */
let later
const saveNow = () => { if (later) { clearTimeout(later.timer); save('theme', later.theme); later = undefined } }
const saveSoon = (theme) => {
  clearTimeout(later?.timer)
  later = { theme, timer: setTimeout(saveNow, 600) }
}

/* The builder: rebuild the sample whenever a choice changes */
const rebuild = (builder) => {
  const words = [...all('[data-word]', builder)].filter((el) => el.checked).map((el) => el.value)
  const classes = [builder.dataset.base, ...words].filter(Boolean).join(' ')
  const fill = (template) => template.replace('{class}', classes)
  builder.querySelector('[data-stage]').innerHTML = fill(builder.dataset.html)
  for (const pane of ['html', 'jsx']) builder.querySelector(`[data-pane=${pane}] code`).textContent = fill(builder.dataset[pane])
}

const change = ({ target }) => {
  if (target.matches('[name^=choice-]')) {
    saveNow()
    save(target.name.slice(7), target.value)
  }
  if (target.matches('[name=home-theme]')) saveSoon(target.value)
  if (target.matches('[data-word]')) rebuild(target.closest('[data-builder]'))
  if (target.matches('[data-frame-page]')) {
    document.querySelector('[data-frame]').src = target.value
    document.querySelector('[data-frame-link]').href = target.value
  }
  if (target.matches('[data-width]')) document.querySelector('[data-frame]').style.width = target.value
}

/* Find a component or a chart by typing */
const find = ({ target }) => {
  if (!target.matches('[data-finder]')) return
  const words = target.value.toLowerCase().split(/\s+/).filter(Boolean)
  let found = 0
  for (const group of all('[data-find-group]')) {
    let here = 0
    for (const tile of all('[data-find]', group)) {
      tile.hidden = !words.every((word) => tile.dataset.find.includes(word))
      if (!tile.hidden) here++
    }
    group.hidden = !here
    found += here
  }
  document.querySelector('[data-finder-status]').textContent = found ? `${found} found` : 'Nothing matches. Try a shorter word.'
  document.querySelector('[data-finder-none]').hidden = found > 0
}

const copy = async (button) => {
  const code = [...all('pre', button.closest('[data-code-block]'))].find((pre) => pre.offsetParent)
  try {
    await navigator.clipboard.writeText(code.textContent)
    button.textContent = 'Copied'
  } catch {
    getSelection().selectAllChildren(code)
    button.textContent = 'Press Ctrl+C'
  }
  setTimeout(() => (button.textContent = 'Copy'), 2000)
}

/* Carat looks at the pointer, and hops when pressed or cut anew by a theme. */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const hop = (carat) => {
  if (calm()) return
  carat.classList.add('hop')
  setTimeout(() => carat.classList.remove('hop'), 600)
}
const look = ({ clientX, clientY }) => {
  if (calm()) return
  for (const carat of all('[data-carat]')) {
    const box = carat.getBoundingClientRect()
    const [x, y] = [clientX - box.left - box.width / 2, clientY - box.top - box.height / 2]
    const far = Math.max(120, Math.hypot(x, y))
    carat.style.setProperty('--look-x', (x / far).toFixed(2))
    carat.style.setProperty('--look-y', (y / far).toFixed(2))
  }
}

const click = (event) => {
  // Sample links go nowhere.
  if (event.target.closest('[data-preview] a[href="#"]')) event.preventDefault()
  const button = event.target.closest('[data-copy]')
  if (button) copy(button)
  const carat = event.target.closest('[data-say]')?.querySelector('[data-carat]') ?? event.target.closest('[data-carat]')
  if (carat) hop(carat)
}
const submit = (event) => {
  if (event.target.closest('[data-preview]') && event.target.method !== 'dialog') event.preventDefault()
}

/* Each project in the gallery stays in its own theme, also when the page inside picks another */
const hold = (frame) => {
  const root = frame.contentDocument?.documentElement
  if (!root || frame.contentWindow.location.href === 'about:blank') return
  const paint = () => { if (root.dataset.theme !== frame.dataset.frameTheme) root.dataset.theme = frame.dataset.frameTheme }
  paint()
  // The page inside would switch to the visitor's theme and straight back, which is slow.
  frame.contentWindow.addEventListener('storage', (event) => { if (event.key?.endsWith('theme')) event.stopImmediatePropagation() }, true)
  new frame.contentWindow.MutationObserver(paint).observe(root, { attributeFilter: ['data-theme'] })
}

/* What the pages do, on top of the kit. It sits in the layout, so it runs once and also serves pages opened later. */
export default function Behavior() {
  const path = usePathname()

  useEffect(() => {
    // After React has taken over the page, because the kit draws calendars and wheels into it.
    import('@jaisehgal26/ui-kit/ui-kit.js')
    const stop = new AbortController()
    for (const [type, run] of Object.entries({ change, input: find, click, submit, pointermove: look })) document.addEventListener(type, run, { signal: stop.signal, passive: type === 'pointermove' })
    addEventListener('pagehide', saveNow, { signal: stop.signal })
    const root = document.documentElement
    let { theme } = root.dataset
    const watch = new MutationObserver(() => {
      if (theme === root.dataset.theme) return
      theme = root.dataset.theme
      all('[data-carat]').forEach(hop)
    })
    watch.observe(root, { attributeFilter: ['data-theme'] })
    return () => { stop.abort(); watch.disconnect() }
  }, [])

  useEffect(() => {
    const stop = new AbortController()
    for (const frame of all('[data-frame-theme]')) {
      frame.addEventListener('load', () => hold(frame), { signal: stop.signal })
      hold(frame)
    }
    return () => stop.abort()
  }, [path])

  return null
}
