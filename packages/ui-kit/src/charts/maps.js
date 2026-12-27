/* Maps: countries by color, places as dots, routes as arcs, on a flat map or a globe. */
import { all, cell, css, el, paint, path, picture, show } from './text.js'
import { round } from './math.js'
import { world } from './world.js'

const shapes = world.map(([code, name, text]) => ({ code, name, rings: text.split('|').map((ring) => { const n = ring.split(' ').map(Number); let [x, y] = [0, 0]; const list = []; for (let i = 0; i < n.length; i += 2) list.push([(x += n[i]) / 10, (y += n[i + 1]) / 10]); return list }) }))
const rad = Math.PI / 180

/* Longitude and latitude to a flat map, by the formula of the Natural Earth projection */
const flat = ([lon, lat]) => {
  const [p, l] = [lat * rad, lon * rad]
  const q = p * p
  const f = q * q
  return [l * (0.8707 - 0.131979 * q + f * (-0.013791 + f * (0.003971 * q - 0.001529 * f))), -p * (1.007226 + q * (0.015085 + f * (-0.044475 + 0.028874 * q - 0.005916 * f)))]
}
/* The parts of the world you can ask for: west, south, east, north */
export const regions = { world: [-168, -56, 191, 78], europe: [-12, 35, 42, 66], asia: [42, -10, 148, 52], africa: [-19, -36, 53, 38], 'north america': [-140, 12, -55, 66], 'south america': [-83, -56, -33, 13], oceania: [110, -48, 180, 2] }

/* A line between two places that bends the way a plane flies */
const vector = ([lon, lat]) => [Math.cos(lat * rad) * Math.cos(lon * rad), Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad)]
const journey = (a, b, steps = 40) => {
  const [u, v] = [vector(a), vector(b)]
  const angle = Math.acos(Math.min(1, u[0] * v[0] + u[1] * v[1] + u[2] * v[2]))
  return Array.from({ length: steps + 1 }, (_, i) => {
    const [s, t] = [Math.sin((1 - i / steps) * angle) / Math.sin(angle), Math.sin((i / steps) * angle) / Math.sin(angle)]
    const [x, y, z] = [0, 1, 2].map((k) => u[k] * s + v[k] * t)
    return [Math.atan2(y, x) / rad, Math.asin(z) / rad]
  })
}
const country = (values, shape) => values?.[shape.code] ?? values?.[shape.name]
const range = (values) => { const list = Object.values(values ?? {}); return [Math.min(...list), Math.max(...list)] }
const strength = (v, [low, high]) => `${Math.round(16 + ((v - low) / (high - low || 1)) * 84)}%`
const places = (o) => {
  const byName = Object.fromEntries((o.points ?? []).map((p) => [p.name, p]))
  const find = (p) => (Array.isArray(p) ? p : [byName[p].lon, byName[p].lat])
  return { points: o.points ?? [], largest: Math.max(...(o.points ?? []).map((p) => p.value ?? 0), 0), routes: (o.routes ?? []).map((r) => ({ ...r, name: r.name ?? `${r.from} to ${r.to}`, list: journey(find(r.from), find(r.to)) })) }
}
const size = (p, largest) => (largest ? 3 + Math.sqrt(p.value / largest) * 9 : 4)
const scaleBar = (o) => o.values && !o.bare && (() => { const [low, high] = range(o.values); return el('div', { class: 'chart-ramp' }, el('span', {}, show(low, o.unit)), el('i'), el('span', {}, show(high, o.unit))) })()

/*
  values: { IN: 23, France: 12 } by country code or name
  points: { name, lon, lat, value }   routes: { from, to } by the name of a point, or [lon, lat]
  region: world, europe, asia, africa, north america, south america, oceania, or [west, south, east, north]
*/
export const map = (o) => {
  const [west, south, east, north] = Array.isArray(o.region) ? o.region : regions[o.region ?? 'world']
  const edge = [[west, south], [west, north], [east, south], [east, north], [west, 0], [east, 0], [(west + east) / 2, south], [(west + east) / 2, north]].filter(([, lat]) => lat >= south && lat <= north).map(flat)
  const [x0, x1, y0, y1] = [Math.min(...edge.map((p) => p[0])), Math.max(...edge.map((p) => p[0])), Math.min(...edge.map((p) => p[1])), Math.max(...edge.map((p) => p[1]))]
  const wide = 800
  const tall = Math.round((wide * (y1 - y0)) / (x1 - x0))
  const at = (p) => { const [x, y] = flat(p); return [round(((x - x0) / (x1 - x0)) * wide), round(((y - y0) / (y1 - y0)) * tall)] }
  const ends = range(o.values)
  const { points, largest, routes } = places(o)
  const seen = shapes.map((shape) => ({ ...shape, rings: shape.rings.map((ring) => ring.map(at)).filter((ring) => ring.some(([x, y]) => x > 0 && x < wide && y > 0 && y < tall)) })).filter((shape) => shape.rings.length)
  return all(el('div', { class: 'chart-map', role: 'group', tabindex: '0', 'aria-label': o.label ?? 'Map', 'data-cells': true }, picture(wide, tall,
    seen.map((shape) => { const v = country(o.values, shape); return path({ class: v === undefined ? 'land' : 'land on', ...(v === undefined ? {} : cell(shape.name, show(v, o.unit))), style: v === undefined ? null : { '--v': strength(v, ends) }, d: shape.rings.map((ring) => `M${ring.map((p) => p.map((n) => Math.round(n * 10) / 10).join(' ')).join('L')}Z`).join('') }) }),
    routes.map((r) => path({ class: 'route', ...cell(r.name, r.value !== undefined ? show(r.value, o.unit) : 'Route'), d: r.list.map(at).map(([x, y], i, list) => `${i && Math.abs(x - list[i - 1][0]) < wide / 2 ? 'L' : 'M'}${x} ${y}`).join('') })),
    points.map((p) => { const [x, y] = at([p.lon, p.lat]); return el('g', { class: 'place', ...cell(p.name, p.value !== undefined ? show(p.value, o.unit) : 'Place'), style: css(paint(p.color ?? 2)) }, el('circle', { cx: x, cy: y, r: round(size(p, largest) * 1.6) }), p.tag && el('text', { x: x + (p.tag === 'left' ? -1 : 1) * (size(p, largest) * 1.6 + 6), y: y + 6, 'text-anchor': p.tag === 'left' ? 'end' : 'start' }, p.name)) }))), scaleBar(o))
}

/* The same data on a ball you can turn. turn and tilt: the longitude and latitude in the middle */
export const globe = (o) => {
  const { turn = 20, tilt = 20 } = o
  const [c, radius] = [160, 146]
  const [a, b] = [turn * rad, tilt * rad]
  const at = ([lon, lat], lift = 1) => {
    const [l, p] = [lon * rad - a, lat * rad]
    const x = Math.cos(p) * Math.sin(l)
    const y = Math.cos(b) * Math.sin(p) - Math.sin(b) * Math.cos(p) * Math.cos(l)
    const z = Math.sin(b) * Math.sin(p) + Math.cos(b) * Math.cos(p) * Math.cos(l)
    return { x: c + x * radius * lift, y: c - y * radius * lift, z, lift }
  }
  /* What is behind the edge slides to the edge, so shapes stay closed */
  const onEdge = (p) => { if (p.z >= 0) return p; const d = Math.hypot(p.x - c, p.y - c) || 1; return { x: c + ((p.x - c) / d) * radius, y: c + ((p.y - c) / d) * radius, z: p.z } }
  const text = (p) => `${Math.round(p.x * 10) / 10} ${Math.round(p.y * 10) / 10}`
  const open = (list) => { let on = false; return list.map((p) => { const seen = p.z >= 0 || Math.hypot(p.x - c, p.y - c) > radius; const part = seen ? `${on ? 'L' : 'M'}${text(p)}` : ''; on = seen; return part }).join('') }
  const net = [...Array.from({ length: 12 }, (_, i) => Array.from({ length: 37 }, (_, k) => at([i * 30 - 180, k * 5 - 90]))), ...[-60, -30, 0, 30, 60].map((lat) => Array.from({ length: 73 }, (_, k) => at([k * 5 - 180, lat])))]
  const ends = range(o.values)
  const { points, largest, routes } = places(o)
  return all(el('div', { class: 'chart-map globe', role: 'group', tabindex: '0', 'aria-label': `${o.label ?? 'Globe'}. Use the arrow keys to turn it.`, 'data-cells': true, 'data-turn': 'globe' }, picture(320, 320,
    el('circle', { class: 'sea', cx: c, cy: c, r: radius }),
    path({ class: 'web', d: net.map(open).join('') }),
    shapes.map((shape) => {
      const d = shape.rings.map((ring) => ring.map((p) => at(p))).filter((ring) => ring.some((p) => p.z > 0)).map((ring) => `M${ring.map(onEdge).map(text).join('L')}Z`).join('')
      const v = country(o.values, shape)
      return d && path({ class: v === undefined ? 'land' : 'land on', ...(v === undefined ? {} : cell(shape.name, show(v, o.unit))), style: v === undefined ? null : { '--v': strength(v, ends) }, d })
    }),
    routes.map((r) => { const d = open(r.list.map((p, i, list) => at(p, 1 + Math.sin((i / (list.length - 1)) * Math.PI) * 0.12))); return d && path({ class: 'route', ...cell(r.name, r.value !== undefined ? show(r.value, o.unit) : 'Route'), d }) }),
    points.map((p) => {
      const s = at([p.lon, p.lat])
      if (o.bars) { const top = at([p.lon, p.lat], 1 + (p.value / largest) * 0.3); return (s.z >= 0 || Math.hypot(top.x - c, top.y - c) > radius) && path({ class: 'pin', ...cell(p.name, show(p.value, o.unit)), style: css(paint(p.color ?? 2)), d: `M${text(s.z >= 0 ? s : onEdge(s))}L${text(top)}` }) }
      return s.z > 0 && el('g', { class: 'place', ...cell(p.name, p.value !== undefined ? show(p.value, o.unit) : 'Place'), style: css(paint(p.color ?? 2)) }, el('circle', { cx: round(s.x), cy: round(s.y), r: round(size(p, largest) * 0.8) }), p.tag && s.z > 0.3 && el('text', { x: round(s.x + 9), y: round(s.y + 4) }, p.name))
    }))), scaleBar(o))
}
