/* Small helpers */
export { toast } from '../ui-kit/ui-kit.js'
export const one = (selector, from = document) => from.querySelector(selector)
export const all = (selector, from = document) => [...from.querySelectorAll(selector)]
export const say = (selector, text, from) => { for (const node of all(selector, from)) node.textContent = text }

/* on('click', '[data-call]', (button, event) => …) also works for things added later. */
export const on = (type, selector, run) => document.addEventListener(type, (event) => {
  const node = event.target.closest?.(selector)
  if (node) run(node, event)
})

/* Next.js changes the page without loading it again. This runs once for every match, now and later. */
const starts = []
const known = new WeakMap()
const look = () => {
  for (const [selector, run] of starts) {
    for (const node of all(selector)) {
      const done = known.get(node) ?? known.set(node, new Set()).get(node)
      if (done.has(run)) continue
      done.add(run)
      run(node)
    }
  }
}
export const each = (selector, run) => { starts.push([selector, run]) }
export const begin = () => { look(); new MutationObserver(look).observe(document.body, { childList: true, subtree: true }) }
