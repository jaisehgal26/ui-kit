/* Readouts for components/charts.jsx: mouse, touch and arrow keys. */
const add = (parent, tag, text, className) => {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (className) node.className = className
  parent.append(node)
  return node
}

const clear = (area) => {
  area.querySelector('.chart-tip')?.remove()
  area.querySelector('.chart-cursor')?.remove()
  area.querySelector('[data-on]')?.removeAttribute('data-on')
  delete area.dataset.at
}

const show = (area, index) => {
  if (area.dataset.at === String(index)) return
  clear(area)
  area.dataset.at = index
  const { kind, labels, series } = JSON.parse(area.dataset.chart)
  const left = kind === 'line' ? index / (labels.length - 1) : (index + 0.5) / labels.length
  if (kind === 'line') add(area, 'div', '', 'chart-cursor').style.left = `${left * 100}%`
  else area.querySelectorAll('.chart-col')[index]?.setAttribute('data-on', '')

  const tip = add(area, 'div', '', 'chart-tip')
  tip.setAttribute('role', 'status')
  add(tip, 'strong', labels[index])
  for (const { name, color, values } of series) {
    const row = add(tip, 'p')
    add(row, 'i').style.setProperty('--c', color)
    add(row, 'span', name)
    add(row, 'b', values[index])
  }
  const spot = left * area.clientWidth
  const flip = spot + tip.offsetWidth + 16 > area.clientWidth
  tip.style.left = `${Math.max(0, flip ? spot - tip.offsetWidth - 12 : spot + 12)}px`
}

const areaOf = (event) => event.target.closest?.('[data-chart]')

const cell = (event) => {
  document.querySelector('.chart-heat .chart-tip')?.remove()
  const target = event.target.closest?.('[data-cell]')
  if (!target) return
  const box = target.closest('.chart-heat')
  const tip = add(box, 'div', '', 'chart-tip')
  add(tip, 'strong', target.dataset.cell)
  add(add(tip, 'p'), 'span', target.dataset.value)
  tip.style.left = `${Math.min(target.offsetLeft, box.clientWidth - tip.offsetWidth)}px`
  tip.style.top = `${target.offsetTop > 80 ? target.offsetTop - tip.offsetHeight - 6 : target.offsetTop + target.offsetHeight + 6}px`
}

if (typeof document !== 'undefined' && !globalThis.__charts) {
  globalThis.__charts = true
  const move = (event) => {
    const area = areaOf(event)
    for (const other of document.querySelectorAll('[data-chart][data-at]')) if (other !== area && other !== document.activeElement) clear(other)
    if (!area) return
    const { kind, labels } = JSON.parse(area.dataset.chart)
    const box = area.getBoundingClientRect()
    const at = (event.clientX - box.left) / box.width
    const index = kind === 'line' ? Math.round(at * (labels.length - 1)) : Math.floor(at * labels.length)
    show(area, Math.min(labels.length - 1, Math.max(0, index)))
  }
  document.addEventListener('pointermove', move)
  document.addEventListener('pointerdown', move)
  document.addEventListener('pointerover', cell)
  document.addEventListener('focusout', (event) => { if (areaOf(event)) clear(areaOf(event)) })
  document.addEventListener('keydown', (event) => {
    const area = areaOf(event)
    if (!area) return
    if (event.key === 'Escape') return clear(area)
    const last = JSON.parse(area.dataset.chart).labels.length - 1
    const now = area.dataset.at === undefined ? last + 1 : Number(area.dataset.at)
    const next = { ArrowLeft: now - 1, ArrowRight: now + 1, Home: 0, End: last }[event.key]
    if (next === undefined) return
    event.preventDefault()
    show(area, Math.min(last, Math.max(0, next)))
  })
}
