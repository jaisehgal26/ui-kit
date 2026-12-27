import '@jaisehgal26/ui-kit/ui-kit.js'

const root = document.documentElement
const all = (selector, from = document) => from.querySelectorAll(selector)

/* Theme and brightness: saved, and shared with preview frames through localStorage */
const sync = () => {
  for (const key of ['theme', 'mode']) for (const input of all(`[name=choice-${key}]`)) input.checked = input.value === root.dataset[key]
}
const choose = (key, value) => {
  root.dataset[key] = value
  try { localStorage[key] = value } catch {}
  sync()
}
addEventListener('storage', sync)
sync()

/* The builder: rebuild the sample whenever a choice changes */
const rebuild = (builder) => {
  const words = [...all('[data-word]', builder)].filter((el) => el.type !== 'checkbox' || el.checked).map((el) => el.value)
  const classes = [builder.dataset.base, ...words].filter(Boolean).join(' ')
  const fill = (template) => template.replace('{class}', classes)
  builder.querySelector('[data-stage]').innerHTML = fill(builder.dataset.html)
  for (const pane of ['html', 'jsx']) builder.querySelector(`[data-pane=${pane}] code`).textContent = fill(builder.dataset[pane])
}

document.addEventListener('change', ({ target }) => {
  if (target.matches('[name^=choice-]')) choose(target.name.slice(7), target.value)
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
