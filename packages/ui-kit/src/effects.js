/* The moving parts of spotlight, magnet, marquee, tally, scratch and confetti. ui-kit.js starts them. */
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---- Marquee: a copy of the row closes the loop. The row takes focus, so the keyboard and a tap can hold it still ---- */
const marquee = (node) => {
  const row = node.firstElementChild
  if (!row || node.querySelector('[data-twin]')) return
  const twin = row.cloneNode(true)
  twin.dataset.twin = ''
  twin.setAttribute('aria-hidden', 'true')
  twin.inert = true
  for (const part of twin.querySelectorAll('[id]')) part.removeAttribute('id')
  node.append(twin)
  if (!node.hasAttribute('tabindex')) node.tabIndex = 0
  if (!node.hasAttribute('role')) node.setAttribute('role', 'group')
  if (!node.hasAttribute('aria-label') && !node.hasAttribute('aria-labelledby')) node.setAttribute('aria-label', 'Moving row')
}

/* ---- Tally: counts to the number that is already there ---- */
const count = (node) => {
  const end = node.textContent
  const found = end.match(/\d[\d,]*(\.\d+)?/)
  if (!found || calm()) return
  const [number, part = ''] = found
  const to = Number(number.replaceAll(',', ''))
  const from = Number(node.dataset.from ?? 0)
  const time = Number(node.dataset.time ?? 1400)
  const show = (value) => {
    const digits = value.toFixed(Math.max(0, part.length - 1))
    node.textContent = end.replace(number, number.includes(',') || to < 1000 ? digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : digits)
  }
  const start = performance.now()
  const step = (now) => {
    const t = Math.min(1, Math.max(0, now - start) / time)
    if (t === 1) node.textContent = end
    else { show(from + (to - from) * (1 - (1 - t) ** 4)); requestAnimationFrame(step) }
  }
  node.style.minWidth = `${node.getBoundingClientRect().width}px`
  requestAnimationFrame(step)
}
const tally = (node) => {
  const seen = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return
    seen.disconnect()
    count(node)
  }, { threshold: 0.6 })
  seen.observe(node)
}

/* ---- Scratch: a canvas you rub away ---- */
const scratch = (node) => {
  if (node.querySelector(':scope > canvas')) return
  const canvas = document.createElement('canvas')
  const label = node.dataset.label ?? 'Scratch here'
  canvas.tabIndex = 0
  canvas.setAttribute('role', 'button')
  canvas.setAttribute('aria-label', `${label}, or press Enter`)
  const under = [...node.children]
  for (const child of under) child.inert = true
  node.append(canvas)
  const pen = canvas.getContext('2d', { willReadFrequently: true })
  let begun = false
  let last
  const cover = () => {
    const { width, height } = node.getBoundingClientRect()
    if (begun || !width) return
    const sharp = Math.min(2, devicePixelRatio || 1)
    canvas.width = width * sharp
    canvas.height = height * sharp
    canvas.style.background = ''
    const { backgroundColor, color, fontFamily } = getComputedStyle(canvas)
    pen.scale(sharp, sharp)
    pen.fillStyle = backgroundColor
    pen.fillRect(0, 0, width, height)
    pen.strokeStyle = color
    pen.globalAlpha = 0.13
    for (let x = -height; x < width; x += 9) { pen.beginPath(); pen.moveTo(x, height); pen.lineTo(x + height, 0); pen.stroke() }
    pen.globalAlpha = 1
    pen.fillStyle = color
    pen.font = `600 ${Math.min(20, width / 11)}px ${fontFamily}`
    pen.textAlign = 'center'
    pen.textBaseline = 'middle'
    pen.fillText(label, width / 2, height / 2, width - 24)
    canvas.style.background = 'none'
  }
  const open = () => {
    if ('done' in node.dataset) return
    node.dataset.done = ''
    for (const child of under) child.inert = false
    canvas.tabIndex = -1
    canvas.setAttribute('aria-hidden', 'true')
    watch.disconnect()
    themes.disconnect()
    node.dispatchEvent(new CustomEvent('open', { bubbles: true }))
  }
  const rub = (event) => {
    const box = canvas.getBoundingClientRect()
    const at = [event.clientX - box.left, event.clientY - box.top]
    begun = true
    pen.globalCompositeOperation = 'destination-out'
    pen.lineCap = pen.lineJoin = 'round'
    pen.lineWidth = Math.max(26, Math.min(box.width, box.height) * 0.26)
    pen.strokeStyle = '#000'
    pen.beginPath()
    pen.moveTo(...(last ?? at))
    pen.lineTo(at[0] + 0.01, at[1])
    pen.stroke()
    last = at
  }
  const cleared = () => {
    const { data } = pen.getImageData(0, 0, canvas.width, canvas.height)
    let empty = 0
    let all = 0
    for (let i = 3; i < data.length; i += 4 * 37) { all++; if (data[i] < 40) empty++ }
    return empty / all
  }
  canvas.addEventListener('pointerdown', (event) => { canvas.setPointerCapture(event.pointerId); last = undefined; rub(event) })
  canvas.addEventListener('pointermove', (event) => { if (canvas.hasPointerCapture(event.pointerId)) rub(event) })
  canvas.addEventListener('pointerup', () => { if (cleared() > 0.42) open() })
  canvas.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open() } })
  // Screen readers press it with a click that has no pointer.
  canvas.addEventListener('click', (event) => { if (!event.detail) open() })
  const watch = new ResizeObserver(cover)
  watch.observe(node)
  // In the next frame, so it does not hold up the color change itself.
  const themes = new MutationObserver(() => requestAnimationFrame(cover))
  themes.observe(document.documentElement, { attributeFilter: ['data-theme', 'data-mode', 'class'] })
}

/* ---- Confetti ---- */
/* Throws confetti from an element, or from the middle of the window. count: how many pieces. */
export function confetti(from, { count: pieces = 70 } = {}) {
  if (calm()) return
  const box = from?.getBoundingClientRect?.() ?? { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 }
  const air = document.createElement('div')
  air.setAttribute('aria-hidden', 'true')
  air.popover = 'manual'
  air.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;margin:0;padding:0;border:0;background:none;overflow:hidden;pointer-events:none'
  document.body.append(air)
  air.showPopover?.()
  const tones = ['primary', 'accent', 'secondary', 'info', 'success', 'warning']
  const flights = Array.from({ length: pieces }, (_, i) => {
    const piece = document.createElement('i')
    const size = 6 + Math.random() * 7
    piece.style.cssText = `position:absolute;left:${box.left + box.width / 2}px;top:${box.top + box.height / 2}px;width:${size}px;height:${i % 3 ? size * 0.5 : size}px;border-radius:${i % 3 ? 1.5 : size}px;background:var(--ui-${tones[i % tones.length]})`
    air.append(piece)
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.3
    const speed = 130 + Math.random() * 250
    const [x, y] = [Math.cos(angle) * speed, Math.sin(angle) * speed]
    const turn = (Math.random() - 0.5) * 1400
    return piece.animate([
      { transform: 'translate(0, 0) scale(0.4)', easing: 'cubic-bezier(0.1, 0.8, 0.4, 1)' },
      { transform: `translate(${x}px, ${y}px) rotate(${turn * 0.4}deg) rotateX(${turn}deg)`, offset: 0.32, easing: 'cubic-bezier(0.5, 0, 0.9, 0.6)' },
      { transform: `translate(${x * 1.5}px, ${y + 420 + Math.random() * 260}px) rotate(${turn}deg) rotateX(${turn * 2}deg)`, opacity: 0 },
    ], { duration: 1700 + Math.random() * 1100, fill: 'forwards' }).finished.catch(() => {})
  })
  Promise.all(flights).then(() => air.remove())
}

export const effects = [['.marquee', marquee], ['.tally', tally], ['.scratch', scratch]]

export const startEffects = () => {
  document.addEventListener('click', ({ target }) => { const node = target.closest?.('.confetti'); if (node) confetti(node) })
  document.addEventListener('pointermove', ({ target, pointerType, clientX, clientY }) => {
    if (pointerType !== 'mouse' || !target.closest) return
    const light = target.closest('.spotlight')
    if (light) {
      const box = light.getBoundingClientRect()
      light.style.setProperty('--at-x', `${Math.round(clientX - box.left)}px`)
      light.style.setProperty('--at-y', `${Math.round(clientY - box.top)}px`)
    }
    const magnet = target.closest('.magnet')
    if (magnet) {
      const box = magnet.getBoundingClientRect()
      magnet.style.setProperty('--pull-x', `${((clientX - box.left - box.width / 2) * 0.3).toFixed(1)}px`)
      magnet.style.setProperty('--pull-y', `${((clientY - box.top - box.height / 2) * 0.3).toFixed(1)}px`)
    }
  })
  document.addEventListener('pointerout', ({ target, relatedTarget }) => {
    const magnet = target.closest?.('.magnet')
    if (magnet && !magnet.contains(relatedTarget)) for (const name of ['--pull-x', '--pull-y']) magnet.style.removeProperty(name)
  })
}
