/* Charts about connections: flows, networks, chords and trees. */
import { all, cell, cells, css, el, key, paint, path, picture, show, sum } from './text.js'
import { flow, round, settle, slice, spot } from './math.js'

/* links: { from, to, value }. columns: [[{ id, name, value, color }]] if you want to set them yourself */
export const flows = (o) => {
  const { unit = 'number', height = '24rem', links } = o
  const names = [...new Set(links.flatMap((l) => [l.from, l.to]))]
  const depth = {}
  const level = (id) => (depth[id] ??= Math.max(-1, ...links.filter((l) => l.to === id).map((l) => level(l.from))) + 1)
  const size = (id) => Math.max(sum(links.filter((l) => l.from === id).map((l) => l.value)), sum(links.filter((l) => l.to === id).map((l) => l.value)))
  let next = 0
  const columns = (o.columns ?? names.reduce((list, id) => { (list[level(id)] ??= []).push({ id, name: id, value: size(id), color: level(id) ? 'muted' : o.colors?.[id] ?? (next < 4 ? ++next : 'muted') }); return list }, [])).map((nodes) => nodes.map((n) => ({ ...n, color: paint(n.color ?? 'muted') })))
  const { boxes, ribbons } = flow(columns, links)
  const last = columns.length - 1
  return el('div', { class: 'chart-scroll' }, el('div', cells('chart-flow', o.label, { style: { '--height': height } }),
    el('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, ribbons.map((r) => path({ d: r.d, style: css(r.color), ...cell(r.name, show(r.value, unit)) }))),
    boxes.map((box) => el('div', { 'data-last': box.column === last, style: css(box.color, { left: `${round((box.column / last) * 100)}%`, top: `${round(box.top)}%`, height: `${round(box.height)}%` }) }, el('p', {}, el('b', {}, box.name), ' ', show(box.value, unit))))))
}

/* nodes: { id, name, group, size }, links: { from, to, value }. shape: free or circle */
export const network = (o) => {
  const [width, height] = [420, 320]
  const groups = [...new Set(o.nodes.map((n) => n.group).filter(Boolean))]
  const largest = Math.max(...o.nodes.map((n) => n.size ?? 1))
  const strong = Math.max(...o.links.map((l) => l.value ?? 1))
  const nodes = o.nodes.map((n) => ({ name: n.id, ...n, r: 5 + Math.sqrt((n.size ?? 1) / largest) * (o.nodes.some((k) => k.size) ? 11 : 3), s: Math.max(0, groups.indexOf(n.group)) }))
  const ring = o.shape === 'circle'
  const at = ring ? Object.fromEntries([...nodes].sort((a, b) => a.s - b.s).map((n, i) => { const [x, y] = spot(width / 2, height / 2, 118, i / nodes.length); return [n.id, { x, y, turn: i / nodes.length }] })) : settle(nodes, o.links, width, height)
  const near = (id) => new Set(o.links.flatMap((l) => (l.from === id ? [l.to] : l.to === id ? [l.from] : [])))
  return all((o.legend ?? groups.length > 1) && !o.bare && key(groups.map((g, i) => [g, paint(undefined, i)])), el('div', cells(`chart-net${ring ? ' in-circle' : ''}`, o.label, { 'data-net': true }), picture(width, height,
    o.links.map((l) => { const [a, b] = [at[l.from], at[l.to]]; return path({ class: 'tie', 'data-from': l.from, 'data-to': l.to, 'stroke-width': round(1 + ((l.value ?? 1) / strong) * (o.links.some((k) => k.value) ? 3 : 0.4)), d: ring ? `M${round(a.x)} ${round(a.y)}Q${width / 2} ${height / 2} ${round(b.x)} ${round(b.y)}` : `M${round(a.x)} ${round(a.y)}L${round(b.x)} ${round(b.y)}` }) }),
    nodes.map((n) => {
      const p = at[n.id]
      const side = ring && Math.abs(p.x - width / 2) > 12 ? (p.x > width / 2 ? 'start' : 'end') : 'middle'
      const list = [...near(n.id)]
      return el('g', { class: 'node', 'data-node': n.id, 'data-s': n.s, ...cell(n.name, n.note ?? `${list.length} ${list.length === 1 ? 'link' : 'links'}`), style: css(paint(n.color, n.s)), transform: `translate(${round(p.x)} ${round(p.y)})` },
        el('circle', { r: round(n.r) }), (o.names ?? true) && el('text', { x: side === 'middle' ? 0 : side === 'start' ? n.r + 5 : -n.r - 5, y: side === 'middle' ? (ring && p.y < height / 2 ? -n.r - 6 : n.r + 12) : 4, 'text-anchor': side }, n.name))
    }))))
}

/* Who gives to whom. names, values: values[from][to] */
export const chord = (o) => {
  const { names, values, unit = 'number' } = o
  const totals = values.map((row) => sum(row))
  const gap = 0.012
  const share = (1 - gap * names.length) / sum(totals)
  let at = 0
  const groups = names.map((name, i) => { const from = at; const inside = values[i].map((v) => { const a = at; at += v * share; return [a, at] }); const to = at; at += gap; return { name, from, to, inside, color: paint(o.colors?.[i], i) } })
  const [c, out, low] = [160, 116, 104]
  const p = (turn) => spot(c, 150, low, turn).join(' ')
  const arc = ([a, b]) => `A${low} ${low} 0 ${b - a > 0.5 ? 1 : 0} 1 ${p(b)}`
  return el('div', cells('chart-round chord', o.label), picture(320, 300,
    groups.flatMap((g, i) => groups.slice(i).map((h, k) => {
      const j = i + k
      if (!values[i][j] && !values[j][i]) return null
      const [a, b] = [g.inside[j], h.inside[i]]
      const lead = values[i][j] >= values[j][i] ? g : h
      return path({ class: 'ribbon', 'data-s': groups.indexOf(lead), ...cell(i === j ? `${g.name}, among themselves` : `${g.name} and ${h.name}`, i === j ? show(values[i][i], unit) : `${show(values[i][j], unit)} one way, ${show(values[j][i], unit)} back`), style: css(lead.color), d: `M${p(a[0])}${arc(a)}Q${c} 150 ${p(b[0])}${arc(b)}Q${c} 150 ${p(a[0])}Z` })
    })),
    groups.map((g, i) => { const [x, y] = spot(c, 150, out + 10, (g.from + g.to) / 2); return all(path({ class: 'full', 'data-s': i, ...cell(g.name, show(totals[i], unit)), style: css(g.color), d: slice(c, 150, low + 2, out, g.from, g.to) }), el('text', { x, y: y + 4, 'text-anchor': Math.abs(x - c) < 10 ? 'middle' : x > c ? 'start' : 'end' }, g.name)) })))
}

/* root: { name, value, children }. shape: right, down or round. lines: curves or corners */
export const tree = (o) => {
  const { shape = 'right', lines = 'curves', unit } = o
  const list = []
  let leaf = 0
  const walk = (item, depth, parent, trail) => {
    const node = { ...item, depth, parent, trail }
    list.push(node)
    const kids = (item.children ?? []).map((c) => walk(c, depth + 1, node, [...trail, item.name]))
    node.at = kids.length ? (kids[0].at + kids.at(-1).at) / 2 : leaf++
    node.last = !kids.length
    return node
  }
  walk(o.root, 0, null, [])
  const deep = Math.max(...list.map((n) => n.depth))
  const longest = (depth) => Math.max(...list.filter((n) => n.depth === depth).map((n) => n.name.length)) * 6.6
  const size = { right: [deep * 150 + longest(0) + longest(deep) + 40, leaf * 27 + 6], down: [leaf * 74, deep * 88 + 56], round: [460, 420] }[shape]
  const place = (n) => ({ right: () => [longest(0) + 14 + n.depth * 150, 16 + n.at * 27], down: () => [37 + n.at * 74, 24 + n.depth * 88], round: () => spot(230, 210, (n.depth / deep) * 145, n.at / leaf) })[shape]()
  for (const n of list) [n.x, n.y] = place(n)
  const link = (n) => {
    const p = n.parent
    if (shape === 'round') { const [ax, ay] = spot(230, 210, ((p.depth + 0.5) / deep) * 145, p.at / leaf); const [bx, by] = spot(230, 210, ((p.depth + 0.5) / deep) * 145, n.at / leaf); return p.depth ? `M${p.x} ${p.y}C${ax} ${ay} ${bx} ${by} ${n.x} ${n.y}` : `M${p.x} ${p.y}L${n.x} ${n.y}` }
    const [mx, my] = [(p.x + n.x) / 2, (p.y + n.y) / 2].map(round)
    if (lines === 'corners') return shape === 'right' ? `M${round(p.x)} ${round(p.y)}H${mx}V${round(n.y)}H${round(n.x)}` : `M${round(p.x)} ${round(p.y)}V${my}H${round(n.x)}V${round(n.y)}`
    return shape === 'right' ? `M${round(p.x)} ${round(p.y)}C${mx} ${round(p.y)} ${mx} ${round(n.y)} ${round(n.x)} ${round(n.y)}` : `M${round(p.x)} ${round(p.y)}C${round(p.x)} ${my} ${round(n.x)} ${my} ${round(n.x)} ${round(n.y)}`
  }
  const text = (n) => {
    if (shape === 'round') { const turn = n.at / leaf; if (!n.depth) return { x: 0, y: -10, 'text-anchor': 'middle' }; const flip = turn > 0.5; return n.last ? { x: flip ? -9 : 9, y: 4, 'text-anchor': flip ? 'end' : 'start', transform: `rotate(${round(turn * 360 + (flip ? 90 : -90))})` } : { x: 0, y: -9, 'text-anchor': 'middle' } }
    if (shape === 'down') return { x: 0, y: n.last ? 19 : -11, 'text-anchor': 'middle' }
    return n.depth === 0 ? { x: -10, y: 4, 'text-anchor': 'end' } : n.last ? { x: 10, y: 4 } : { x: 0, y: -9, 'text-anchor': 'middle' }
  }
  return el('div', { class: 'chart-scroll' }, el('div', cells(`chart-branches ${shape}`, o.label, { style: { '--w': `${Math.round(size[0])}px` } }), picture(Math.round(size[0]), Math.round(size[1]),
    list.slice(1).map((n) => path({ class: 'tie', d: link(n) })),
    list.map((n) => el('g', { class: `node${n.last ? ' last' : ''}`, ...cell(n.name, n.note ?? (n.value !== undefined ? show(n.value, unit) : n.trail.length ? `in ${n.trail.join(', ')}` : `${list.length - 1} below`)), transform: `translate(${round(n.x)} ${round(n.y)})` }, el('circle', { r: n.last ? 3.5 : 4.500 }), el('text', text(n), n.name))))))
}

/* Time spent, layer on layer. root: { name, value, children } */
export const flame = (o) => {
  const { root, unit = 'number' } = o
  const lanes = []
  const walk = (item, from, depth, s) => {
    ;(lanes[depth] ??= []).push({ ...item, from, s })
    let at = from
    ;(item.children ?? []).forEach((c, i) => { walk(c, at, depth + 1, depth ? s : i % 4); at += c.value })
  }
  walk(root, 0, 0, 0)
  return el('div', cells('chart-flame', o.label), lanes.map((lane, depth) => el('div', {}, lane.map((n) => el('div', { ...cell(n.name, `${show(n.value, unit)}, ${Math.round((n.value / root.value) * 100)}%`), style: css(depth ? paint(undefined, n.s) : 'var(--ui-muted)', { left: `${round((n.from / root.value) * 100)}%`, width: `${round((n.value / root.value) * 100)}%`, '--v': `${depth ? Math.max(16, 46 - depth * 8) : 18}%` }) }, el('span', {}, n.name))))))
}
