/* Charts with depth. Drag them, or use the arrow keys, to look from another side. */
import { cell, css, el, key, keyOf, all, paint, path, picture, show } from './text.js'
import { camera, round, scale } from './math.js'

const [W, H] = [420, 390]
const view = (o) => { const look = camera(o.turn ?? 35, o.tilt ?? 28); return (p) => { const v = look(p); return { x: round(W / 2 + v.x * 112), y: round(H / 2 + v.y * 112), depth: v.depth } } }
const shape = (points) => `M${points.map((p) => `${p.x} ${p.y}`).join('L')}Z`
const box = (o, ...parts) => el('div', { class: 'chart-space', role: 'group', tabindex: '0', 'aria-label': `${o.label ?? 'Chart'}. Use the arrow keys to turn it.`, 'data-cells': true, 'data-turn': true }, picture(W, H, parts))

/* The floor, the two walls behind, and the names along the edges */
const room = (o, at, z, names) => {
  const lines = [-1, -0.5, 0, 0.5, 1]
  // wx and wy point to the side nearest to you
  const wx = at([1, 0, 0]).depth < at([-1, 0, 0]).depth ? -1 : 1
  const wy = at([0, 1, 0]).depth < at([0, -1, 0]).depth ? -1 : 1
  const left = at([-wx, wy, 0]).x < at([wx, -wy, 0]).x ? [-wx, wy] : [wx, -wy]
  const seg = (a, b) => path({ class: 'web', d: `M${at(a).x} ${at(a).y}L${at(b).x} ${at(b).y}` })
  const write = (p, away, text, gap = 17, title) => { const [a, b] = [at(p), at(away)]; const d = Math.hypot(a.x - b.x, a.y - b.y) || 1; const [x, y] = [a.x + ((a.x - b.x) / d) * gap, a.y + ((a.y - b.y) / d) * gap]; return el('text', { class: title && 'title', x: round(x), y: round(y + 4), 'text-anchor': a.x > b.x + 3 ? 'start' : a.x < b.x - 3 ? 'end' : 'middle' }, text) }
  return all(
    lines.map((v) => all(seg([v, -1, -1], [v, 1, -1]), seg([-1, v, -1], [1, v, -1]))),
    z.ticks.map((tick) => { const h = z.at(tick) / 50 - 1; return all(seg([-1, -wy, h], [1, -wy, h]), seg([-wx, -1, h], [-wx, 1, h]), write([...left, h], [0, 0, h], show(tick, o.scaleUnit ?? o.unit), 9)) }),
    names.titles && all(write([0, wy, -1], [0, 0, -1], names.titles[0], 40, true), write([wx, 0, -1], [0, 0, -1], names.titles[1], 40, true), write([...left, 1.22], [0, 0, 1.22], names.titles[2], 0, true)),
    names.x.map(([v, text]) => write([v, wy, -1], [v, 0, -1], text)),
    names.y.map(([v, text]) => write([wx, v, -1], [0, v, -1], text)))
}
const some = (list) => { const every = Math.ceil(list.length / 6); return list.map((text, i) => [((i + 0.5) / list.length) * 2 - 1, text]).filter((_, i) => i % every === 0) }

/* across, back: names. values[back][across] */
export const blocks = (o) => {
  const at = view(o)
  const z = scale(0, Math.max(...o.values.flat()))
  const [nx, ny] = [o.across.length, o.back.length]
  const [sx, sy] = [0.72 / nx, 0.72 / ny]
  const bars = o.values.flatMap((row, j) => row.map((v, i) => ({ v, i, j, x: ((i + 0.5) / nx) * 2 - 1, y: ((j + 0.5) / ny) * 2 - 1 }))).sort((a, b) => at([a.x, a.y, 0]).depth - at([b.x, b.y, 0]).depth)
  const fx = at([1, 0, 0]).depth > at([-1, 0, 0]).depth ? 1 : -1
  const fy = at([0, 1, 0]).depth > at([0, -1, 0]).depth ? 1 : -1
  return box(o, room(o, at, z, { x: some(o.across), y: some(o.back) }), bars.map((b) => {
    if (!b.v) return null
    const [top, low] = [z.at(b.v) / 50 - 1, -1]
    const [x0, x1, y0, y1] = [b.x - sx, b.x + sx, b.y - sy, b.y + sy]
    const [ex, ey] = [fx > 0 ? x1 : x0, fy > 0 ? y1 : y0]
    const face = (list, light) => path({ style: { '--light': light }, d: shape(list.map(at)) })
    return el('g', { class: 'tower', ...cell(`${o.across[b.i]}, ${o.back[b.j]}`, show(b.v, o.unit)), style: css(paint(o.color ?? 1), { '--v': `${Math.round(30 + (z.at(b.v) / 100) * 70)}%` }) },
      face([[ex, y0, low], [ex, y1, low], [ex, y1, top], [ex, y0, top]], '26%'),
      face([[x0, ey, low], [x1, ey, low], [x1, ey, top], [x0, ey, top]], '12%'),
      face([[x0, y0, top], [x1, y0, top], [x1, y1, top], [x0, y1, top]], '0%'))
  }))
}

/* points: { name, x, y, z, group }. x, y, z: { name, unit }. line: true joins them in order */
export const cloud = (o) => {
  const at = view(o)
  const axes = ['x', 'y', 'z'].map((k) => scale(o[k]?.from ?? Math.min(...o.points.map((p) => p[k])), o[k]?.to ?? Math.max(...o.points.map((p) => p[k])), 3))
  const groups = [...new Set(o.points.map((p) => p.group).filter(Boolean))]
  const place = (p) => at(['x', 'y', 'z'].map((k, i) => axes[i].at(p[k]) / 50 - 1))
  const ticks = (i, unit) => axes[i].ticks.map((tick) => [axes[i].at(tick) / 50 - 1, show(tick, unit)])
  const drawn = o.points.map((p) => ({ ...p, ...place(p), raw: p }))
  const say = (p) => ['x', 'y', 'z'].map((k) => `${(o[k]?.name ?? k).toLowerCase()} ${show(p.raw[k], o[k]?.unit)}`).join(', ')
  return all((o.legend ?? groups.length > 1) && !o.bare && key(keyOf(groups.map((name) => ({ name })))), box(o, room({ unit: o.z?.unit }, at, axes[2], { x: ticks(0, o.x?.unit), y: ticks(1, o.y?.unit), titles: (o.x?.name || o.y?.name || o.z?.name) && ['x', 'y', 'z'].map((k) => o[k]?.name ?? '') }),
    o.line && path({ class: 'trail', style: css(paint(o.color ?? 1)), d: `M${drawn.map((p) => `${p.x} ${p.y}`).join('L')}` }),
    !o.line && drawn.sort((a, b) => a.depth - b.depth).map((p) => { const s = Math.max(0, groups.indexOf(p.group)); return el('circle', { class: 'ball', 'data-s': s, ...cell(p.name ?? p.group ?? 'Point', say(p)), cx: p.x, cy: p.y, r: round(4.6 + p.depth * 1.3), style: css(paint(p.color, s)) }) })))
}

/* A sheet over a grid. values[y][x], or a formula given as text is not allowed: compute them first. */
export const surface = (o) => {
  const at = view(o)
  const { values } = o
  const flat = values.flat()
  const z = scale(Math.min(...flat), Math.max(...flat), 3)
  const [ny, nx] = [values.length - 1, values[0].length - 1]
  const spot = (i, j) => [(i / nx) * 2 - 1, (j / ny) * 2 - 1, z.at(values[j][i]) / 50 - 1]
  const tiles = []
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const corners = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([a, b]) => at(spot(a, b)))
    const mean = (values[j][i] + values[j][i + 1] + values[j + 1][i + 1] + values[j + 1][i]) / 4
    tiles.push({ corners, mean, depth: at([((i + 0.5) / nx) * 2 - 1, ((j + 0.5) / ny) * 2 - 1, 0]).depth, i, j })
  }
  const ends = (axis, n) => (axis?.names ? axis.names.map((text, i, list) => [(i / (list.length - 1)) * 2 - 1, text]) : [[-1, '0'], [1, String(n)]])
  return box(o, room(o, at, z, { x: ends(o.x, nx), y: ends(o.y, ny) }), tiles.sort((a, b) => a.depth - b.depth).map((t) => path({ class: 'tile', ...cell(show(t.mean, o.unit), `${o.x?.name ?? 'Across'} ${t.i + 1}, ${(o.y?.name ?? 'back').toLowerCase()} ${t.j + 1}`), style: { '--v': `${Math.round(z.at(t.mean))}%` }, d: shape(t.corners) })))
}
