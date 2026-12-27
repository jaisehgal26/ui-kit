/* Turns the options of a chart into code to copy. */
const inline = (v, js) => {
  if (Array.isArray(v)) return `[${v.map((n) => inline(n, js)).join(', ')}]`
  if (v && typeof v === 'object') return `{ ${Object.entries(v).map(([k, n]) => `${name(k, js)}: ${inline(n, js)}`).join(', ')} }`
  if (typeof v === 'string' && js) return `'${v.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`
  return JSON.stringify(v)
}
const name = (k, js) => (js && /^[a-z_$][\w$]*$/i.test(k) ? k : js ? `'${k}'` : JSON.stringify(k))
export const write = (v, js = false, pad = '', used = 0) => {
  const short = inline(v, js)
  if (v === null || typeof v !== 'object' || pad.length + used + short.length <= 96) return short
  const next = `${pad}  `
  if (Array.isArray(v)) {
    if (v.every((n) => typeof n !== 'object' || n === null || (Array.isArray(n) && n.length < 4 && inline(n).length < 14))) {
      const rows = ['']
      for (const n of v) { const text = `${inline(n, js)}, `; if (next.length + rows.at(-1).length + text.length > 97) rows.push(''); rows[rows.length - 1] += text }
      return `[\n${rows.map((row, i) => next + (i === rows.length - 1 ? row.slice(0, -2) : row.trimEnd())).join('\n')}\n${pad}]`
    }
    return `[\n${v.map((n) => next + write(n, js, next)).join(',\n')}\n${pad}]`
  }
  return `{\n${Object.entries(v).map(([k, n]) => `${next}${name(k, js)}: ${write(n, js, next, k.length + 4)}`).join(',\n')}\n${pad}}`
}
export const chartHtml = (type, options) => `<div class="chart" data-chart="${type}">\n  <script type="application/json">\n    ${write(options, false, '    ').replaceAll('</', '<\\/')}\n  </script>\n</div>`
export const chartJsx = (type, options) => `<Chart\n  type="${type}"\n${Object.entries(options).map(([k, v]) => `  ${k}${v === true ? '' : typeof v === 'string' && !/["\n]/.test(v) ? `="${v}"` : `={${write(v, true, '  ', k.length + 3)}}`}`).join('\n')}\n/>`
