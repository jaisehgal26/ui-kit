/* Turns the HTML samples into JSX for React 19. Only handles markup like ours: no scripts, and inline styles only set variables such as --value. */
const names = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', popovertarget: 'popoverTarget', colspan: 'colSpan', maxlength: 'maxLength', inputmode: 'inputMode', autocomplete: 'autoComplete', checked: 'defaultChecked', minlength: 'minLength', datetime: 'dateTime', readonly: 'readOnly', novalidate: 'noValidate' }
const empty = new Set(['input', 'hr', 'br', 'img', 'path', 'circle', 'rect', 'line', 'stop', 'ellipse', 'polygon'])

export function toJsx(html) {
  const source = html.trim()
  let out = ''
  let depth = 0
  let roots = 0
  let i = 0
  while (i < source.length) {
    if (source[i] !== '<') {
      const next = source.indexOf('<', i)
      const text = source.slice(i, next < 0 ? undefined : next)
      if (!depth && text.trim()) roots++
      out += text
      i += text.length
      continue
    }
    const tag = source.slice(i).match(/^<\/?([\w-]+)((?:\s+[\w:-]+(?:="[^"]*")?)*)\s*\/?>/)
    if (!tag) throw new Error(`Cannot read: ${source.slice(i, i + 40)}`)
    i += tag[0].length
    const [all, name, rest] = tag
    if (all[1] === '/') {
      depth--
      out += all
      continue
    }
    if (!depth) roots++
    const textField = name === 'input' && !/type="(checkbox|radio)"/.test(rest)
    const attributes = rest.replace(/([\w:-]+)(="[^"]*")?/g, (_, key, value = '') => {
      if (key === 'style') return `style={{ ${value.slice(2, -1).split(';').map((rule) => rule.replace(/^\s*([\w-]+):\s*(.+)$/, (_, name, v) => `'${name}': ${isNaN(v) ? `'${v}'` : v}`)).join(', ')} }}`
      if (key === 'value' && textField) return `defaultValue${value}`
      if (names[key]) return names[key] + (key === 'tabindex' ? `={${value.slice(2, -1)}}` : value)
      if (/^(aria|data)-/.test(key)) return key + value
      return key.replace(/-(\w)/g, (_, c) => c.toUpperCase()) + value
    })
    const closed = empty.has(name) || all.endsWith('/>')
    if (!closed) depth++
    out += `<${name}${attributes}${closed ? ' /' : ''}>`
  }
  return roots > 1 ? `<>\n${out.replace(/^(?=.)/gm, '  ')}\n</>` : out
}
