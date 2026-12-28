import '@jaisehgal26/ui-kit/ui-kit.js'

const all = (selector, from = document) => from.querySelectorAll(selector)

/* ui-kit.js changes the theme and brightness, this saves them. Preview frames follow through localStorage. */
const save = (key, value) => {
  try { localStorage[key] = value } catch {}
}

/* The builder: rebuild the sample whenever a choice changes */
const rebuild = (builder) => {
  const words = [...all('[data-word]', builder)].filter((el) => el.checked).map((el) => el.value)
  const classes = [builder.dataset.base, ...words].filter(Boolean).join(' ')
  const fill = (template) => template.replace('{class}', classes)
  builder.querySelector('[data-stage]').innerHTML = fill(builder.dataset.html)
  for (const pane of ['html', 'jsx']) builder.querySelector(`[data-pane=${pane}] code`).textContent = fill(builder.dataset[pane])
}

document.addEventListener('change', ({ target }) => {
  if (target.matches('[name^=choice-]')) save(target.name.slice(7), target.value)
  if (target.matches('[data-word]')) rebuild(target.closest('[data-builder]'))
  if (target.matches('[data-frame-page]')) {
    document.querySelector('[data-frame]').src = target.value
    document.querySelector('[data-frame-link]').href = target.value
  }
  if (target.matches('[data-width]')) document.querySelector('[data-frame]').style.width = target.value
})

document.addEventListener('click', async (event) => {
  // Sample links go nowhere.
  if (event.target.closest('[data-preview] a[href="#"]')) event.preventDefault()

  const button = event.target.closest('[data-copy]')
  if (!button) return
  const code = [...all('pre', button.closest('[data-code-block]'))].find((pre) => pre.offsetParent)
  try {
    await navigator.clipboard.writeText(code.textContent)
    button.textContent = 'Copied'
  } catch {
    getSelection().selectAllChildren(code)
    button.textContent = 'Press Ctrl+C'
  }
  setTimeout(() => (button.textContent = 'Copy'), 2000)
})
document.addEventListener('submit', (event) => {
  if (event.target.closest('[data-preview]') && event.target.method !== 'dialog') event.preventDefault()
})

/* Highlight the current section in "On this page" */
const toc = document.querySelector('[data-toc]')
if (toc) {
  const links = new Map([...all('a', toc)].map((a) => [a.hash.slice(1), a]))
  const seen = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue
      for (const link of links.values()) link.removeAttribute('aria-current')
      links.get(target.id).setAttribute('aria-current', 'true')
    }
  }, { rootMargin: '-90px 0px -80%' })
  for (const id of links.keys()) seen.observe(document.getElementById(id))
}

/* Long side lists open at the current page */
const current = document.querySelector('nav.sticky [aria-current=page]')
if (current) {
  const list = current.closest('nav')
  list.scrollTop = current.getBoundingClientRect().top - list.getBoundingClientRect().top - list.clientHeight / 2
}

/* Find a component or a chart by typing */
document.addEventListener('input', ({ target }) => {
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
  const status = document.querySelector('[data-finder-status]')
  status.textContent = found ? `${found} found` : 'Nothing matches. Try a shorter word.'
  document.querySelector('[data-finder-none]').hidden = found > 0
})

/* Each project in the gallery stays in its own theme, also when the page inside picks another */
for (const frame of all('[data-frame-theme]')) {
  const hold = () => {
    const root = frame.contentDocument?.documentElement
    if (!root || frame.contentWindow.location.href === 'about:blank') return
    const paint = () => { if (root.dataset.theme !== frame.dataset.frameTheme) root.dataset.theme = frame.dataset.frameTheme }
    paint()
    new frame.contentWindow.MutationObserver(paint).observe(root, { attributeFilter: ['data-theme'] })
  }
  frame.addEventListener('load', hold)
  hold()
}

/* Carat looks at the pointer, and hops when pressed or cut anew by a theme. */
const carats = all('[data-carat]')
if (carats.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const hop = (carat) => {
    carat.classList.add('hop')
    setTimeout(() => carat.classList.remove('hop'), 600)
  }
  let theme = document.documentElement.dataset.theme
  new MutationObserver(() => {
    if (theme === document.documentElement.dataset.theme) return
    theme = document.documentElement.dataset.theme
    carats.forEach(hop)
  }).observe(document.documentElement, { attributeFilter: ['data-theme'] })
  document.addEventListener('pointermove', ({ clientX, clientY }) => {
    for (const carat of carats) {
      const box = carat.getBoundingClientRect()
      const [x, y] = [clientX - box.left - box.width / 2, clientY - box.top - box.height / 2]
      const far = Math.max(120, Math.hypot(x, y))
      carat.style.setProperty('--look-x', (x / far).toFixed(2))
      carat.style.setProperty('--look-y', (y / far).toFixed(2))
    }
  }, { passive: true })
  document.addEventListener('click', ({ target }) => {
    const carat = target.closest('[data-carat], [data-say]')?.closest('[data-say]')?.querySelector('[data-carat]') ?? target.closest('[data-carat]')
    if (carat) hop(carat)
  })
}
