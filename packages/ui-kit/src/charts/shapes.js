/* Charts without a scale: rows, rings, boxes, grids and small ones. */
import { all, cell, cells, css, el, key, keyOf, paint, path, picture, plot, show, sum } from './text.js'
import { between, line, pack, round, scale, slice, spot, treemap } from './math.js'

const colored = (list) => list.map((p, i) => ({ ...p, color: paint(p.color, i) }))
const withKey = (o, list, chart) => all((o.legend ?? list.length > 1) && !o.bare && key(keyOf(list)), chart)
const middle = (o) => o.big !== undefined && el('p', {}, el('strong', {}, o.big), o.small)
const share = (v, total) => `${Math.round((v / total) * 100)}%`

/* rows: { name, value, note, target, color } or { name, parts: [] } with names for the parts */
export const rows = (o) => {
  const { unit = 'number' } = o
  const parts = o.names?.map((name, i) => ({ name, color: paint(undefined, i) })) ?? []
  const list = o.rows.map((row) => (row.parts ? { ...row, value: sum(row.parts) } : row))
  const max = o.share ? 100 : o.max ?? Math.max(...list.map((row) => Math.max(row.value, row.target ?? 0)), 0)
  const min = Math.min(0, ...list.map((row) => row.value))
  const zero = (-min / (max - min)) * 100
  const size = (v, row) => (o.share ? (v / row.value) * 100 : (Math.abs(v) / (max - min)) * 100)
  return withKey(o, parts, el('ul', { class: 'chart-rows' }, list.map((row) => el('li', {},
    el('span', {}, row.name, row.note && el('small', {}, row.note)),
    el('span', {}, show(row.value, unit)),
    row.parts
      ? el('div', { class: 'parts' }, row.parts.map((v, i) => el('i', { 'data-s': i, title: `${o.names[i]}: ${show(v, unit)}`, style: css(parts[i].color, { width: `${round(size(v, row))}%` }) })))
      : el('div', { class: row.target && 'goal' },
        el('i', { 'data-way': row.value < 0 ? 'down' : null, style: css(paint(row.color ?? (row.value < 0 ? 2 : 1)), { left: min < 0 ? `${round(row.value < 0 ? zero - size(row.value) : zero)}%` : null, width: `${round(size(row.value))}%` }) }),
        row.target && el('u', { title: `Goal: ${show(row.target, unit)}`, style: { left: `${round((row.target / max) * 100)}%` } }))))))
}

/* Two values per row, joined. rows: { name, a, b } */
export const dots = (o) => {
  const { rows: list, unit = 'number', names = ['Before', 'After'] } = o
  const axis = scale(o.from ?? 0, o.to ?? Math.max(...list.flatMap((row) => [row.a, row.b])))
  return el('ul', cells('chart-dots', o.label, { role: 'list' }), list.map((row) => el('li', cell(row.name, `${names[0]} ${show(row.a, unit)}, ${names[1].toLowerCase()} ${show(row.b, unit)}`),
    el('span', {}, row.name),
    el('div', {},
      el('u', { style: { left: `${round(axis.at(Math.min(row.a, row.b)))}%`, width: `${round(Math.abs(axis.at(row.b) - axis.at(row.a)))}%` } }),
      el('i', { class: 'was', style: { left: `${round(axis.at(row.a))}%` } }),
      el('i', { style: { left: `${round(axis.at(row.b))}%` } })),
    el('b', {}, show(row.b, unit)))))
}

/* Pictures instead of bars. shape: rows of icons, or one icon that fills up */
const icons = {
  person: 'M12 11.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM3.5 21.5c0-4.7 3.8-8 8.5-8s8.5 3.3 8.5 8Z',
  book: 'M5.5 2.5h13a1 1 0 0 1 1 1v14h-14a1 1 0 0 0 0 2h14v2h-14a3 3 0 0 1-3-3v-13a3 3 0 0 1 3-3Z',
  drop: 'M12 1.5c4 5 7 8.6 7 12.5a7 7 0 0 1-14 0c0-3.900 3-7.500 7-12.500Z',
  leaf: 'M21 3c.6 9-2.500 16-10 16-2 0-3.700-.7-5-1.800L3.500 21 2 19.500l3-3.500C2 8.500 9 3 21 3Z',
  star: 'm12 2 3 6.500 7 .9-5.200 4.800L18.200 21 12 17.500 5.800 21l1.400-6.800L2 9.400l7-.9Z',
  heart: 'M12 21C5 15.500 2 12 2 8a5.300 5.300 0 0 1 10-2.500A5.300 5.300 0 0 1 22 8c0 4-3 7.500-10 13Z',
  house: 'M12 2.500 22 11h-2.500v10.500h-15V11H2Z',
  bolt: 'M13.500 1.500 4 14h6.500l-1 8.500L20 9.500h-7Z',
}
export const pictures = (o) => {
  const { unit = 'number' } = o
  const shape = (name) => icons[name ?? o.icon] ?? name ?? o.icon ?? icons.person
  if (o.shape === 'fill') return el('div', cells('chart-fills', o.label), o.rows.map((row) => el('div', { ...cell(row.name, `${show(row.value, unit)} of ${show(o.max ?? 100, unit)}`), style: css(paint(row.color ?? 1), { '--v': `${round(100 - (row.value / (o.max ?? 100)) * 100)}%` }) },
    el('span', { class: 'chart-fill', 'aria-hidden': 'true' }, picture(24, 24, path({ d: shape(row.icon) })), picture(24, 24, path({ d: shape(row.icon) }))),
    el('strong', {}, show(row.value, unit)), el('span', {}, row.name))))
  const each = o.each ?? scale(0, Math.max(...o.rows.map((row) => row.value)), 10).ticks[1]
  return el('ul', cells('chart-pictures', o.label, { role: 'list' }), o.rows.map((row) => el('li', { ...cell(row.name, show(row.value, unit)), style: css(paint(row.color ?? 1)) },
    el('span', {}, row.name),
    el('div', { 'aria-hidden': 'true' }, Array.from({ length: Math.ceil(row.value / each - 0.05) }, (_, i) => { const part = Math.min(1, row.value / each - i); return el('i', { style: { '--part': part < 0.95 ? round(part) : null } }, picture(24, 24, path({ d: shape(row.icon) }))) })),
    el('b', {}, show(row.value, unit)))), each !== 1 && el('li', { class: 'chart-each' }, 'One picture is ', show(each, unit)))
}

/* parts: { name, value, color }. shape: ring, half or pie. inner: a second ring inside */
export const ring = (o) => {
  const { unit = 'number', shape = 'ring' } = o
  const turn = shape === 'half' ? 50 : 100
  const draw = (parts, radius, width) => {
    const total = sum(parts.map((p) => p.value))
    let start = 0
    return parts.map((part, i) => {
      const size = (part.value / total) * turn
      const arc = el('circle', { 'data-s': part.s ?? i, ...cell(part.name, `${show(part.value, unit)}, ${share(part.value, total)}`), cx: 50, cy: 50, r: radius, pathLength: 100, 'stroke-width': width, 'stroke-dasharray': `${round(Math.max(0.1, size - (shape === 'pie' ? 0.35 : 0.7)))} 100`, 'stroke-dashoffset': round(-start), style: css(part.color) })
      start += size
      return arc
    })
  }
  const parts = colored(o.parts)
  const inner = o.inner && o.inner.map((p) => { const s = parts.findIndex((part) => part.name === p.of); return { ...p, s, color: paint(p.color, s < 0 ? 0 : s) } })
  return withKey(o, parts, el('div', cells(`chart-ring${shape === 'ring' ? '' : ` ${shape}`}`, o.label),
    picture(100, shape === 'half' ? 50 : 100, ...(shape === 'pie' ? [draw(parts, 24, 48)] : [draw(parts, inner ? 44 : 42, inner ? 9 : 12)]), inner && draw(inner, 32, 11)), middle(o)))
}

/* Rings inside each other, each out of 100. rows: { name, value, color } */
export const rings = (o) => {
  const list = colored(o.rows)
  return withKey(o, list, el('div', cells('chart-ring rings', o.label), picture(100, 100, list.map((row, i) => el('g', { 'data-s': i, style: css(row.color), ...cell(row.name, show(row.value, 'percent')) },
    el('circle', { class: 'track', cx: 50, cy: 50, r: 45 - i * 9.5, 'stroke-width': 7 }),
    el('circle', { class: 'round', cx: 50, cy: 50, r: 45 - i * 9.5, pathLength: 100, 'stroke-width': 7, 'stroke-dasharray': `${Math.min(100, row.value)} 100` })))), middle(o)))
}

/* Slices with the same angle and a different reach. The area shows the value. */
export const rose = (o) => {
  const parts = o.parts.map((p, i) => ({ ...p, color: paint(p.color ?? (o.parts.length > 4 ? 1 : undefined), i) }))
  const max = Math.max(...parts.map((p) => p.value))
  return withKey(o, parts.length > 4 ? [] : parts, el('div', cells('chart-round', o.label), picture(300, 260, parts.map((p, i) => {
    const reach = 18 + Math.sqrt(p.value / max) * 90
    const [x, y] = spot(150, 130, reach + 12, (i + 0.5) / parts.length)
    return el('g', { 'data-s': i }, path({ class: 'full', ...cell(p.name, show(p.value, o.unit)), style: css(p.color, { '--v': `${parts.length > 4 ? Math.round(35 + (p.value / max) * 65) : 100}%` }), d: slice(150, 130, 18, reach, i / parts.length, (i + 1) / parts.length) }), parts.length > 4 && el('text', { x, y: y + 4, 'text-anchor': Math.abs(x - 150) < 10 ? 'middle' : x > 150 ? 'start' : 'end' }, p.name))
  }))))
}

/* Columns around a circle. shape: around (columns point outward) or along (rows bend round) */
export const polar = (o) => {
  const { unit = 'number', labels, shape = 'around' } = o
  const series = colored(o.series)
  const totals = labels.map((_, i) => sum(series.map((s) => s.values[i])))
  const axis = scale(0, o.max ?? Math.max(...totals), 3)
  const [cx, cy, low, high] = [160, 140, shape === 'along' ? 28 : 34, 112]
  const n = labels.length
  const reach = (v) => low + ((high - low) * axis.at(v)) / 100
  return withKey(o, series, el('div', cells('chart-round', o.label), picture(320, 280,
    shape === 'around' && axis.ticks.slice(1).map((tick) => el('circle', { class: 'web', cx, cy, r: round(reach(tick)) })),
    labels.map((name, i) => {
      let sofar = 0
      const thick = (high - low) / n
      const text = spot(cx, cy, high + 12, (i + 0.5) / n)
      return all(
        shape === 'along' && path({ class: 'track', d: slice(cx, cy, high - (i + 0.82) * thick, high - (i + 0.1) * thick, 0, 0.75) }),
        series.map((s, k) => {
          const [from, to] = [sofar, sofar += s.values[i]]
          const d = shape === 'along' ? slice(cx, cy, high - (i + 0.82) * thick, high - (i + 0.1) * thick, (axis.at(from) / 100) * 0.75, Math.max((axis.at(from) / 100) * 0.75 + 0.002, (axis.at(to) / 100) * 0.75)) : slice(cx, cy, reach(from), reach(to), (i + 0.1) / n, (i + 0.9) / n)
          return path({ class: 'full', 'data-s': k, ...cell(series.length > 1 ? `${name}, ${s.name}` : name, show(s.values[i], unit)), style: css(s.color), d })
        }),
        shape === 'along' ? el('text', { x: cx - 8, y: round(cy - high + (i + 0.46) * thick + 4), 'text-anchor': 'end' }, name) : el('text', { x: text[0], y: text[1] + 4, 'text-anchor': Math.abs(text[0] - cx) < 10 ? 'middle' : text[0] > cx ? 'start' : 'end' }, name))
    }))))
}

/* items: { name, value } largest first, or { name, children: [] } for boxes inside boxes */
export const boxesIn = (o) => {
  const { unit = 'number', height = '20rem' } = o
  const value = (item) => item.value ?? sum(item.children.map(value))
  const nested = o.items.some((item) => item.children)
  const items = o.items.map((item, i) => ({ ...item, value: value(item), color: paint(nested ? item.color : item.color ?? 1, i) })).sort((a, b) => (nested ? b.value - a.value : 0))
  const total = sum(items.map((item) => item.value))
  const place = (b, more) => ({ left: `${b.left}%`, top: `${b.top}%`, width: `${b.width}%`, height: `${b.height}%`, ...more })
  const top = treemap(items.map((item) => item.value))
  const text = (item) => el('p', {}, el('b', {}, item.name), show(item.value, unit))
  const box = (item, at, v, name = item.name) => el('div', { ...cell(name, `${show(item.value, unit)}, ${share(item.value, total)}`), style: css(item.color, place(at, { '--v': `${Math.round(v)}%` })) }, text(item))
  return el('div', cells('chart-tree', o.label, { style: { '--height': height } }), items.map((item, i) => {
    if (!item.children) return box(item, top[i], 12 + (item.value / items[0].value) * 34)
    const inside = item.children.map((c) => ({ ...c, value: value(c), color: item.color })).sort((a, b) => b.value - a.value)
    const at = treemap(inside.map((c) => c.value), top[i].width * 1.6, top[i].height)
    return el('section', { style: css(item.color, place(top[i])) }, el('strong', {}, item.name), el('div', {}, inside.map((c, k) => box(c, at[k], 14 + (c.value / inside[0].value) * 30, `${item.name}, ${c.name}`))))
  }))
}

/* Nested items as rings. items: { name, value, children } */
export const sunburst = (o) => {
  const { unit = 'number' } = o
  const value = (item) => item.value ?? sum(item.children.map(value))
  const deep = (list) => 1 + Math.max(0, ...list.map((item) => (item.children ? deep(item.children) : 0)))
  const [total, levels] = [sum(o.items.map(value)), deep(o.items)]
  const [low, high] = [levels > 2 ? 26 : 38, 148]
  const thick = (high - low) / levels
  const draw = (list, from, level, color, trail) => {
    let at = from
    return list.map((item, i) => {
      const [a, b] = [at, at += value(item) / total]
      const c = color ?? paint(item.color, i)
      const [r0, r1] = [low + level * thick, low + (level + 1) * thick]
      const mid = (a + b) / 2
      const [x, y] = spot(150, 150, (r0 + r1) / 2, mid)
      const wide = (b - a) * Math.PI * (r0 + r1)
      const spoke = wide < item.name.length * 6.4
      const fits = spoke ? wide > 13 && item.name.length * 6 < thick : true
      return all(path({ class: 'tint', ...cell([...trail, item.name].join(', '), `${show(value(item), unit)}, ${share(value(item), total)}`), style: css(c, { '--v': `${[52, 32, 18][level] ?? 14}%` }), d: slice(150, 150, r0, r1, a, b) }),
        fits && el('text', { class: 'on', x, y, 'text-anchor': 'middle', 'dominant-baseline': 'central', transform: spoke ? `rotate(${round(mid * 360 + (mid > 0.5 ? 90 : -90))} ${x} ${y})` : null }, item.name),
        item.children && draw(item.children, a, level + 1, c, [...trail, item.name]))
    })
  }
  return el('div', cells('chart-round', o.label), picture(300, 300, draw(o.items, 0, 0, null, [])), middle(o))
}

/* Circles in circles. items: { name, value } or { name, children } */
export const circles = (o) => {
  const { unit = 'number' } = o
  const nested = o.items.some((item) => item.children)
  const item = (it, i) => {
    if (!it.children) return { ...it, r: Math.sqrt(it.value) }
    const inside = pack(it.children.map((c) => Math.sqrt(c.value) * 1.04))
    return { ...it, r: inside.radius * 1.12, value: sum(it.children.map((c) => c.value)), inside: inside.circles.map((c, k) => ({ ...c, ...it.children[k], x: c.x, y: c.y, r: c.r / 1.04 })), i }
  }
  const items = o.items.map(item)
  const all1 = pack(items.map((it) => it.r * 1.03))
  const k = 146 / all1.radius
  const dot = (name, v, x, y, size, color, tint, trail) => all(el('circle', { class: 'tint', ...cell(trail ? `${trail}, ${name}` : name, show(v, unit)), cx: round(x), cy: round(y), r: round(size), style: css(color, { '--v': `${tint}%` }) }), size > 14 && name.length * 5.8 < size * 1.95 && el('text', { class: 'on', x: round(x), y: round(y + (size > 24 ? -3 : 4)), 'text-anchor': 'middle' }, name), size > 24 && name.length * 5.8 < size * 1.95 && el('text', { x: round(x), y: round(y + 12), 'text-anchor': 'middle' }, show(v, unit)))
  return withKey(o, nested ? items.map((it, i) => ({ name: it.name, color: paint(it.color, i) })) : [], el('div', cells('chart-round', o.label), picture(300, 300, all1.circles.map((c, i) => {
    const [it, x, y] = [items[i], 150 + c.x * k, 150 + c.y * k]
    if (!it.inside) return dot(it.name, it.value, x, y, it.r * k, paint(it.color ?? 1), Math.round(14 + (it.value / Math.max(...items.map((n) => n.value))) * 34))
    return el('g', { 'data-s': i }, el('circle', { class: 'tint', ...cell(it.name, show(it.value, unit)), cx: round(x), cy: round(y), r: round(it.r * k), style: css(paint(it.color, i), { '--v': '10%' }) }), it.inside.map((n) => dot(n.name, n.value, x + n.x * k, y + n.y * k, n.r * k, paint(it.color, i), 38, it.name)))
  }))))
}

/* Seats in a half circle. parts: { name, value, color } where value is the number of seats */
export const seats = (o) => {
  const parts = colored(o.parts)
  const total = sum(parts.map((p) => p.value))
  const lanes = o.lanes ?? Math.max(3, Math.round(Math.sqrt(total / 5)))
  const reach = Array.from({ length: lanes }, (_, i) => 58 + (i * 84) / (lanes - 1))
  let left = total
  const chairs = reach.flatMap((radius, i) => {
    const count = i === lanes - 1 ? left : Math.round((radius / sum(reach)) * total)
    left -= count
    return Array.from({ length: count }, (_, k) => ({ turn: 0.75 + (count === 1 ? 0.25 : (k / (count - 1)) * 0.5), radius }))
  }).sort((a, b) => a.turn - b.turn || a.radius - b.radius)
  const size = Math.min(84 / (lanes - 1) / 2.5, (58 * Math.PI) / Math.max(1, (58 / sum(reach)) * total) / 2.4)
  let at = 0
  return withKey(o, parts, el('div', cells('chart-round seats', o.label), picture(300, 158, parts.map((p, i) => el('g', { 'data-s': i, style: css(p.color), ...cell(p.name, `${show(p.value, o.unit)} of ${show(total, o.unit)}`) }, chairs.slice(at, at += p.value).map((c) => { const [x, y] = spot(150, 150, c.radius, c.turn); return el('circle', { class: 'full', cx: x, cy: y, r: round(size) }) })))), middle(o)))
}

/* One value between two ends. shape: line, ticks or needle. zones: [{ to, color }] */
export const gauge = (o) => {
  const { value, max = 100, unit = 'percent', goal, shape = 'line', zones } = o
  const part = Math.min(1, value / max)
  const at = (p, radius) => spot(50, 50, radius, p * 0.75 - 0.375).join(' ')
  const zone = zones?.find((z) => value <= z.to) ?? zones?.at(-1)
  let from = 0
  return el('div', { class: `chart-ring gauge ${shape}`, role: 'img', 'aria-label': o.label ?? show(value, unit), style: css(paint(o.color ?? zone?.color ?? 1)) }, picture(100, 86,
    zones && shape !== 'ticks'
      ? zones.map((z) => { const [a, b] = [from, from = z.to / max]; return path({ class: 'zone', style: css(paint(z.color)), 'stroke-width': shape === 'needle' ? 9 : 3, d: arcLine(at, a + 0.006, b - 0.006, shape === 'needle' ? 43 : 49.500) }) })
      : null,
    shape === 'ticks'
      ? Array.from({ length: 45 }, (_, i) => path({ class: i / 44 <= part ? 'on' : 'off', d: `M${at(i / 44, 38)}L${at(i / 44, 47)}` }))
      : !(zones && shape === 'needle') && all(path({ class: 'track', 'stroke-width': zones ? 7 : 9, d: arcLine(at, 0, 1, zones ? 42 : 43) }), shape === 'line' && part > 0 && path({ class: 'value', 'stroke-width': zones ? 7 : 9, d: arcLine(at, 0, part, zones ? 42 : 43) })),
    shape === 'needle' && all(path({ class: 'needle', d: `M${at(part, 37)}L${at(part, -5)}` }), el('circle', { class: 'hub', cx: 50, cy: 50, r: 3.5 })),
    goal !== undefined && path({ class: 'goal', d: `M${at(goal / max, 36)}L${at(goal / max, 50)}` })),
  el('p', {}, el('strong', {}, show(value, unit)), o.small))
}
const arcLine = (at, a, b, radius) => `M${at(a, radius)}A${radius} ${radius} 0 ${(b - a) * 0.75 > 0.5 ? 1 : 0} 1 ${at(b, radius)}`

/* axes: names. series: { name, values }. max: the end of every axis */
export const radar = (o) => {
  const { axes, max = 100, unit = 'number' } = o
  const series = colored(o.series)
  const at = (i, v) => spot(150, 112, v * 86, i / axes.length)
  const web = (v) => axes.map((_, i) => at(i, typeof v === 'number' ? v : v[i] / max).join(' ')).join('L')
  return withKey(o, series, el('div', { class: 'chart-radar', role: 'img', 'aria-label': o.label ?? 'Chart' }, picture(300, 224,
    [0.25, 0.5, 0.75, 1].map((v) => (o.shape === 'circle' ? el('circle', { class: 'web', cx: 150, cy: 112, r: v * 86 }) : path({ class: 'web', d: `M${web(v)}Z` }))),
    axes.map((_, i) => path({ class: 'web', d: `M150 112L${at(i, 1).join(' ')}` })),
    series.map((s, k) => el('g', { 'data-s': k, style: css(s.color) }, path({ class: 'shape', d: `M${web(s.values)}Z` }), s.values.map((v, i) => { const [x, y] = at(i, v / max); return el('circle', { cx: x, cy: y, r: 3 }, el('title', {}, `${axes[i]}: ${show(v, unit)}`)) }))),
    axes.map((name, i) => { const [x, y] = at(i, 1.14); return el('text', { x, y: y + 4, 'text-anchor': Math.abs(x - 150) < 8 ? 'middle' : x > 150 ? 'start' : 'end' }, name) }))))
}

/* One line per item across many scales. axes: { name, from, to, unit }, rows: { name, values, group } */
export const parallel = (o) => {
  const { axes, height = '19rem' } = o
  const scales = axes.map((axis, i) => scale(axis.from ?? Math.min(...o.rows.map((row) => row.values[i])), axis.to ?? Math.max(...o.rows.map((row) => row.values[i])), 4))
  const groups = [...new Set(o.rows.map((row) => row.group).filter(Boolean))]
  const x = (i) => (i / (axes.length - 1)) * 100
  const y = (row, i) => { const at = 100 - scales[i].at(row.values[i]); return axes[i].flip ? 100 - at : at }
  return withKey(o, groups.map((name, i) => ({ name, color: paint(undefined, i) })), el('div', { class: 'chart-scroll' }, el('div', cells('chart-parallel', o.label, { style: { '--height': height } }),
    el('svg', { class: 'chart-plot live', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, o.rows.map((row) => { const g = Math.max(0, groups.indexOf(row.group)); const d = line(row.values.map((_, i) => [x(i), y(row, i)])); return el('g', { ...cell(row.name, row.values.map((v, i) => `${axes[i].name.toLowerCase()} ${show(v, axes[i].unit)}`).join(', ')), 'data-s': g, style: css(paint(row.color, g)) }, path({ class: 'reach', d }), path({ d })) })),
    axes.map((axis, i) => el('div', { class: 'chart-upright', style: { left: `${round(x(i))}%` } }, el('b', {}, axis.name), scales[i].ticks.map((tick) => el('span', { style: { bottom: `${round(axis.flip ? 100 - scales[i].at(tick) : scales[i].at(tick))}%` } }, show(tick, axis.unit))))))))
}

/* rows: { name, note, cells: [] }. The stronger the color, the more. */
export const heat = (o) => {
  const { rows: list, columns, unit = 'number', word = '', numbers, every = 1 } = o
  const max = o.max ?? Math.max(...list.flatMap((row) => row.cells.filter((v) => v !== null)))
  return el('div', cells(`chart-heat${numbers ? ' numbers' : ''}`, o.label, { style: { '--n': columns.length, '--first': o.first ?? '3rem' } }),
    numbers && all(el('span'), columns.map((text) => el('span', { class: 'top' }, text))),
    list.map((row) => all(el('span', { class: 'side' }, row.name, row.note && el('small', {}, row.note)), row.cells.map((v, i) => (v === null ? el('span') : el('i', { ...cell(`${row.name}, ${columns[i]}`, `${show(v, unit)} ${word}`.trim()), style: { '--v': `${Math.round((v / max) * (numbers ? 46 : 100))}%` } }, numbers && show(v, unit)))))),
    !numbers && all(el('span'), columns.map((text, i) => el('span', { class: 'chart-under' }, i % every === 0 && text))))
}

/* How things go together, from -1 to 1. names, values: [[]]. shape: boxes or dots */
export const matrix = (o) => {
  const { names, values, shape = 'boxes', half } = o
  return all(el('div', cells(`chart-heat numbers matrix ${shape}`, o.label, { style: { '--n': names.length, '--first': o.first ?? '5rem' } }),
    el('span'), names.map((name) => el('span', { class: 'top' }, name)),
    names.map((name, r) => all(el('span', { class: 'side' }, name), values[r].map((v, i) => (half && i > r ? el('span') : el('i', { ...cell(`${name} and ${names[i].toLowerCase()}`, v.toFixed(2)), style: css(paint(v < 0 ? 2 : 1), { '--v': `${Math.round(Math.abs(v) * (shape === 'dots' ? 100 : 52))}%`, '--d': round(Math.sqrt(Math.abs(v))) }) }, shape === 'dots' ? el('u') : v.toFixed(1))))))))
}

/* days: { date: '2027-01-01', value }, or start: '2027-01-01' with values: [] */
export const calendar = (o) => {
  const { unit = 'number', word = '' } = o
  const days = (o.days ?? o.values.map((value, i) => ({ value, date: new Date(Date.parse(`${o.start}T00:00Z`) + i * 864e5) }))).map((d) => ({ value: d.value, date: typeof d.date === 'string' ? new Date(`${d.date}T00:00Z`) : d.date }))
  const known = days.map((d) => d.value)
  const [min, max] = [Math.min(...known), Math.max(...known)]
  const lead = (days[0].date.getUTCDay() + 6) % 7
  const week = (i) => Math.floor((i + lead) / 7)
  const say = (date, more) => date.toLocaleDateString('en-US', { ...more, timeZone: 'UTC' })
  return el('div', { class: 'chart-scroll' }, el('div', cells('chart-year', o.label, { style: { '--n': Math.ceil((days.length + lead) / 7) } }),
    days.map((d, i) => d.date.getUTCDate() === 1 && el('span', { style: { 'grid-column': `${week(i) + 2} / span 4`, 'grid-row': 1 } }, say(d.date, { month: 'short' }))),
    ['Mon', 'Wed', 'Fri'].map((name, i) => el('span', { style: { 'grid-column': 1, 'grid-row': i * 2 + 2 } }, name)),
    days.map((d, i) => el('i', { ...cell(say(d.date, { weekday: 'short', month: 'short', day: 'numeric' }), `${show(d.value, unit)} ${word}`.trim()), style: { 'grid-column': week(i) + 2, 'grid-row': ((i + lead) % 7) + 2, '--v': `${Math.round(6 + ((d.value - min) / (max - min || 1)) * 94)}%` } }))))
}

/* A heat map bent into a circle. rows go outward, columns go round. */
export const clock = (o) => {
  const { rows: list, columns, unit = 'number', word = '' } = o
  const max = Math.max(...list.flatMap((row) => row.cells))
  const [low, high] = [42, 122]
  const thick = (high - low) / list.length
  const every = o.every ?? Math.ceil(columns.length / 8)
  return el('div', cells('chart-round', o.label), picture(300, 290,
    list.map((row, r) => row.cells.map((v, i) => path({ class: 'heat', ...cell(`${row.name}, ${columns[i]}`, `${show(v, unit)} ${word}`.trim()), style: { '--v': `${Math.round(5 + (v / max) * 95)}%` }, d: slice(150, 145, low + r * thick, low + (r + 1) * thick, i / columns.length, (i + 1) / columns.length) }))),
    columns.map((name, i) => { if (i % every) return null; const [x, y] = spot(150, 145, high + 11, (i + 0.5) / columns.length); return el('text', { x, y: y + 4, 'text-anchor': Math.abs(x - 150) < 14 ? 'middle' : x > 150 ? 'start' : 'end' }, name) })), middle(o))
}

/* steps: { name, value }, each smaller than the one before. shape: across or down */
export const funnel = (o) => {
  const { steps, unit = 'number', shape = 'across' } = o
  const n = steps.length
  const kept = (i) => (i ? `${round((steps[i].value / steps[0].value) * 100).toFixed(steps[i].value / steps[0].value < 0.1 ? 1 : 0)}%` : '100%')
  const read = (step, i) => cell(step.name, i ? `${share(step.value, steps[i - 1].value)} of the step before` : 'Everyone')
  if (shape === 'down') return el('div', cells('chart-funnel down', o.label), steps.map((step, i) => {
    const [a, b] = [(step.value / steps[0].value) * 50, ((steps[i + 1] ?? step).value / steps[0].value) * 50]
    return el('div', read(step, i), el('span', {}, step.name), el('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, path({ style: { '--v': `${Math.round(100 - (i / n) * 62)}%` }, d: `M${round(50 - a)} 0H${round(50 + a)}L${round(50 + b)} 100H${round(50 - b)}Z` })), el('strong', {}, show(step.value, unit)), el('small', {}, kept(i)))
  }))
  const half = (v) => Math.max(1, (v / steps[0].value) * 50)
  const edge = (side) => steps.flatMap((s, i) => [[(i / n) * 100, 50 + side * half(s.value)], [((i + 0.55) / n) * 100, 50 + side * half(s.value)]]).concat([[100, 50 + side * half(steps[n - 1].value)]])
  return el('div', cells('chart-funnel', o.label, { style: { '--n': n } }),
    el('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, path({ d: between(edge(-1), edge(1), 'smooth') })),
    steps.map((step, i) => el('div', read(step, i), el('strong', {}, show(step.value, unit)), el('span', {}, step.name), el('small', {}, kept(i)))))
}

/* Small ones, for tables and beside a number. shape: line, columns or streak */
export const spark = (o) => {
  const { values, shape = 'line' } = o
  const style = css(paint(o.color ?? 1))
  const about = { role: 'img', 'aria-label': o.label ?? 'Small chart' }
  if (shape === 'streak') return el('div', { class: 'spark-streak', ...about, style }, values.map((on) => el('i', { 'data-on': Boolean(on) })))
  const [low, high] = [Math.min(...values), Math.max(...values)]
  if (shape === 'columns') return el('div', { class: `spark-bars${o.live ? ' live' : ''}`, ...about, style }, values.map((v) => el('i', { style: { height: `${round(Math.max(3, (v / high) * 100))}%` } })))
  const spots = values.map((v, i) => [(i / (values.length - 1)) * 100, 94 - ((v - low) / (high - low || 1)) * 88])
  return el('svg', { class: 'spark', viewBox: '0 0 100 100', preserveAspectRatio: 'none', ...about, style }, o.area && path({ class: 'wash', d: `${line(spots)}V100H0Z` }), path({ d: line(spots) }))
}
