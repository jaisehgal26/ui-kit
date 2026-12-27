/* Small helpers: numbers as text, colors by name, and safe HTML. */
const make = (options) => { const f = new Intl.NumberFormat('en-US', options); return (n) => f.format(n) }
const money = (currency, more) => make({ style: 'currency', currency, maximumFractionDigits: 0, ...more })
const few = { notation: 'compact', maximumFractionDigits: 1 }

/* A unit is one of these names, or any text to write after the number, such as "kg". */
export const units = {
  number: make({ maximumFractionDigits: 0 }),
  decimal: make({ maximumFractionDigits: 2 }),
  short: make(few),
  percent: (n) => `${Math.round(n)}%`,
  dollars: money('USD'),
  cash: money('USD', few),
  price: money('USD', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
  euros: money('EUR'),
  pounds: money('GBP'),
  rupees: money('INR'),
  minutes: (n) => `${Math.round(n)} min`,
  seconds: (n) => `${n.toFixed(1)} s`,
  score: (n) => `${Math.round(n)}`,
}
export const show = (n, unit = 'number') => (n === null || n === undefined ? 'None' : units[unit] ? units[unit](n) : `${units.decimal(n)} ${unit}`)
export const sum = (list) => list.reduce((total, n) => total + (n ?? 0), 0)

/* Colors: 1 to 4 for the chart colors of the theme, a word from the kit, or any CSS color. */
const words = ['primary', 'secondary', 'accent', 'neutral', 'info', 'success', 'warning', 'danger', 'muted', 'ink']
export const paint = (color, i = 0) => {
  if (color === undefined || color === null) return i < 4 ? `var(--chart-${i + 1})` : `color-mix(in oklab, var(--chart-${(i % 4) + 1}) ${i < 8 ? 55 : 30}%, var(--ui-muted))`
  if (typeof color === 'number') return paint(undefined, color - 1)
  return words.includes(color) ? `var(--ui-${color})` : color
}
export const css = (color, more) => ({ '--c': color, ...more })

/* el('p', { class: 'x' }, 'text') as HTML. Text is always escaped, so data can never become markup. */
class Html { constructor(text) { this.text = text } toString() { return this.text } }
const esc = (text) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const put = (part) => (part === null || part === undefined || part === false || part === true || part === '' ? '' : Array.isArray(part) ? part.map(put).join('') : part instanceof Html ? part.text : esc(part))
const styles = (style) => Object.entries(style).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => `${k}:${v}`).join(';')
export const el = (tag, attributes, ...parts) => {
  const list = Object.entries(attributes ?? {}).map(([name, v]) => {
    if (v === undefined || v === null || v === false || v === '') return ''
    if (v === true) return ` ${name}=""`
    return ` ${name}="${esc(name === 'style' ? styles(v) : v)}"`
  }).join('')
  return new Html(`<${tag}${list}>${tag === 'input' ? '' : `${put(parts)}</${tag}>`}`)
}
export const all = (...parts) => new Html(put(parts))
export const path = (attributes) => el('path', attributes)
export const plot = (...parts) => el('svg', { class: 'chart-plot', viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true' }, parts)
export const picture = (width, height, ...parts) => el('svg', { viewBox: `0 0 ${width} ${height}`, 'aria-hidden': 'true' }, parts)

/* Something you can point at. The box around it takes the keyboard. */
export const cell = (name, value) => ({ 'data-cell': name, 'data-value': value })
export const cells = (name, label, more) => ({ class: name, role: 'group', tabindex: '0', 'aria-label': label ?? 'Chart', 'data-cells': true, ...more })

/* items: [name, color, kind] where kind is line, dashed or empty */
export const key = (items) => el('div', { class: 'chart-key' }, items.map(([name, color, kind], i) => el('button', { type: 'button', 'aria-pressed': 'false', 'data-series': i }, el('i', { class: kind, style: css(color) }), name)))
export const keyOf = (series) => series.map((s, i) => [s.name, paint(s.color, i), s.dashed ? 'dashed' : s.faint || s.thin ? 'line' : ''])
