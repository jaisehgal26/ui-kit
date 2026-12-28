/*
  Optional. The components are plain CSS; this file only adds:
  - arrow keys and panel switching for role="tablist" tabs
  - modal and drawer buttons in browsers without the command attribute
  - toast('Saved', { color: 'success' }), and <button data-toast="Saved">
  - calendar, combobox, command, tags, dropzone, wizard, split, toolbar, countdown,
    compare, tilt, swatches, panels and daynight (see widgets.js)
  - wheels, by scroll, drag, flick and keyboard (see wheels.js), and spin(element)
  - spotlight, magnet, marquee, tally, scratch and confetti (see effects.js), and confetti(element)
  - kanban, with drag, touch and keyboard (see kanban.js)
  Import it once: import '@jaisehgal26/ui-kit/ui-kit.js'
*/
import { startWidgets } from './widgets.js'
export { confetti } from './effects.js'
export { spin } from './wheels.js'

const select = (tab) => {
  for (const other of tab.closest('[role=tablist]').querySelectorAll('[role=tab]')) {
    const on = other === tab
    other.setAttribute('aria-selected', on)
    other.tabIndex = on ? 0 : -1
    const panel = document.getElementById(other.getAttribute('aria-controls'))
    if (panel) panel.hidden = !on
  }
}

/*
  Shows a message in the corner and returns a function that closes it.
  color:    any color word, such as 'success'
  action:   { label: 'Undo', onClick() {} }
  duration: milliseconds, or 0 to stay until closed. 'danger' stays by default.
*/
export function toast(message, { color = '', action, duration = color === 'danger' ? 0 : 5000 } = {}) {
  let region = document.querySelector('.toasts')
  const isNew = !region
  if (isNew) {
    region = document.createElement('div')
    region.className = 'toasts'
    region.setAttribute('role', 'status')
    region.setAttribute('popover', 'manual')
    document.body.append(region)
  }
  // The top layer keeps messages above an open modal. Opening again moves them over a newer one.
  if (region.popover && region.showPopover) {
    if (document.querySelector('dialog[open]') && region.matches(':popover-open')) region.hidePopover()
    if (!region.matches(':popover-open')) region.showPopover()
  }

  const item = document.createElement('div')
  item.className = `toast ${color}`.trim()
  const text = document.createElement('div')
  text.textContent = message
  item.append(text)

  let timer
  const close = () => {
    clearTimeout(timer)
    item.remove()
  }
  const wait = () => {
    clearTimeout(timer)
    if (duration) timer = setTimeout(close, duration)
  }
  if (action) {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = action.label
    button.onclick = () => {
      close()
      action.onClick?.()
    }
    item.append(button)
  }
  const dismiss = document.createElement('button')
  dismiss.type = 'button'
  dismiss.setAttribute('aria-label', 'Close')
  dismiss.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><path d="m4 4 8 8M12 4l-8 8"/></svg>'
  dismiss.onclick = close
  item.append(dismiss)

  // Reading or using a message pauses its timer.
  for (const type of ['pointerenter', 'focusin']) item.addEventListener(type, () => clearTimeout(timer))
  for (const type of ['pointerleave', 'focusout']) item.addEventListener(type, wait)

  // Screen readers only announce changes to a region they already know about.
  timer = setTimeout(() => {
    region.append(item)
    wait()
  }, isNew ? 100 : 0)
  return close
}

const start = () => {
  document.addEventListener('click', (event) => {
    const tab = event.target.closest?.('.tab[role=tab]')
    if (tab) select(tab)
    const button = event.target.closest?.('[data-toast]')
    if (button) toast(button.dataset.toast, { color: button.dataset.toastColor })
  })

  document.addEventListener('keydown', (event) => {
    const tab = event.target.closest?.('.tab[role=tab]')
    if (!tab) return
    const tabs = [...tab.closest('[role=tablist]').querySelectorAll('[role=tab]:not(:disabled)')]
    const at = tabs.indexOf(tab)
    const next = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    const target = tabs[(next + tabs.length) % tabs.length]
    select(target)
    target.focus()
  })

  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    document.addEventListener('click', (event) => {
      const button = event.target.closest?.('button[commandfor]')
      const dialog = button && document.getElementById(button.getAttribute('commandfor'))
      if (!dialog) return
      if (button.getAttribute('command') === 'show-modal') dialog.showModal?.()
      if (button.getAttribute('command') === 'close') dialog.close?.()
    })
  }
}

// Safe to import on a server, and only ever wires the page once.
if (typeof document !== 'undefined' && !globalThis.__uiKit) {
  globalThis.__uiKit = true
  start()
  startWidgets()
}
