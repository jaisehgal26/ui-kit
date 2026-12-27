/* Charts with a scale: lines, columns, candles, boxes, dots and time. */
import { all, cell, css, el, key, keyOf, paint, path, plot, show, sum } from './text.js'
import { between, fit, line, quantile, round, scale, span } from './math.js'

const colored = (series) => series.map((s, i) => ({ ...s, color: paint(s.color, i) }))
const hasKey = (o, n) => (o.legend ?? n > 1) && !o.bare

/* The scale, the lines behind the chart, and the names under it */
export const frame = ({ label = 'Chart', labels, readout, axis, unit, height = '16rem', kind, every = 1, bare, range, target, notes = [], names, plain }, ...parts) => {
  const at = (i) => (kind === 'line' ? (i / (labels.length - 1 || 1)) * 100 : ((i + 0.5) / labels.length) * 100)
  const data = { kind, labels, series: readout.map((s) => ({ name: s.name, color: s.color, values: s.values.map((v) => (v === null || v === undefined ? null : typeof v === 'string' ? v : show(v, s.unit ?? unit))) })) }
  return el('figure', { class: ['chart-frame', (bare || plain) && 'bare', names && 'names', names === 'both' && 'both'].filter(Boolean).join(' ') },
    el('div', { class: 'chart-area', role: 'img', tabindex: '0', 'aria-label': label, 'data-points': JSON.stringify(data), 'data-range': range && JSON.stringify({ values: range.values, unit: range.unit ?? unit, name: range.name }), style: { '--height': height } },
      axis && axis.ticks.map((tick) => el('div', { class: `chart-line${tick === 0 && axis.low < 0 ? ' zero' : ''}`, style: { bottom: `${round(axis.at(tick))}%` } }, !bare && !plain && el('span', {}, show(tick, axis.unit ?? unit)))),
      parts,
      target && el('div', { class: 'chart-target', style: { bottom: `${round(axis.at(target.value))}%` } }, el('span', {}, target.text)),
      notes.map((note) => el('div', { class: 'chart-mark', 'data-side': note.side, style: { left: `${round(at(note.at))}%` } }, el('span', {}, note.text)))),
    !bare && el('div', { class: 'chart-x', 'aria-hidden': 'true', 'data-long': labels.some((text) => String(text).length > 10) }, labels.map((text, i) => i % every === 0 && el('span', { style: { left: `${round(at(i))}%` }, 'data-edge': kind === 'line' && i === 0 ? 'start' : kind === 'line' && i === labels.length - 1 ? 'end' : null }, text))))
}

/* zoom: [from, to] in percent. Cuts every list down to the part in view. */
const cut = (o, n) => {
  if (!o.zoom) return [0, n]
  const from = Math.min(n - 2, Math.floor((o.zoom[0] / 100) * n))
  return [Math.max(0, from), Math.max(from + 2, Math.ceil((o.zoom[1] / 100) * n))]
}
const zoomable = (o, values, main) => {
  if (!o.zoom || o.bare) return main
  const [low, high] = [Math.min(...values), Math.max(...values)]
  const spots = values.map((v, i) => [(i / (values.length - 1)) * 100, 92 - ((v - low) / (high - low || 1)) * 80])
  return all(el('div', { class: 'chart-main' }, main), el('div', { class: 'chart-zoom', style: { '--a': `${o.zoom[0]}%`, '--b': `${o.zoom[1]}%` } },
    plot(path({ class: 'wash', style: css(paint(1)), d: `${line(spots)}V100H0Z` }), path({ style: css(paint(1)), d: line(spots) })),
    el('div', { class: 'chart-window' }),
    ['Start', 'End'].map((name, i) => el('input', { type: 'range', min: 0, max: 100, value: String(o.zoom[i]), 'aria-label': `${name} of the part in view` }))))
}

export const lines = (o) => {
  const [a, b] = cut(o, o.labels.length)
  const labels = o.labels.slice(a, b)
  const every = o.every ?? Math.ceil(labels.length / 6)
  const series = colored(o.series).map((s) => ({ shape: o.shape, area: o.area, ...s, all: s.values, values: s.values.slice(a, b) }))
  const band = o.band && { ...o.band, name: o.band.name ?? 'Range', color: paint(o.band.color), low: o.band.low.slice(a, b), high: o.band.high.slice(a, b) }
  const { unit = 'number', stack, names, target } = o
  const totals = labels.map((_, i) => sum(series.map((s) => s.values[i])))
  const drawn = stack === 'share' ? series.map((s) => ({ ...s, unit: 'percent', values: s.values.map((v, i) => (v / totals[i]) * 100) })) : series
  const there = (v) => v !== null && v !== undefined
  const highs = stack ? (stack === 'share' ? [100] : totals) : [...drawn.flatMap((s) => s.values), ...(band?.high ?? []), target?.value ?? 0].filter(there)
  const lows = stack ? [0] : [...drawn.flatMap((s) => s.values), ...(band?.low ?? [])].filter(there)
  const axis = { ...span(Math.min(0, ...lows), Math.max(...highs), { from: o.from, to: o.to }), unit: o.scaleUnit ?? (stack === 'share' ? 'percent' : unit) }
  const x = (i) => (i / (labels.length - 1)) * 100
  const spots = (values) => values.map((v, i) => (there(v) ? [x(i), 100 - axis.at(v)] : null))
  const floor = labels.map(() => 0)
  const layers = stack ? drawn.map((s) => { const low = [...floor]; s.values.forEach((v, i) => { floor[i] += v }); return { ...s, low, high: [...floor] } }) : []
  const base = 100 - axis.at(Math.max(axis.low, 0))
  const readout = [...drawn, ...(band ? [{ name: `${band.name}, low`, color: band.color, values: band.low }, { name: `${band.name}, high`, color: band.color, values: band.high }] : [])]
  const main = frame({ ...o, notes: o.notes?.filter((n) => n.at >= a && n.at < b).map((n) => ({ ...n, at: n.at - a })), labels, axis, every, unit, kind: 'line', readout },
    plot(
      band && path({ class: 'band', style: css(band.color), d: between(spots(band.high).filter(Boolean), spots(band.low).filter(Boolean), band.shape) }),
      layers.map((s, i) => path({ class: 'layer', 'data-s': i, style: css(s.color), d: between(spots(s.high), spots(s.low), s.shape) })),
      !stack && drawn.map((s, i) => el('g', { 'data-s': i, style: css(s.color) },
        s.area && path({ class: 'wash', d: between(spots(s.values).filter(Boolean), s.values.map((v, k) => (there(v) ? [x(k), base] : null)).filter(Boolean), s.shape) }),
        path({ class: [s.faint && 'faint', s.dashed && 'dashed'].filter(Boolean).join(' '), d: line(spots(s.values), s.shape) })))),
    !stack && drawn.map((s, i) => {
      const last = s.values.findLastIndex(there)
      const spot = css(s.color, { left: `${round(x(last))}%`, bottom: `${round(axis.at(s.values[last]))}%` })
      return el('span', { 'data-s': i },
        o.dots ? s.values.map((v, k) => there(v) && el('i', { class: 'chart-dot small', style: css(s.color, { left: `${round(x(k))}%`, bottom: `${round(axis.at(v))}%` }) })) : !s.faint && !s.dashed && el('i', { class: 'chart-dot', style: spot }),
        names && el('b', { class: 'chart-name', style: spot }, s.name))
    }))
  return all(hasKey(o, names ? 0 : series.length) && key(keyOf(series)), zoomable(o, series[0].all, main))
}

/* Layers around a middle line, for how a mix changes */
export const river = (o) => {
  const series = colored(o.series)
  const totals = o.labels.map((_, i) => sum(series.map((s) => s.values[i])))
  const top = Math.max(...totals)
  const at = o.labels.map((_, i) => (top - totals[i]) / 2)
  const x = (i) => (i / (o.labels.length - 1)) * 100
  return all(hasKey(o, 2) && key(keyOf(series)), frame({ ...o, plain: true, kind: 'line', every: o.every ?? Math.ceil(o.labels.length / 6), readout: series },
    plot(series.map((s, k) => {
      const low = at.map((v, i) => [x(i), (v / top) * 100])
      s.values.forEach((v, i) => { at[i] += v })
      return path({ class: 'layer', 'data-s': k, style: css(s.color), d: between(low, at.map((v, i) => [x(i), (v / top) * 100]), 'smooth') })
    }))))
}

/* Places over time. values: 1 is first. */
export const ranks = (o) => {
  const last = o.labels.length - 1
  const n = Math.max(...o.series.flatMap((s) => s.values))
  const picked = (s, i) => (o.pick ? o.pick.includes(s.name) : i < 4)
  let used = 0
  const series = o.series.map((s, i) => ({ ...s, on: picked(s, i), color: s.color ? paint(s.color) : picked(s, i) ? paint(undefined, used++) : 'var(--ui-muted)' }))
  const y = (v) => ((v - 0.5) / n) * 100
  const nth = (v) => `${v}${['th', 'st', 'nd', 'rd'][v % 10 > 3 || Math.floor((v % 100) / 10) === 1 ? 0 : v % 10]}`
  return frame({ height: `${n * 2.5}rem`, ...o, plain: true, names: 'both', kind: 'line', every: o.every ?? 1, readout: [...series].sort((a, b) => a.values[last] - b.values[last]).map((s) => ({ ...s, values: s.values.map(nth) })) },
    plot(series.map((s) => path({ class: s.on ? 'thick' : 'faint', style: css(s.color), d: line(s.values.map((v, i) => [(i / last) * 100, y(v)]), 'smooth') }))),
    series.map((s) => all(s.values.map((v, i) => el('i', { class: `chart-dot${s.on ? '' : ' small'}`, style: css(s.color, { left: `${round((i / last) * 100)}%`, bottom: `${round(100 - y(v))}%` }) })),
      [0, last].map((i) => el('b', { class: `chart-name${i ? '' : ' first'}`, style: { left: i ? '100%' : '0%', bottom: `${round(100 - y(s.values[i]))}%` } }, s.name)))))
}

export const columns = (o) => {
  const [a, b] = cut(o, o.labels.length)
  const labels = o.labels.slice(a, b)
  const { unit = 'number', group, pick, numbers, target, tight } = o
  const given = colored(o.series).map((s) => ({ ...s, all: s.values, values: s.values.slice(a, b) }))
  const totals = labels.map((_, i) => sum(given.map((s) => s.values[i])))
  const series = o.share ? given.map((s) => ({ ...s, unit: 'percent', values: s.values.map((v, i) => (v / totals[i]) * 100) })) : given
  const over = (o.lines ?? []).map((l, i) => ({ thin: true, ...l, color: paint(l.color ?? 'ink', i), values: l.values.slice(a, b) }))
  const up = labels.map((_, i) => (group ? Math.max(0, ...series.map((s) => s.values[i])) : sum(series.map((s) => Math.max(0, s.values[i])))))
  const down = labels.map((_, i) => (group ? Math.min(0, ...series.map((s) => s.values[i])) : sum(series.map((s) => Math.min(0, s.values[i])))))
  const flat = over.flatMap((l) => l.values)
  const axis = { ...(o.share ? scale(0, 100) : scale(Math.min(...down, ...flat, 0), Math.max(...up, ...flat, target?.value ?? 0))), unit: o.scaleUnit ?? (o.share ? 'percent' : unit) }
  const size = (v) => (Math.abs(v) / (axis.high - axis.low)) * 100
  const main = frame({ ...o, labels, axis, unit, kind: 'bar', every: o.every ?? Math.ceil(labels.length / 10), readout: [...series, ...over] },
    el('div', { class: `chart-bars${group ? ' group' : ''}${tight ? ' tight' : ''}` }, labels.map((_, i) => {
      const pile = { up: 0, down: 0 }
      return el('div', { class: 'chart-col', 'data-pale': pick !== undefined && pick !== i + a },
        series.map((s, k) => {
          const v = s.values[i]
          if (!v) return group && el('i', { class: 'none' })
          const way = v < 0 ? 'down' : 'up'
          const start = group ? 0 : pile[way]
          pile[way] += v
          const end = group || !series.slice(k + 1).some((next) => next.values[i] * v > 0)
          return el('i', { 'data-s': k, 'data-way': way, 'data-end': end, style: css(s.color, { bottom: `${round(axis.at(way === 'up' ? start : start + v))}%`, height: `${round(size(v))}%` }) })
        }),
        numbers && el('span', { class: 'chart-number', style: { bottom: `${round(axis.at(up[i]))}%` } }, show(up[i], unit)))
    })),
    over.length > 0 && plot(over.map((l, k) => {
      const d = line(l.values.map((v, i) => [((i + 0.5) / labels.length) * 100, 100 - axis.at(v)]))
      return el('g', { 'data-s': series.length + k, style: css(l.color) }, path({ class: 'halo', d }), path({ class: l.dashed ? 'dashed' : '', d }))
    })))
  return all(hasKey(o, series.length + over.length) && key(keyOf([...series, ...over])), zoomable(o, o.labels.map((_, i) => sum(given.map((s) => s.all[i]))), main))
}

/* Counts raw values in ranges of the same width */
export const histogram = ({ values, bins = 10, name = 'Count', color, ...o }) => {
  const steps = scale(Math.min(...values), Math.max(...values), bins)
  const size = steps.ticks[1] - steps.ticks[0]
  const counts = steps.ticks.slice(0, -1).map((low, i, list) => values.filter((v) => v >= low && (v < low + size || (i === list.length - 1 && v === low + size))).length)
  return columns({ ...o, tight: true, unit: 'number', labels: steps.ticks.slice(0, -1).map((low) => `${show(low, 'decimal')} to ${show(low + size, o.unit ?? 'decimal')}`), every: o.every ?? Math.ceil(counts.length / 4), series: [{ name, color, values: counts }] })
}

/* steps: { name, value } where total: true draws the sum so far from zero */
export const waterfall = ({ steps, unit = 'number', ...o }) => {
  let sofar = 0
  const bars = steps.map((step) => {
    const from = step.total ? 0 : sofar
    sofar = step.total ? step.value ?? sofar : sofar + step.value
    return { ...step, from, to: sofar, value: step.value ?? sofar, color: paint(step.color ?? (step.total ? 1 : step.value < 0 ? 2 : 3)) }
  })
  const low = (b) => Math.min(b.from, b.to)
  const high = (b) => Math.max(b.from, b.to)
  const axis = scale(Math.min(0, ...bars.map(low)), Math.max(...bars.map(high)))
  return el('div', { class: 'chart-scroll' }, el('div', { class: 'chart-wide', style: { '--min': `${bars.length * 4.25}rem` } }, frame({ ...o, axis, unit, labels: bars.map((b) => b.name), kind: 'bar', readout: [{ name: 'Change', color: paint(2), values: bars.map((b) => (b.total ? null : b.value)) }, { name: 'Total so far', color: paint(1), values: bars.map((b) => b.to) }] },
    el('div', { class: 'chart-bars waterfall' }, bars.map((b, i) => el('div', { class: 'chart-col' },
      el('i', { 'data-way': 'up', 'data-end': true, style: css(b.color, { bottom: `${round(axis.at(low(b)))}%`, height: `${round(axis.at(high(b)) - axis.at(low(b)))}%` }) }),
      i < bars.length - 1 && el('u', { style: { bottom: `${round(axis.at(b.to))}%` } }),
      el('span', { class: 'chart-number', style: { bottom: `${round(axis.at(high(b)))}%` } }, `${!b.total && b.value > 0 ? '+' : ''}${show(b.value, unit)}`)))))))
}

/* days: { name, open, high, low, close, volume }. shape: candles or bars */
export const candles = (o) => {
  const [a, b] = cut(o, o.days.length)
  const days = o.days.slice(a, b)
  const { unit = 'price', average = [], shape = 'candles' } = o
  const means = average.map((n, k) => ({ name: `Average of ${n} days`, thin: true, color: paint(k + 2), values: days.map((_, i) => (i + a + 1 < n ? null : sum(o.days.slice(i + a + 1 - n, i + a + 1).map((d) => d.close)) / n)) }))
  const axis = { ...scale(Math.min(...days.map((d) => d.low)), Math.max(...days.map((d) => d.high))), unit: o.scaleUnit ?? unit }
  const loud = Math.max(...days.map((d) => d.volume ?? 0))
  const pick = (name) => days.map((d) => d[name])
  const main = frame({ height: '18rem', ...o, axis, unit, labels: pick('name'), kind: 'bar', every: o.every ?? Math.ceil(days.length / 6), readout: [...['open', 'high', 'low', 'close'].map((name) => ({ name: name[0].toUpperCase() + name.slice(1), values: pick(name) })), ...(loud ? [{ name: 'Volume', unit: 'short', values: pick('volume') }] : []), ...means] },
    el('div', { class: `chart-bars candles ${shape}` }, days.map((d) => {
      const [low, high] = [Math.min(d.open, d.close), Math.max(d.open, d.close)]
      return el('div', { class: 'chart-col', 'data-way': d.close < d.open ? 'down' : 'up' },
        loud > 0 && el('s', { style: { height: `${round((d.volume / loud) * 18)}%` } }),
        el('u', { style: { bottom: `${round(axis.at(d.low))}%`, height: `${round(axis.at(d.high) - axis.at(d.low))}%` } }),
        shape === 'bars'
          ? all(el('em', { style: { bottom: `${round(axis.at(d.open))}%` } }), el('em', { 'data-close': true, style: { bottom: `${round(axis.at(d.close))}%` } }))
          : el('i', { style: { bottom: `${round(axis.at(low))}%`, height: `${round(axis.at(high) - axis.at(low))}%` } }))
    })),
    means.length > 0 && plot(means.map((m, k) => path({ 'data-s': k, class: 'thin', style: css(m.color), d: line(m.values.map((v, i) => (v === null ? null : [((i + 0.5) / days.length) * 100, 100 - axis.at(v)]))) }))))
  return all(hasKey(o, means.length ? 2 : 0) && key(keyOf(means)), zoomable(o, o.days.map((d) => d.close), main))
}

/* rows: { name, values } or { name, low, q1, middle, q3, high, far: [] } */
export const boxes = (o) => {
  const { unit = 'number' } = o
  const rows = o.rows.map((row) => {
    if (!row.values) return { far: [], ...row }
    const list = [...row.values].sort((a, b) => a - b)
    const [q1, middle, q3] = [0.25, 0.5, 0.75].map((share) => quantile(list, share))
    const near = list.filter((v) => v >= q1 - 1.5 * (q3 - q1) && v <= q3 + 1.5 * (q3 - q1))
    return { name: row.name, color: row.color, q1, middle, q3, low: near[0], high: near.at(-1), far: list.filter((v) => !near.includes(v)) }
  })
  const every = rows.flatMap((row) => [row.low, row.high, ...row.far])
  const axis = { ...scale(o.from ?? Math.min(...every), Math.max(...every)), unit: o.scaleUnit ?? unit }
  const read = [['Highest', 'high'], ['Upper quarter', 'q3'], ['Middle', 'middle'], ['Lower quarter', 'q1'], ['Lowest', 'low']]
  return frame({ ...o, axis, unit, labels: rows.map((row) => row.name), kind: 'bar', readout: read.map(([name, k]) => ({ name, values: rows.map((row) => row[k]) })) },
    el('div', { class: 'chart-bars boxes' }, rows.map((row) => el('div', { class: 'chart-col', style: css(paint(row.color)) },
      el('u', { style: { bottom: `${round(axis.at(row.low))}%`, height: `${round(axis.at(row.high) - axis.at(row.low))}%` } }),
      el('i', { style: { bottom: `${round(axis.at(row.q1))}%`, height: `${round(axis.at(row.q3) - axis.at(row.q1))}%` } }),
      el('em', { style: { bottom: `${round(axis.at(row.middle))}%` } }),
      row.far.map((v) => el('b', { style: { bottom: `${round(axis.at(v))}%` } }))))))
}

/* rows: { name, value, low, high }. bars: true draws columns under the ranges */
export const errors = (o) => {
  const { unit = 'number', rows } = o
  const axis = { ...scale(o.bars ? 0 : o.from ?? Math.min(...rows.map((row) => row.low)), Math.max(...rows.map((row) => row.high))), unit: o.scaleUnit ?? unit }
  return frame({ ...o, axis, unit, labels: rows.map((row) => row.name), kind: 'bar', readout: [{ name: 'Value', color: paint(1), values: rows.map((row) => row.value) }, { name: 'Between', values: rows.map((row) => `${show(row.low, unit)} and ${show(row.high, unit)}`) }] },
    el('div', { class: `chart-bars errors${o.bars ? ' on-bars' : ''}` }, rows.map((row) => el('div', { class: 'chart-col', style: css(paint(row.color)) },
      o.bars && el('i', { 'data-way': 'up', 'data-end': true, style: { bottom: 0, height: `${round(axis.at(row.value))}%` } }),
      el('u', { style: { bottom: `${round(axis.at(row.low))}%`, height: `${round(axis.at(row.high) - axis.at(row.low))}%` } }),
      !o.bars && el('b', { style: { bottom: `${round(axis.at(row.value))}%` } })))))
}

/* The field for dots: two scales with a name each */
const field = ({ label, x, y, height = '20rem', bare }, across, upward, ...parts) => el('figure', { class: `chart-frame${bare ? ' bare' : ''}` },
  !bare && el('p', { class: 'chart-axis' }, y.name),
  el('div', { class: 'chart-area chart-field', role: 'group', tabindex: '0', 'aria-label': label ?? 'Chart', 'data-cells': true, style: { '--height': height } },
    upward.ticks.map((tick) => el('div', { class: 'chart-line', style: { bottom: `${round(upward.at(tick))}%` } }, !bare && el('span', {}, show(tick, y.unit)))), parts),
  !bare && el('div', { class: 'chart-x', 'aria-hidden': 'true' }, across.ticks.map((tick, i) => el('span', { 'data-edge': i === 0 ? 'start' : i === across.ticks.length - 1 ? 'end' : null, style: { left: `${round(across.at(tick))}%` } }, show(tick, x.unit)))),
  !bare && el('p', { class: 'chart-axis end' }, x.name))
const axes = ({ points, x, y }) => [[x, 'x'], [y, 'y']].map(([axis, k]) => span(Math.min(0, ...points.map((p) => p[k])), Math.max(...points.map((p) => p[k])), axis))

/*
  points: { name, x, y, size, group, color, tag } where tag: 'right' or 'left' writes the name beside the dot
  split:  { x, y, names: [top left, top right, bottom left, bottom right] }
  trend:  'line' or 'curve'
*/
export const scatter = (o) => {
  const { points, split, trend, bare } = o
  const [x, y] = [{ name: 'x', ...o.x }, { name: 'y', ...o.y }]
  const [across, upward] = axes({ points, x, y })
  const groups = [...new Set(points.map((p) => p.group).filter((g) => typeof g === 'string'))]
  const largest = Math.max(...points.map((p) => p.size ?? 0))
  const best = trend && fit(points, trend === 'curve')
  const [first, last] = [Math.min(...points.map((p) => p.x)), Math.max(...points.map((p) => p.x))]
  return all(hasKey(o, groups.length) && key(groups.map((g, i) => [g, paint(undefined, i)])), field({ ...o, x, y }, across, upward,
    split && all(el('div', { class: 'chart-split', style: { left: `${across.at(split.x)}%` } }), el('div', { class: 'chart-split flat', style: { bottom: `${upward.at(split.y)}%` } }), split.names.map((name, i) => el('span', { class: 'chart-corner', 'data-corner': i }, name))),
    best && plot(path({ class: 'faint', d: line(Array.from({ length: trend === 'curve' ? 25 : 2 }, (_, i, list) => first + ((last - first) * i) / (trend === 'curve' ? 24 : 1)).map((v) => [across.at(v), 100 - upward.at(best(v))])) })),
    points.map((p) => {
      const d = p.size ? 0.75 + Math.sqrt(p.size / largest) * 2.75 : 0.625
      const g = typeof p.group === 'string' ? groups.indexOf(p.group) : p.group
      return el('i', { class: `chart-point${p.size ? ' bubble' : ''}`, ...cell(p.name ?? 'Point', `${show(p.x, x.unit)} ${x.name.toLowerCase()}, ${show(p.y, y.unit)} ${y.name.toLowerCase()}`), 'data-s': g, style: css(paint(p.color, g ?? 0), { left: `${round(across.at(p.x))}%`, bottom: `${round(upward.at(p.y))}%`, width: `${round(d)}rem`, height: `${round(d)}rem` }) }, p.tag && !bare && el('b', { 'data-side': p.tag }, p.name))
    })))
}

/* Many dots, counted in hexagons. size: how many fit across */
export const hexbin = (o) => {
  const [x, y] = [{ name: 'x', ...o.x }, { name: 'y', ...o.y }]
  const [across, upward] = axes({ points: o.points, x, y })
  const wide = 100 / (o.size ?? 18)
  const tall = (wide * 2) / Math.sqrt(3) * 1.6
  const bins = {}
  for (const p of o.points) {
    const [px, py] = [across.at(p.x), 100 - upward.at(p.y)]
    const near = [Math.floor(py / (tall * 0.75)), Math.ceil(py / (tall * 0.75))].map((row) => { const off = row % 2 ? wide / 2 : 0; return [Math.round((px - off) / wide) * wide + off, row * tall * 0.75] }).sort((a, b) => Math.hypot(a[0] - px, (a[1] - py) / 1.6) - Math.hypot(b[0] - px, (b[1] - py) / 1.6))[0]
    const id = near.map(round).join(' ')
    bins[id] ??= { at: near, n: 0 }
    bins[id].n++
  }
  const max = Math.max(...Object.values(bins).map((b) => b.n))
  return field({ ...o, x, y }, across, upward, el('svg', { class: 'chart-plot live', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' },
    Object.values(bins).map(({ at: [cx, cy], n }) => path({ class: 'heat', ...cell(`${n} ${n === 1 ? 'point' : 'points'}`, `around ${show(across.low + (cx / 100) * (across.high - across.low), x.unit)} ${x.name.toLowerCase()}, ${show(upward.high - (cy / 100) * (upward.high - upward.low), y.unit)} ${y.name.toLowerCase()}`), style: { '--v': `${Math.round(14 + (n / max) * 86)}%` }, d: `M${[[0, -0.5], [0.5, -0.25], [0.5, 0.25], [0, 0.5], [-0.5, 0.25], [-0.5, -0.25]].map(([a, b]) => `${round(cx + a * wide)} ${round(cy + b * tall)}`).join('L')}Z` }))))
}

/* Arrows on a field. arrows: { x, y, angle, value } where angle 0 points up */
export const wind = (o) => {
  const [x, y] = [{ name: 'x', ...o.x }, { name: 'y', ...o.y }]
  const [across, upward] = axes({ points: o.arrows, x, y })
  const max = Math.max(...o.arrows.map((p) => p.value))
  return field({ ...o, x, y }, across, upward, o.arrows.map((p) => el('i', { class: 'chart-arrow', ...cell(show(p.value, o.unit), `at ${show(p.x, x.unit)}, ${show(p.y, y.unit)}`), style: { left: `${round(across.at(p.x))}%`, bottom: `${round(upward.at(p.y))}%`, '--a': `${Math.round(p.angle)}deg`, '--l': round(0.45 + (p.value / max) * 0.75), '--v': `${Math.round(30 + (p.value / max) * 70)}%` } })))
}

/* rows: { name, bars: [{ name, from, to, color, done }] }. from and to: numbers, or dates such as '2027-01-15' */
export const schedule = (o) => {
  const dates = typeof o.rows[0].bars[0].from === 'string'
  const read = (v) => (typeof v === 'string' ? Date.parse(`${v}T00:00Z`) / 864e5 : v)
  const say = (v) => (dates ? new Date(v * 864e5).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }) : show(v, o.unit))
  const ends = o.rows.flatMap((row) => row.bars.flatMap((bar) => [read(bar.from), read(bar.to)]))
  const [low, high] = [read(o.from ?? Math.min(...ends)), read(o.to ?? Math.max(...ends))]
  const axis = dates ? { low, high, at: (v) => ((v - low) / (high - low)) * 100 } : span(low, high, { from: low, to: high }, 6)
  const step = dates ? Math.max(7, Math.ceil((high - low) / 6 / 7) * 7) : 0
  const ticks = dates ? Array.from({ length: Math.floor((high - low) / step) + 1 }, (_, i) => low + i * step) : axis.ticks
  return el('div', { class: 'chart-scroll' }, el('div', cells2(o),
    ticks.map((tick) => el('div', { class: 'chart-when', style: { '--x': round(axis.at(tick) / 100) } }, (o.now === undefined || Math.abs(axis.at(tick) - axis.at(read(o.now))) > 8) && el('span', {}, say(tick)))),
    o.now !== undefined && el('div', { class: 'chart-when now', style: { '--x': round(axis.at(read(o.now)) / 100) } }, el('span', {}, o.nowText ?? 'Today')),
    o.rows.map((row) => el('div', { class: 'chart-lane' }, el('span', {}, row.name), el('div', {}, row.bars.map((bar) => {
      const [from, to] = [read(bar.from), read(bar.to)]
      return el('div', { ...cell(bar.name ?? row.name, `${say(from)} to ${say(to)}${bar.done !== undefined ? `, ${bar.done}% done` : ''}`), style: css(paint(bar.color), { left: `${round(axis.at(from))}%`, width: `${round(Math.max(0.5, axis.at(to) - axis.at(from)))}%`, '--done': bar.done !== undefined ? `${bar.done}%` : null }) }, el('b', {}, bar.name))
    }))))))
}
const cells2 = (o) => ({ class: 'chart-schedule', role: 'group', tabindex: '0', 'aria-label': o.label ?? 'Schedule', 'data-cells': true })
