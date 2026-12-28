/*
  Charts. Import this once in the browser. It draws every <div class="chart" data-chart="line"> that holds its data,
  also ones added later, and adds the readouts for mouse, touch and arrow keys.
*/
import { draw, keeps } from './charts/draw.js'
import { show } from './charts/text.js'

export { chart, draw } from './charts/draw.js'
export { units } from './charts/text.js'

const add = (parent, tag, text, className) => {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  if (className) node.className = className
  parent.append(node)
  return node
}
const clamp = (n, low, high) => Math.min(high, Math.max(low, n))
const boxes = '[data-points], [data-cells]'

/* Draw, or draw again with other options: setChart(element, { labels, series }) */
export const setChart = (host, options) => {
  const type = host.dataset.chart
  host.innerHTML = draw(type, options)
  if (keeps(type, options)) host.dataset.options = JSON.stringify(options)
  else delete host.dataset.options
}
const start = (root) => {
  for (const host of root.querySelectorAll('[data-chart]:has(> script[type="application/json"])')) {
    try { setChart(host, JSON.parse(host.firstElementChild.textContent)) } catch (error) { console.error(`Chart "${host.dataset.chart}" could not be drawn.`, error, host) }
  }
}

const clear = (area) => {
  for (const node of area.querySelectorAll('.chart-tip, .chart-cursor, .chart-pick')) node.remove()
  for (const node of area.querySelectorAll('[data-on]')) node.removeAttribute('data-on')
  delete area.dataset.at
}

const tipFor = (area, title, rows) => {
  const tip = add(area, 'div', '', 'chart-tip')
  tip.setAttribute('role', 'status')
  add(tip, 'strong', title)
  for (const [name, value, color] of rows) {
    const row = add(tip, 'p')
    if (color) add(row, 'i').style.setProperty('--c', color)
    add(row, 'span', name)
    if (value) add(row, 'b', value)
  }
  return tip
}

/* Lines and columns: everything at one point */
const at = (kind, index, count) => (kind === 'line' ? index / (count - 1) : (index + 0.5) / count)
const point = (area, index) => {
  if (area.dataset.at === String(index)) return
  clear(area)
  area.dataset.at = index
  const { kind, labels, series } = JSON.parse(area.dataset.points)
  const left = at(kind, index, labels.length)
  if (kind === 'line') add(area, 'div', '', 'chart-cursor').style.left = `${left * 100}%`
  else area.querySelectorAll('.chart-col')[index]?.setAttribute('data-on', '')
  const tip = tipFor(area, labels[index], series.filter((s) => s.values[index] !== null).map((s) => [s.name, s.values[index], s.color]))
  const x = left * area.clientWidth
  tip.style.left = `${clamp(x + tip.offsetWidth + 16 > area.clientWidth ? x - tip.offsetWidth - 12 : x + 12, 0, Math.max(0, area.clientWidth - tip.offsetWidth))}px`
}

/* Drag across a chart with a range to add up that part */
const pick = (area, from, to) => {
  clear(area)
  const { labels } = JSON.parse(area.dataset.points)
  const { values, unit, name } = JSON.parse(area.dataset.range)
  const [a, b] = [Math.min(from, to), Math.max(from, to)]
  const part = values.slice(a, b + 1).filter((v) => v !== null)
  const total = part.reduce((x, y) => x + y, 0)
  const box = add(area, 'div', '', 'chart-pick')
  box.style.left = `${at('line', a, labels.length) * 100}%`
  box.style.width = `${(at('line', b, labels.length) - at('line', a, labels.length)) * 100}%`
  const tip = tipFor(area, `${labels[a]} to ${labels[b]}`, [[name, show(total, unit)], ['Average', show(total / (part.length || 1), unit)], ['Points', String(part.length)]])
  tip.style.left = `${clamp(box.offsetLeft + box.offsetWidth / 2 - tip.offsetWidth / 2, 0, Math.max(0, area.clientWidth - tip.offsetWidth))}px`
}

/* Everything else: one shape at a time */
const cell = (box, target) => {
  clear(box)
  target.setAttribute('data-on', '')
  if (target.dataset.node) for (const link of box.querySelectorAll('.tie')) if ([link.dataset.from, link.dataset.to].includes(target.dataset.node)) link.setAttribute('data-on', '')
  const tip = tipFor(box, target.dataset.cell, [[target.dataset.value]])
  const [outer, inner] = [box.getBoundingClientRect(), target.getBoundingClientRect()]
  const top = inner.top - outer.top
  tip.style.left = `${clamp(inner.left - outer.left + inner.width / 2 - tip.offsetWidth / 2, 0, Math.max(0, outer.width - tip.offsetWidth))}px`
  tip.style.top = `${top > tip.offsetHeight + 10 ? top - tip.offsetHeight - 8 : top + Math.min(inner.height, outer.height / 2) + 8}px`
}

/* Draws a chart again after a change, and swaps only the part that differs, so the focus stays */
const again = (host, part, change) => {
  const options = { ...JSON.parse(host.dataset.options), ...change }
  host.dataset.options = JSON.stringify(options)
  const fresh = document.createElement('template')
  fresh.innerHTML = draw(host.dataset.chart, options)
  host.querySelector(part).innerHTML = fresh.content.querySelector(part).innerHTML
}
const turn = (area, x, y) => {
  const host = area.closest('[data-chart]')
  const globe = area.dataset.turn === 'globe'
  const now = { turn: globe ? 20 : 35, tilt: globe ? 20 : 28, ...JSON.parse(host.dataset.options) }
  again(host, '[data-turn]', { turn: Math.round((globe ? now.turn - x : now.turn - x) % 360), tilt: Math.round(clamp(now.tilt + y, globe ? -80 : 8, globe ? 80 : 75)) })
}
const zoom = (host, a, b) => {
  again(host, '.chart-main', { zoom: [a, b] })
  const strip = host.querySelector('.chart-zoom')
  strip.style.setProperty('--a', `${a}%`)
  strip.style.setProperty('--b', `${b}%`)
  strip.querySelectorAll('input').forEach((input, i) => { input.value = [a, b][i] })
}
const zoomOf = (host) => JSON.parse(host.dataset.options).zoom

const listen = () => {
  let drag
  const indexAt = (area, event) => {
    const { kind, labels } = JSON.parse(area.dataset.points)
    const box = area.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    return clamp(kind === 'line' ? Math.round(x * (labels.length - 1)) : Math.floor(x * labels.length), 0, labels.length - 1)
  }
  const others = (keep) => { for (const area of document.querySelectorAll(boxes)) if (area !== keep && area !== document.activeElement && area.querySelector('.chart-tip')) clear(area) }
  const moves = {
    range(event) { const now = indexAt(drag.area, event); if (now !== drag.from || drag.moved) { drag.moved = true; pick(drag.area, drag.from, now) } },
    turn(event) {
      const [x, y] = [event.clientX - drag.x, event.clientY - drag.y]
      if (Math.hypot(x, y) < 4) return
      Object.assign(drag, { x: event.clientX, y: event.clientY })
      drag.area.setAttribute('data-turning', '')
      turn(drag.area, x * 0.45, y * 0.35)
    },
    window(event) {
      const size = drag.zoom[1] - drag.zoom[0]
      const a = clamp(Math.round(drag.zoom[0] + ((event.clientX - drag.x) / drag.width) * 100), 0, 100 - size)
      zoom(drag.host, a, a + size)
    },
    node(event) {
      const { node, svg } = drag
      const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.getScreenCTM().inverse())
      const { width, height } = svg.viewBox.baseVal
      const [x, y] = [clamp(p.x, 8, width - 8), clamp(p.y, 8, height - 20)].map((n) => Math.round(n * 10) / 10)
      clear(drag.area)
      node.setAttribute('transform', `translate(${x} ${y})`)
      for (const link of svg.querySelectorAll('.tie')) {
        const [from, to] = link.getAttribute('d').slice(1).split('L')
        if (link.dataset.from === node.dataset.node) link.setAttribute('d', `M${x} ${y}L${to}`)
        else if (link.dataset.to === node.dataset.node) link.setAttribute('d', `M${from}L${x} ${y}`)
      }
    },
  }

  document.addEventListener('pointermove', (event) => {
    if (drag) return moves[drag.kind](event)
    const area = event.target.closest?.(boxes)
    others(area)
    if (!area || area.querySelector('.chart-pick')) return
    if (area.matches('[data-points]')) return point(area, indexAt(area, event))
    const target = event.target.closest('[data-cell]')
    if (!target) clear(area)
    else if (!target.hasAttribute('data-on')) cell(area, target)
  })
  document.addEventListener('pointerdown', (event) => {
    const area = event.target.closest?.(boxes)
    for (const box of document.querySelectorAll('.chart-pick')) clear(box.parentElement)
    if (event.button) return
    if (event.target.matches?.('.chart-window')) {
      const host = event.target.closest('[data-chart]')
      event.preventDefault()
      drag = { kind: 'window', host, x: event.clientX, width: event.target.parentElement.clientWidth, zoom: zoomOf(host) }
      return
    }
    if (!area) return others()
    if (area.matches('[data-points]')) point(area, indexAt(area, event))
    else { const target = event.target.closest('[data-cell]'); if (target && event.pointerType !== 'mouse') cell(area, target) }
    if (area.matches('[data-range]')) drag = { kind: 'range', area, from: indexAt(area, event) }
    if (area.matches('[data-turn]')) drag = { kind: 'turn', area, x: event.clientX, y: event.clientY }
    const node = event.target.closest('[data-net]:not(.in-circle) [data-node]')
    if (node && event.pointerType === 'mouse') { event.preventDefault(); drag = { kind: 'node', area, node, svg: node.ownerSVGElement } }
  })
  const drop = () => { drag?.area?.removeAttribute('data-turning'); drag = undefined }
  document.addEventListener('pointerup', drop)
  document.addEventListener('pointercancel', drop)
  document.addEventListener('focusout', (event) => { if (event.target.matches?.(boxes) && !event.target.querySelector('.chart-pick')) clear(event.target) })

  document.addEventListener('input', (event) => {
    if (!event.target.matches?.('.chart-zoom input')) return
    const [first, second] = event.target.parentElement.querySelectorAll('input')
    let [a, b] = [Number(first.value), Number(second.value)]
    if (b - a < 5) event.target === first ? a = Math.max(0, b - 5) : b = Math.min(100, a + 5)
    zoom(event.target.closest('[data-chart]'), a, Math.max(b, a + 5))
  })

  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('.chart .chart-key button')
    if (!button) return
    const host = button.closest('[data-chart-group]') ?? button.closest('.chart')
    const on = button.getAttribute('aria-pressed') !== 'true'
    for (const other of host.querySelectorAll('.chart-key button')) other.setAttribute('aria-pressed', String(other === button && on))
    if (on) host.dataset.focus = button.dataset.series
    else delete host.dataset.focus
  })

  document.addEventListener('keydown', (event) => {
    const area = event.target
    if (!area.matches?.(boxes)) return
    if (event.key === 'Escape') return clear(area)
    if (area.matches('[data-turn]')) {
      const step = { ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -7], ArrowDown: [0, 7] }[event.key]
      if (step) { event.preventDefault(); turn(area, ...step) }
      return
    }
    const list = area.matches('[data-cells]') ? [...area.querySelectorAll('[data-cell]')] : null
    const last = (list ?? JSON.parse(area.dataset.points).labels).length - 1
    const on = list ? list.findIndex((c) => c.hasAttribute('data-on')) : Number(area.dataset.at ?? area.dataset.end ?? -1)
    const next = { ArrowLeft: on < 0 ? last : on - 1, ArrowUp: list && on - 1, ArrowRight: on + 1, ArrowDown: list && on + 1, Home: 0, End: last }[event.key]
    if (typeof next !== 'number') return
    event.preventDefault()
    const to = clamp(next, 0, last)
    if (list) return cell(area, list[to])
    if (event.shiftKey && area.matches('[data-range]')) {
      area.dataset.start ??= clamp(on, 0, last)
      area.dataset.end = to
      return pick(area, Number(area.dataset.start), to)
    }
    delete area.dataset.start
    delete area.dataset.end
    point(area, to)
  })
}

if (typeof document !== 'undefined' && !globalThis.__uiKitCharts) {
  globalThis.__uiKitCharts = true
  listen()
  const begin = () => {
    start(document)
    new MutationObserver((changes) => { for (const { addedNodes } of changes) for (const node of addedNodes) if (node.nodeType === 1 && (node.matches('[data-chart]') || node.querySelector('[data-chart]'))) start(node.parentElement ?? document) }).observe(document.documentElement, { childList: true, subtree: true })
  }
  // After every import, so maps.js has added its charts
  if (document.readyState === 'complete' || performance.getEntriesByType('navigation')[0]?.domContentLoadedEventStart) queueMicrotask(begin)
  else document.addEventListener('DOMContentLoaded', begin, { once: true })
}
