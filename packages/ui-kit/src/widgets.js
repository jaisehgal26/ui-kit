/*
  Behavior for the components CSS cannot run alone. ui-kit.js starts it.
  Everything listens on the document, so markup added later works without setup.
*/
import { effects, startEffects } from './effects.js'
import { spin, wheels } from './wheels.js'
import { startKanban } from './kanban.js'

const cross = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"/></svg>'
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props)
  node.append(...children)
  return node
}
const button = (label, html, onclick) => {
  const node = el('button', { type: 'button', innerHTML: html, onclick })
  node.setAttribute('aria-label', label)
  return node
}
/* Sets a value the way typing would, so frameworks such as React notice. */
const setValue = (input, value) => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, value)
  for (const type of ['input', 'change']) input.dispatchEvent(new Event(type, { bubbles: true }))
}

/* ---- Combobox and command palette: one list, filtered and moved through from an input ---- */
let choosing = false
const listOf = (input) => document.getElementById(input.getAttribute('aria-controls'))
const optionsIn = (list) => [...list.querySelectorAll('[role=option]')].filter((o) => !o.disabled && !o.closest('[hidden]'))
const activate = (input, list, option) => {
  list.querySelector('[data-active]')?.removeAttribute('data-active')
  if (!option) return input.removeAttribute('aria-activedescendant')
  option.id ||= `${list.id}-${[...list.querySelectorAll('[role=option]')].indexOf(option)}`
  option.dataset.active = ''
  input.setAttribute('aria-activedescendant', option.id)
  option.scrollIntoView({ block: 'nearest' })
}
const filter = (list, query) => {
  const words = query.trim().toLowerCase().split(/\s+/)
  for (const option of list.querySelectorAll('[role=option]')) option.hidden = !words.every((w) => option.textContent.toLowerCase().includes(w))
  for (const group of list.querySelectorAll('[role=group]')) group.hidden = !group.querySelector('[role=option]:not([hidden])')
  const empty = list.querySelector('[data-empty]')
  if (empty) empty.hidden = Boolean(list.querySelector('[role=option]:not([hidden])'))
}
const openList = (input, query = '') => {
  const list = listOf(input)
  if (!list || input.disabled || input.readOnly) return
  filter(list, query)
  if (list.popover && !list.matches(':popover-open')) list.showPopover()
  input.setAttribute('aria-expanded', 'true')
  activate(input, list, query ? optionsIn(list)[0] : list.querySelector('[aria-selected=true]'))
}
const closeList = (input) => {
  const list = listOf(input)
  if (list?.popover && list.matches(':popover-open')) list.hidePopover()
  input.setAttribute('aria-expanded', 'false')
  if (list) activate(input, list)
}
const choose = (option) => {
  const list = option.closest('[role=listbox]')
  const input = option.closest('.combobox').querySelector('[role=combobox]')
  for (const other of list.querySelectorAll('[role=option]')) other.setAttribute('aria-selected', String(other === option))
  choosing = true
  setValue(input, option.dataset.value ?? option.textContent.trim())
  choosing = false
  closeList(input)
}
const comboKeys = (event, input) => {
  const list = listOf(input)
  if (!list || event.isComposing) return
  const inDialog = input.closest('.command')
  const isOpen = inDialog || input.getAttribute('aria-expanded') === 'true'
  const active = list.querySelector('[data-active]')
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    if (!isOpen) return openList(input)
    const options = optionsIn(list)
    if (!options.length) return
    const at = options.indexOf(active)
    const step = event.key === 'ArrowDown' ? 1 : -1
    activate(input, list, options[at < 0 && step < 0 ? options.length - 1 : (at + step + options.length) % options.length])
  } else if (event.key === 'Enter' && isOpen) {
    if (!active && !inDialog) return
    event.preventDefault()
    active?.click()
  } else if (event.key === 'Escape' && isOpen && !inDialog) {
    // Closes the list, not the dialog around it.
    event.preventDefault()
    closeList(input)
  }
}
const openCommand = (dialog) => {
  const input = dialog.querySelector('[role=combobox]')
  input.value = ''
  filter(listOf(input), '')
  activate(input, listOf(input), optionsIn(listOf(input))[0])
}

/* ---- Tags ---- */
const addTag = (input) => {
  const box = input.closest('.tags')
  const text = input.value.replace(/,/g, ' ').trim()
  if (!text) return
  const taken = [...box.querySelectorAll(':scope > span')].some((tag) => tag.dataset.tag?.toLowerCase() === text.toLowerCase())
  if (!taken) {
    const tag = el('span', {}, text, button(`Remove ${text}`, cross))
    tag.dataset.tag = text
    if (box.dataset.name) tag.append(el('input', { type: 'hidden', name: box.dataset.name, value: text }))
    input.before(tag)
  }
  setValue(input, '')
}

/* ---- Dropzone ---- */
const picked = new WeakMap()
const size = (bytes) => (bytes < 1e6 ? `${Math.max(1, Math.round(bytes / 1e3))} KB` : `${(bytes / 1e6).toFixed(1)} MB`)
const showFiles = (input) => {
  const zone = input.closest('.dropzone')
  let list = zone.querySelector(':scope > ul')
  if (!list) zone.append((list = el('ul')))
  list.replaceChildren(...[...input.files].map((file, index) => el('li', {},
    el('span', { textContent: file.name, title: file.name }),
    el('small', { textContent: size(file.size) }),
    button(`Remove ${file.name}`, cross, () => {
      const rest = new DataTransfer()
      for (const [i, other] of [...input.files].entries()) if (i !== index) rest.items.add(other)
      input.files = rest.files
      picked.set(input, [...rest.files])
      showFiles(input)
      input.focus()
    }),
  )))
}
const addFiles = (input) => {
  // Choosing again adds to the list instead of replacing it.
  if (input.multiple) {
    const all = new DataTransfer()
    const seen = new Set()
    for (const file of [...(picked.get(input) ?? []), ...input.files]) {
      const key = `${file.name}/${file.size}/${file.lastModified}`
      if (!seen.has(key)) all.items.add(file)
      seen.add(key)
    }
    input.files = all.files
  }
  picked.set(input, [...input.files])
  showFiles(input)
}

/* ---- Wizard ---- */
const goTo = (wizard, move) => {
  const panels = [...wizard.querySelectorAll(':scope > fieldset')]
  const at = panels.findIndex((panel) => !panel.hidden)
  const next = panels[at + move]
  if (!next) return
  if (move > 0) {
    const wrong = [...panels[at].elements].find((field) => !field.checkValidity())
    if (wrong) return wrong.reportValidity()
  }
  panels[at].hidden = true
  next.hidden = false
  const steps = wizard.querySelectorAll('.steps > li')
  steps.forEach((step, i) => (i === at + move ? step.setAttribute('aria-current', 'step') : step.removeAttribute('aria-current')))
  next.tabIndex = -1
  next.focus()
}

/* ---- Split pane ---- */
const resize = (bar, value) => {
  const min = Number(bar.getAttribute('aria-valuemin') ?? 15)
  const max = Number(bar.getAttribute('aria-valuemax') ?? 85)
  const at = Math.round(Math.min(max, Math.max(min, value)))
  bar.setAttribute('aria-valuenow', at)
  bar.parentElement.style.setProperty('--at', `${at}%`)
}
const drag = (event, bar) => {
  event.preventDefault()
  bar.focus()
  bar.setPointerCapture(event.pointerId)
  const move = ({ clientX, clientY }) => {
    const box = bar.parentElement.getBoundingClientRect()
    resize(bar, bar.parentElement.matches('.vertical') ? ((clientY - box.top) / box.height) * 100 : ((clientX - box.left) / box.width) * 100)
  }
  bar.addEventListener('pointermove', move)
  bar.addEventListener('lostpointercapture', () => bar.removeEventListener('pointermove', move), { once: true })
}

/* ---- Table toolbar ---- */
const rowsOf = (table) => [...table.tBodies[0].rows].filter((row) => !row.matches('[data-empty]'))
const toolbarFor = (table) => table.id && document.querySelector(`.toolbar[data-table="${CSS.escape(table.id)}"]`)
const filterTable = (toolbar) => {
  const table = document.getElementById(toolbar.dataset.table)
  if (!table) return
  const words = (toolbar.querySelector('[type=search]')?.value ?? '').trim().toLowerCase().split(/\s+/)
  const picks = [...toolbar.querySelectorAll('select[data-column]')].filter((s) => s.value)
  const rows = rowsOf(table)
  for (const row of rows) {
    const text = row.textContent.toLowerCase()
    row.hidden = !words.every((w) => text.includes(w)) || !picks.every((s) => row.cells[s.dataset.column - 1]?.textContent.trim() === s.value)
    // A row you cannot see must not stay selected.
    const box = row.querySelector('[type=checkbox]')
    if (row.hidden && box) box.checked = false
  }
  const empty = table.querySelector('tbody > [data-empty]')
  if (empty) empty.hidden = rows.some((row) => !row.hidden)
  countSelected(table)
}
const countSelected = (table) => {
  const boxes = rowsOf(table).filter((row) => !row.hidden).map((row) => row.querySelector('[type=checkbox]')).filter(Boolean)
  const count = boxes.filter((box) => box.checked).length
  for (const row of rowsOf(table)) row.setAttribute('aria-selected', String(Boolean(row.querySelector('[type=checkbox]')?.checked)))
  const every = table.tHead?.querySelector('[type=checkbox]')
  if (every) {
    every.checked = count > 0 && count === boxes.length
    every.indeterminate = count > 0 && count < boxes.length
  }
  const bar = toolbarFor(table)?.querySelector('[data-selected]')
  if (!bar) return
  bar.hidden = !count
  const label = bar.querySelector('[data-count]')
  if (label) label.textContent = count
}
const sortTable = (heading) => {
  const table = heading.closest('table')
  const column = heading.cellIndex
  const down = heading.getAttribute('aria-sort') === 'ascending'
  for (const other of heading.parentElement.cells) if (other.hasAttribute('aria-sort')) other.setAttribute('aria-sort', 'none')
  heading.setAttribute('aria-sort', down ? 'descending' : 'ascending')
  const compare = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' }).compare
  // data-sort on a cell gives the value to sort by, such as 4900 for "$4,900".
  const value = (row) => row.cells[column]?.dataset.sort ?? row.cells[column]?.textContent.trim() ?? ''
  const order = (a, b) => (value(a) !== '' && value(b) !== '' && !isNaN(value(a)) && !isNaN(value(b)) ? value(a) - value(b) : compare(value(a), value(b)))
  table.tBodies[0].append(...rowsOf(table).sort((a, b) => (down ? order(b, a) : order(a, b))))
}

/* ---- Calendar ---- */
const DAY = 864e5
const iso = (date) => date.toISOString().slice(0, 10)
const parse = (text) => (/^\d{4}-\d{2}-\d{2}$/.test(text ?? '') ? new Date(`${text}T00:00Z`) : null)
const addMonths = (date, n) => {
  const last = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + n + 1, 0)).getUTCDate()
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + n, Math.min(date.getUTCDate(), last)))
}
const firstDay = (locale) => {
  try {
    const info = new Intl.Locale(locale)
    return ((info.getWeekInfo?.() ?? info.weekInfo)?.firstDay ?? 7) % 7
  } catch { return 0 }
}
const arrow = (d) => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
const calendar = (root) => {
  const locale = root.closest('[lang]')?.lang || navigator.language
  const format = (options) => new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...options })
  const now = new Date()
  const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
  const [min, max] = [parse(root.dataset.min), parse(root.dataset.max)]
  const blocked = (date) => (min && date < min) || (max && date > max)
  let value = parse(root.dataset.value)
  let focus = value ?? (min > today ? min : max && max < today ? max : today)
  const hidden = root.dataset.name && el('input', { type: 'hidden', name: root.dataset.name, value: root.dataset.value ?? '' })

  const pick = (date) => {
    value = focus = date
    root.dataset.value = iso(date)
    if (hidden) hidden.value = iso(date)
    draw(true)
    // data-for fills in an input, and closes the panel the calendar sits in.
    const field = document.getElementById(root.dataset.for)
    if (field) {
      setValue(field, field.type === 'date' ? iso(date) : format({ dateStyle: 'medium' }).format(date))
      root.closest('[popover]')?.hidePopover()
      field.focus()
    }
    root.dispatchEvent(new CustomEvent('pick', { bubbles: true, detail: { value: iso(date) } }))
  }
  const turn = (n, label) => {
    focus = addMonths(focus, n)
    draw()
    root.querySelector(`[aria-label="${label}"]`).focus()
  }
  const draw = (keepFocus) => {
    const month = new Date(Date.UTC(focus.getUTCFullYear(), focus.getUTCMonth(), 1))
    const start = new Date(month - ((month.getUTCDay() - firstDay(locale) + 7) % 7) * DAY)
    const title = el('strong', { textContent: format({ month: 'long', year: 'numeric' }).format(month) })
    title.setAttribute('aria-live', 'polite')
    const head = el('tr')
    for (let i = 0; i < 7; i++) {
      const day = new Date(+start + i * DAY)
      const cell = el('th', { scope: 'col', textContent: format({ weekday: 'narrow' }).format(day) })
      cell.setAttribute('aria-label', format({ weekday: 'long' }).format(day))
      head.append(cell)
    }
    const body = el('tbody')
    for (let week = 0; week < 6; week++) {
      const row = el('tr')
      for (let i = 0; i < 7; i++) {
        const date = new Date(+start + (week * 7 + i) * DAY)
        const day = el('button', { type: 'button', textContent: date.getUTCDate(), disabled: Boolean(blocked(date)), tabIndex: +date === +focus ? 0 : -1, onclick: () => pick(date) })
        day.dataset.date = iso(date)
        day.setAttribute('aria-label', format({ dateStyle: 'full' }).format(date))
        if (+date === +today) day.setAttribute('aria-current', 'date')
        if (date.getUTCMonth() !== month.getUTCMonth()) day.dataset.outside = ''
        const cell = el('td', {}, day)
        cell.setAttribute('role', 'gridcell')
        cell.setAttribute('aria-selected', String(+date === +value && value !== null))
        row.append(cell)
      }
      body.append(row)
    }
    const table = el('table', {}, el('thead', {}, head), body)
    table.setAttribute('role', 'grid')
    table.setAttribute('aria-label', title.textContent)
    root.replaceChildren(
      el('header', {}, title, button('Previous month', arrow('m10 3.5-4.5 4.5 4.5 4.5'), () => turn(-1, 'Previous month')), button('Next month', arrow('m6 3.5 4.5 4.5-4.5 4.5'), () => turn(1, 'Next month'))),
      table,
      ...(hidden ? [hidden] : []),
    )
    if (keepFocus) root.querySelector(`[data-date="${iso(focus)}"]`)?.focus()
  }
  root.addEventListener('keydown', (event) => {
    if (!event.target.dataset.date) return
    const weekday = (focus.getUTCDay() - firstDay(locale) + 7) % 7
    const next = {
      ArrowLeft: () => new Date(+focus - DAY),
      ArrowRight: () => new Date(+focus + DAY),
      ArrowUp: () => new Date(+focus - 7 * DAY),
      ArrowDown: () => new Date(+focus + 7 * DAY),
      Home: () => new Date(+focus - weekday * DAY),
      End: () => new Date(+focus + (6 - weekday) * DAY),
      PageUp: () => addMonths(focus, event.shiftKey ? -12 : -1),
      PageDown: () => addMonths(focus, event.shiftKey ? 12 : 1),
    }[event.key]?.()
    if (!next) return
    event.preventDefault()
    focus = min && next < min ? min : max && next > max ? max : next
    draw(true)
  })
  draw()
}

/* ---- Countdown ---- */
const units = { days: 86400, hours: 3600, minutes: 60, seconds: 1 }
const countdown = (root) => {
  // data-until is a moment; data-seconds counts from when the page opened.
  const end = root.dataset.until ? Date.parse(root.dataset.until) : Date.now() + Number(root.dataset.seconds) * 1000
  if (Number.isNaN(end)) return
  const parts = Object.keys(units).map((unit) => [unit, root.querySelector(`[data-unit=${unit}]`)]).filter(([, node]) => node)
  const tick = () => {
    if (!root.isConnected) return clearInterval(timer)
    let left = Math.max(0, Math.round((end - Date.now()) / 1000))
    const finished = !left
    for (const [unit, node] of parts) {
      const text = String(Math.floor(left / units[unit])).padStart(2, '0')
      left %= units[unit]
      if (node.textContent === text) continue
      node.textContent = text
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) node.animate([{ opacity: 0, translate: '0 -0.4em' }, {}], { duration: 200, easing: 'ease-out' })
    }
    if (finished) {
      clearInterval(timer)
      root.dispatchEvent(new CustomEvent('finish', { bubbles: true }))
    }
  }
  const timer = setInterval(tick, 1000)
  tick()
}

/* Changes the page's colors in a circle that grows from the control */
const reveal = (box, change) => {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change()
  const root = document.documentElement
  const { left, top, width, height } = box.getBoundingClientRect()
  const [x, y] = [left + width / 2, top + height / 2]
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  root.dataset.revealing = ''
  const move = document.startViewTransition(change)
  move.ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 450, easing: 'cubic-bezier(0.25, 0.5, 0.3, 1)', pseudoElement: '::view-transition-new(root)' }), () => {})
  move.finished.finally(() => { delete root.dataset.revealing })
}

/* Theme pickers and day and night switches for the whole page show what the page shows, whoever changed it */
const placed = new WeakSet()
const follow = (box) => {
  if (box.dataset.for) return
  const { theme = 'wine', mode = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' } = document.documentElement.dataset
  for (const input of box.querySelectorAll('input')) input.checked = input.value === (['light', 'dark'].includes(input.value) ? mode : theme)
  /* The first time it is only put in place, so it does not slide on every page load. */
  if (!placed.has(box)) for (const move of box.getAnimations({ subtree: true })) if (move instanceof CSSTransition) move.finish()
  placed.add(box)
}
const looks = '.swatches, .daynight, .panels[data-theme-picker]'

export const startWidgets = () => {
  const on = (type, handler, options) => document.addEventListener(type, (event) => event.target.closest && handler(event, event.target), options)

  on('input', (event, target) => {
    if (target.matches('.combobox [role=combobox]') && !choosing) openList(target, target.value)
    if (target.matches('.command [role=combobox]')) {
      filter(listOf(target), target.value)
      activate(target, listOf(target), optionsIn(listOf(target))[0])
    }
    if (target.matches('.compare > input')) target.parentElement.style.setProperty('--at', `${((target.value - (target.min || 0)) / ((target.max || 100) - (target.min || 0))) * 100}%`)
    if (target.matches('.toolbar [type=search]')) filterTable(target.closest('.toolbar'))
    if (target.matches('.tags > input:not([type=hidden])') && target.value.includes(',')) addTag(target)
  })

  on('change', (event, target) => {
    if (target.matches('.dropzone input[type=file]')) addFiles(target)
    if (target.matches('.toolbar select[data-column]')) filterTable(target.closest('.toolbar'))
    const look = target.matches('input') && target.closest(looks)
    if (look) {
      const key = ['light', 'dark'].includes(target.value) ? 'mode' : 'theme'
      const area = document.getElementById(look.dataset.for) ?? document.documentElement
      const change = () => { area.dataset[key] = target.value }
      if ('reveal' in look.dataset && area === document.documentElement) reveal(look.matches('.panels') ? target.closest('label') : look, change)
      else change()
    }
    const table = target.matches('table [type=checkbox]') && target.closest('table')
    if (table && toolbarFor(table)) {
      if (target.closest('thead')) for (const row of rowsOf(table)) {
        const box = row.querySelector('[type=checkbox]')
        if (box && !row.hidden) box.checked = target.checked
      }
      countSelected(table)
    }
  })

  on('click', (event, target) => {
    const spinner = target.closest('[data-spin]')
    if (spinner) spin(document.getElementById(spinner.dataset.spin))

    const option = target.closest('[role=option]')
    if (option?.closest('.combobox')) choose(option)
    option?.closest('dialog.command')?.close()

    const combo = target.closest('.combobox [role=combobox]')
    if (combo) openList(combo)

    const remove = target.closest('.tags > span > button')
    if (remove) {
      const box = remove.closest('.tags')
      remove.parentElement.remove()
      box.querySelector(':scope > input:not([type=hidden])')?.focus()
    } else if (target.matches('.tags')) target.querySelector(':scope > input:not([type=hidden])')?.focus()

    const step = target.closest('.wizard [data-step]')
    if (step) goTo(step.closest('.wizard'), step.dataset.step === 'back' ? -1 : 1)

    const sort = target.closest('th > .sort')
    if (sort) sortTable(sort.parentElement)

    const clear = target.closest('.toolbar [data-clear]')
    if (clear) {
      const table = document.getElementById(clear.closest('.toolbar').dataset.table)
      for (const box of table.querySelectorAll('[type=checkbox]')) box.checked = false
      countSelected(table)
      table.querySelector('[type=checkbox]')?.focus()
    }
  })

  on('keydown', (event, target) => {
    if (target.matches('[role=combobox]')) comboKeys(event, target)
    if (target.matches('.tags > input:not([type=hidden])') && !event.isComposing) {
      if (event.key === 'Enter' && target.value.trim()) {
        event.preventDefault()
        addTag(target)
      }
      if (event.key === 'Backspace' && !target.value) target.previousElementSibling?.matches('span') && target.previousElementSibling.remove()
    }
    // Enter in an early step moves on instead of sending the form.
    if (event.key === 'Enter' && target.matches('.wizard input')) {
      const next = target.closest('fieldset')?.querySelector('[data-step=next]')
      if (next) {
        event.preventDefault()
        next.click()
      }
    }
    if (target.matches('.split > [role=separator]')) {
      const now = Number(target.getAttribute('aria-valuenow') ?? 50)
      const next = { ArrowLeft: now - 5, ArrowUp: now - 5, ArrowRight: now + 5, ArrowDown: now + 5, Home: 0, End: 100 }[event.key]
      if (next !== undefined) {
        event.preventDefault()
        resize(target, next)
      }
    }
  })
  document.addEventListener('keydown', (event) => {
    if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || !/^[a-z0-9]$/i.test(event.key)) return
    const dialog = document.querySelector(`dialog.command[data-shortcut="${event.key.toLowerCase()}"]`)
    if (!dialog) return
    event.preventDefault()
    dialog.open ? dialog.close() : dialog.showModal()
  })

  on('pointerdown', (event, target) => {
    if (target.closest('.combobox [role=listbox]')) event.preventDefault() // keeps the cursor in the input
    const bar = target.closest('.split > [role=separator]')
    if (bar) drag(event, bar)
  })
  on('mousedown', (event, target) => { if (target.closest('.combobox [role=listbox]')) event.preventDefault() })
  on('focusout', (event, target) => {
    if (target.matches('.combobox [role=combobox]')) closeList(target)
    if (target.matches('.tags > input:not([type=hidden])')) addTag(target)
  })
  on('toggle', (event, target) => { if (target.matches('dialog.command') && target.open) openCommand(target) }, true)

  for (const type of ['dragenter', 'dragleave', 'drop']) on(type, (event, target) => {
    if (target.matches('.dropzone input[type=file]')) target.parentElement.toggleAttribute('data-over', type === 'dragenter')
  })

  on('pointermove', (event, target) => {
    const tilt = event.pointerType === 'mouse' && target.closest('.tilt')
    if (!tilt) return
    const box = tilt.getBoundingClientRect()
    tilt.style.setProperty('--x', (((event.clientX - box.left) / box.width) * 2 - 1).toFixed(2))
    tilt.style.setProperty('--y', (((event.clientY - box.top) / box.height) * 2 - 1).toFixed(2))
  })
  on('pointerout', (event, target) => {
    const tilt = target.closest('.tilt')
    if (tilt && !tilt.contains(event.relatedTarget)) for (const name of ['--x', '--y']) tilt.style.removeProperty(name)
  })

  startKanban()
  startEffects()

  /* These draw themselves, so they are set up once each, whenever they appear. */
  const ready = new WeakSet()
  const setUp = (root) => {
    for (const [selector, run] of [['.calendar[data-calendar]', calendar], ['.countdown:is([data-until], [data-seconds])', countdown], [looks, follow], ['.wheels', wheels], ...effects]) {
      for (const node of [...(root.matches?.(selector) ? [root] : []), ...root.querySelectorAll(selector)]) {
        if (ready.has(node)) continue
        ready.add(node)
        run(node)
      }
    }
  }
  const begin = () => {
    setUp(document)
    new MutationObserver(() => document.querySelectorAll(looks).forEach(follow)).observe(document.documentElement, { attributeFilter: ['data-theme', 'data-mode'] })
    new MutationObserver((changes) => {
      for (const { addedNodes } of changes) for (const node of addedNodes) if (node.nodeType === 1) setUp(node)
    }).observe(document.documentElement, { childList: true, subtree: true }) // not the body, which some routers replace
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', begin)
  else begin()
}
