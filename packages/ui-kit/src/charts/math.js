/* The math behind the charts. No page, no React: numbers in, positions out. */

/* Round steps for an axis that covers min to max. Starts at zero unless you say otherwise. */
export const scale = (min, max, count = 4) => {
  const raw = (max - min || 1) / count
  const size = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].find((n) => n * size >= raw * 0.999) * size
  const low = Math.floor(min / step + 1e-9) * step
  const high = Math.ceil(max / step - 1e-9) * step
  const ticks = Array.from({ length: Math.round((high - low) / step) + 1 }, (_, i) => +(low + i * step).toFixed(6))
  return { low, high, ticks, at: (v) => ((v - low) / (high - low)) * 100 }
}

/* A scale that ends where you say. Without from and to it rounds outward. */
export const span = (min, max, { from, to } = {}, count) => {
  const s = scale(from ?? min, to ?? max, count)
  const [low, high] = [from ?? s.low, to ?? s.high]
  return { low, high, ticks: s.ticks.filter((t) => t >= low - 1e-9 && t <= high + 1e-9), at: (v) => ((v - low) / (high - low)) * 100 }
}

const r = (n) => +n.toFixed(2)

/* Points to a path. Empty values leave a gap. shape: straight, smooth or step */
export const line = (points, shape = 'straight') => {
  const parts = []
  for (const p of points) {
    if (!p) parts.push([])
    else (parts.at(-1) ?? parts[parts.push([]) - 1]).push(p)
  }
  return parts.filter((part) => part.length).map((part) => {
    const start = `M${r(part[0][0])} ${r(part[0][1])}`
    return start + part.slice(1).map((p, i) => curve(part, i, p, shape)).join('')
  }).join('')
}

const curve = (all, i, [x, y], shape) => {
  if (shape === 'step') return `H${r(x)}V${r(y)}`
  if (shape !== 'smooth') return `L${r(x)} ${r(y)}`
  const [x0, y0] = all[i]
  const third = (x - x0) / 3
  return `C${r(x0 + third)} ${r(y0 + slope(all, i) * third)} ${r(x - third)} ${r(y - slope(all, i + 1) * third)} ${r(x)} ${r(y)}`
}

/* Slopes that never swing past a value, so a smooth line does not invent highs and lows. */
const slope = (all, i) => {
  const rise = (a, b) => (b[1] - a[1]) / (b[0] - a[0])
  if (i === 0) return rise(all[0], all[1])
  if (i === all.length - 1) return rise(all[i - 1], all[i])
  const [a, b] = [rise(all[i - 1], all[i]), rise(all[i], all[i + 1])]
  return a * b <= 0 ? 0 : (2 * a * b) / (a + b)
}

/* The area between two lines, as one closed path. */
export const between = (top, bottom, shape) => `${line(top, shape)}${line([...bottom].reverse(), shape === 'step' ? 'straight' : shape).replace('M', 'L')}Z`

/* Rectangles that fill a box by value, as square as possible. Largest first. */
export const treemap = (values, width = 160, height = 100) => {
  const total = values.reduce((a, b) => a + b, 0)
  const areas = values.map((v) => (v / total) * width * height)
  const boxes = []
  let [x, y, w, h] = [0, 0, width, height]
  const worst = (row, side) => { const s = row.reduce((a, b) => a + b, 0); return Math.max(...row.map((v) => Math.max((side * side * v) / (s * s), (s * s) / (side * side * v)))) }
  while (areas.length) {
    const side = Math.min(w, h)
    const row = [areas.shift()]
    while (areas.length && worst([...row, areas[0]], side) <= worst(row, side)) row.push(areas.shift())
    const thick = row.reduce((a, b) => a + b, 0) / side
    let along = 0
    for (const area of row) {
      const long = area / thick
      boxes.push(w >= h ? { x, y: y + along, w: thick, h: long } : { x: x + along, y, w: long, h: thick })
      along += long
    }
    if (w >= h) { x += thick; w -= thick } else { y += thick; h -= thick }
  }
  return boxes.map((b) => ({ left: r((b.x / width) * 100), top: r((b.y / height) * 100), width: r((b.w / width) * 100), height: r((b.h / height) * 100) }))
}

/* Boxes and ribbons for a flow. columns: [[{ id, value }]], links: [{ from, to, value }] */
export const flow = (columns, links, gap = 5) => {
  const totals = columns.map((nodes) => nodes.reduce((a, n) => a + n.value, 0))
  const unit = Math.min(...columns.map((nodes, i) => (100 - gap * (nodes.length - 1)) / totals[i]))
  const boxes = {}
  columns.forEach((nodes, c) => {
    let top = (100 - totals[c] * unit - gap * (nodes.length - 1)) / 2
    for (const node of nodes) {
      boxes[node.id] = { ...node, column: c, top, height: node.value * unit, out: top, in: top }
      top += node.value * unit + gap
    }
  })
  const last = columns.length - 1
  const ribbons = links.map((link) => {
    const [a, b, h] = [boxes[link.from], boxes[link.to], link.value * unit]
    const [x0, x1] = [(a.column / last) * 100, (b.column / last) * 100]
    const middle = (x0 + x1) / 2
    const [y0, y1] = [a.out, b.in]
    a.out += h
    b.in += h
    return { ...link, name: `${a.name} to ${b.name}`, color: a.color, d: `M${r(x0)} ${r(y0)}C${r(middle)} ${r(y0)} ${r(middle)} ${r(y1)} ${r(x1)} ${r(y1)}V${r(y1 + h)}C${r(middle)} ${r(y1 + h)} ${r(middle)} ${r(y0 + h)} ${r(x0)} ${r(y0 + h)}Z` }
  })
  return { boxes: Object.values(boxes), ribbons }
}

/* A point on a circle. turn: 0 is the top, 1 is once around, clockwise. */
export const spot = (cx, cy, radius, turn) => { const a = (turn - 0.25) * Math.PI * 2; return [r(cx + Math.cos(a) * radius), r(cy + Math.sin(a) * radius)] }

/* A slice of a ring, from one turn to another. */
export const slice = (cx, cy, inner, outer, from, to) => {
  if (to - from > 0.9999) return `${slice(cx, cy, inner, outer, from, from + 0.5)}${slice(cx, cy, inner, outer, from + 0.5, from + 0.9999)}`
  const big = to - from > 0.5 ? 1 : 0
  const at = (radius, turn) => spot(cx, cy, radius, turn).join(' ')
  return `M${at(outer, from)}A${r(outer)} ${r(outer)} 0 ${big} 1 ${at(outer, to)}${inner > 0 ? `L${at(inner, to)}A${r(inner)} ${r(inner)} 0 ${big} 0 ${at(inner, from)}` : `L${r(cx)} ${r(cy)}`}Z`
}

/* The value below which a share of the list lies. list must be sorted. */
export const quantile = (list, share) => {
  const at = (list.length - 1) * share
  const low = Math.floor(at)
  return list[low] + ((list[low + 1] ?? list[low]) - list[low]) * (at - low)
}

/* The best straight line, or a curve with one bend. Gives back a function. */
export const fit = (points, bend) => {
  const n = bend ? 3 : 2
  const mean = points.reduce((a, p) => a + p.x, 0) / points.length
  const span = Math.max(...points.map((p) => Math.abs(p.x - mean))) || 1
  const m = Array.from({ length: n }, (_, i) => [...Array.from({ length: n }, (_, j) => points.reduce((a, p) => a + ((p.x - mean) / span) ** (i + j), 0)), points.reduce((a, p) => a + p.y * ((p.x - mean) / span) ** i, 0)])
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) { const f = m[j][i] / m[i][i]; for (let k = i; k <= n; k++) m[j][k] -= f * m[i][k] }
  const c = m.map((row, i) => row[n] / row[i])
  return (x) => c.reduce((a, v, i) => a + v * ((x - mean) / span) ** i, 0)
}

/* Circles that touch but never overlap, packed around the middle. */
export const pack = (radii) => {
  const placed = []
  for (const [index, size] of radii.map((v, i) => [i, v]).sort((a, b) => b[1] - a[1])) {
    let best = placed.length ? null : { x: 0, y: 0 }
    if (placed.length === 1) best = { x: placed[0].r + size, y: 0 }
    for (let i = 0; i < placed.length; i++) for (let j = i + 1; j < placed.length; j++) {
      const [a, b] = [placed[i], placed[j]]
      const [ra, rb, d] = [a.r + size, b.r + size, Math.hypot(b.x - a.x, b.y - a.y)]
      if (d > ra + rb) continue
      const along = (ra * ra - rb * rb + d * d) / (2 * d)
      const off = Math.sqrt(Math.max(0, ra * ra - along * along))
      for (const side of [1, -1]) {
        const x = a.x + ((b.x - a.x) * along - side * (b.y - a.y) * off) / d
        const y = a.y + ((b.y - a.y) * along + side * (b.x - a.x) * off) / d
        if (placed.some((p) => Math.hypot(p.x - x, p.y - y) < p.r + size - 1e-6)) continue
        if (!best || Math.hypot(x, y) < Math.hypot(best.x, best.y)) best = { x, y }
      }
    }
    placed.push({ ...best, r: size, index })
  }
  const box = [Math.min(...placed.map((p) => p.x - p.r)), Math.max(...placed.map((p) => p.x + p.r)), Math.min(...placed.map((p) => p.y - p.r)), Math.max(...placed.map((p) => p.y + p.r))]
  const middle = [(box[0] + box[1]) / 2, (box[2] + box[3]) / 2]
  const circles = placed.map((p) => ({ ...p, x: p.x - middle[0], y: p.y - middle[1] })).sort((a, b) => a.index - b.index)
  return { circles, radius: Math.max(...circles.map((c) => Math.hypot(c.x, c.y) + c.r)) }
}

/* Pushes nodes apart and pulls linked ones together. Same input, same picture. */
export const settle = (nodes, links, width, height) => {
  const at = Object.fromEntries(nodes.map((n, i) => { const [x, y] = spot(width / 2, height / 2, 40 + 7 * Math.sqrt(i) * 3, i * 0.381966); return [n.id, { x, y, r: n.r }] }))
  const list = Object.values(at)
  const ideal = Math.sqrt((width * height) / nodes.length) * 0.62
  for (let heat = 1; heat > 0.01; heat *= 0.985) {
    for (const p of list) { p.dx = (width / 2 - p.x) * 0.1; p.dy = (height / 2 - p.y) * 0.17 }
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const [a, b] = [list[i], list[j]]
      const [x, y] = [a.x - b.x || 0.1, a.y - b.y || 0.1]
      const d = Math.hypot(x, y)
      const push = (ideal * ideal) / d / d + (d < a.r + b.r + 8 ? 2 : 0)
      a.dx += x * push; a.dy += y * push; b.dx -= x * push; b.dy -= y * push
    }
    for (const { from, to } of links) {
      const [a, b] = [at[from], at[to]]
      const [x, y] = [a.x - b.x, a.y - b.y]
      const pull = Math.hypot(x, y) / ideal * 0.7
      a.dx -= x * pull; a.dy -= y * pull; b.dx += x * pull; b.dy += y * pull
    }
    for (const p of list) {
      const d = Math.hypot(p.dx, p.dy) || 1
      const step = Math.min(d, 26 * heat)
      p.x = Math.min(width - p.r - 4, Math.max(p.r + 4, p.x + (p.dx / d) * step))
      p.y = Math.min(height - p.r - 16, Math.max(p.r + 4, p.y + (p.dy / d) * step))
    }
  }
  return at
}

/* Turns a point in space, then flattens it. depth says what is in front. */
export const camera = (turn, tilt) => {
  const [a, b] = [(turn * Math.PI) / 180, (tilt * Math.PI) / 180]
  return ([x, y, z]) => {
    const [sx, sy] = [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]
    return { x: sx, y: -(z * Math.cos(b)) + sy * Math.sin(b), depth: sy * Math.cos(b) + z * Math.sin(b) }
  }
}
export const round = r
