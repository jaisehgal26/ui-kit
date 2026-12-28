/* Rolls the wheels: scroll, drag, flick, click a word or use the arrow keys. They go round without an end. ui-kit.js starts it. */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const known = new WeakMap()
let pageScrolled = 0
const notePageScroll = () => { pageScrolled = performance.now() }

const setUpWheel = (el) => {
  const labels = [...el.querySelectorAll('label:has(input)')]
  const inputs = labels.map((label) => label.querySelector('input'))
  const count = inputs.length
  if (!count || known.has(el)) return
  addEventListener('wheel', notePageScroll, { passive: true }) // the same function, so it is only added once

  /* A short list goes round more than once, so the drum has no gaps. The copies are only for looks. */
  const faces = [...labels]
  while (faces.length < 9) {
    for (const label of labels) {
      const copy = label.cloneNode(true)
      copy.querySelector('input').remove()
      copy.setAttribute('aria-hidden', 'true')
      const index = faces.length % count
      copy.addEventListener('click', () => inputs[index].click())
      faces.push(copy)
      el.append(copy)
    }
  }
  el.dataset.rolling = ''

  const round = faces.length
  let at = Math.max(0, inputs.findIndex((input) => input.checked)) // which row is in the band, also between two rows
  let goal = at
  let turn = 0
  let telling = false
  let settle

  const draw = () => faces.forEach((face, i) => {
    const away = ((((i - at + round / 2) % round) + round) % round) - round / 2
    face.style.setProperty('--away', away.toFixed(3))
    face.toggleAttribute('data-near', Math.abs(away) < 2.6)
    face.toggleAttribute('data-on', Math.abs(away) < 0.5)
  })
  /* Chooses the word in the band, and tells your page with the same change event a click sends */
  const choose = () => {
    const input = inputs[((Math.round(at) % count) + count) % count]
    if (input.checked) return
    input.checked = true
    telling = true
    input.dispatchEvent(new Event('change', { bubbles: true }))
    telling = false
  }
  /* loud: choose the words that go past */
  const roll = (to, { time = 300, loud = true } = {}) => {
    const mine = ++turn
    const from = at
    goal = to
    const end = () => { at = goal = ((to % round) + round) % round; draw(); choose() }
    if (calm()) return end()
    const start = performance.now()
    const step = (now) => {
      if (mine !== turn) return
      const t = Math.min(1, Math.max(0, (now - start) / time))
      if (t === 1) return end()
      at = from + (to - from) * (1 - (1 - t) ** 3)
      draw()
      if (loud) choose()
      requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }
  /* The short way round to a word */
  const rollTo = (index, options) => {
    const way = (((index - at) % count) + count) % count
    roll(at + (way > count / 2 ? way - count : way), options)
  }
  const checked = () => inputs.findIndex((input) => input.checked)

  el.addEventListener('change', () => { if (!telling) rollTo(checked(), { loud: false }) })
  /* Arrow keys go round too, which not every browser does by itself */
  el.addEventListener('keydown', (event) => {
    const by = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key]
    if (!by || event.ctrlKey || event.metaKey || event.altKey) return
    event.preventDefault()
    const next = inputs[(checked() + by + count) % count]
    next.focus({ preventScroll: true })
    next.click()
  })
  inputs[0].form?.addEventListener('reset', () => setTimeout(() => rollTo(checked(), { loud: false })))

  el.addEventListener('wheel', (event) => {
    /* Someone scrolling down the page is not stopped when a wheel passes under the pointer. */
    if (event.ctrlKey || !event.deltaY || performance.now() - pageScrolled < 250) return
    event.preventDefault()
    event.stopPropagation()
    clearTimeout(settle)
    if (event.deltaMode || Math.abs(event.deltaY) >= 50) return roll(Math.round(goal) + Math.sign(event.deltaY), { time: 240 })
    turn++
    at += event.deltaY / labels[0].offsetHeight
    goal = at
    draw()
    choose()
    settle = setTimeout(() => roll(Math.round(at), { time: 200 }), 120)
  }, { passive: false })

  /* Drag with a mouse or a finger. Letting go while moving throws the wheel. */
  el.addEventListener('pointerdown', (event) => {
    if (event.button || !event.isPrimary) return
    clearTimeout(settle)
    turn++
    const size = labels[0].offsetHeight
    const [startY, startAt] = [event.clientY, at]
    let moved = false
    let trail = [[event.timeStamp, event.clientY]]
    const move = ({ pointerId, clientY, timeStamp }) => {
      if (pointerId !== event.pointerId) return
      if (!moved && Math.abs(startY - clientY) < 5) return
      moved = true
      trail = [...trail.filter(([time]) => timeStamp - time < 90), [timeStamp, clientY]]
      at = goal = startAt + (startY - clientY) / size
      draw()
      choose()
    }
    const drop = ({ pointerId, timeStamp, type }) => {
      if (pointerId !== event.pointerId) return
      for (const [name, run] of [['pointermove', move], ['pointerup', drop], ['pointercancel', drop]]) removeEventListener(name, run)
      if (!moved) return Number.isInteger(at) ? undefined : roll(Math.round(at))
      const [first, last] = [trail[0], trail.at(-1)]
      const speed = type === 'pointerup' && timeStamp - last[0] < 60 && last[0] > first[0] ? (first[1] - last[1]) / size / (last[0] - first[0]) : 0
      const far = Math.max(-14, Math.min(14, speed * 260))
      roll(Math.round(at + far), { time: 260 + Math.abs(far) * 90 })
      /* The click that ends a drag is not a choice. */
      const stop = (click) => { click.preventDefault(); click.stopPropagation() }
      el.addEventListener('click', stop, { capture: true, once: true })
      setTimeout(() => el.removeEventListener('click', stop, { capture: true }))
    }
    for (const [name, run] of [['pointermove', move], ['pointerup', drop], ['pointercancel', drop]]) addEventListener(name, run)
  })

  draw()
  known.set(el, (value, i) => {
    const now = ((Math.round(at) % count) + count) % count
    const wanted = inputs.findIndex((input) => input.value === String(value))
    const next = wanted >= 0 ? wanted : count > 1 ? (now + 1 + Math.floor(Math.random() * (count - 1))) % count : now
    const turns = Math.ceil((9 + i * 3) / count) * count
    roll(Math.round(at) + turns + ((next - now + count) % count), { time: 1000 + i * 300 })
  })
}

export const wheels = (box) => box.querySelectorAll(':scope > [role=radiogroup]').forEach(setUpWheel)

/* Spins every wheel in a .wheels element, to random words or to the values you give. */
export function spin(box, values = []) {
  if (!box) return
  wheels(box)
  box.querySelectorAll(':scope > [role=radiogroup]').forEach((el, i) => known.get(el)?.(values[i], i))
}
