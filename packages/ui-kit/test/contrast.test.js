import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { themes as names } from '../docs/index.js'

const css = readFileSync(`${import.meta.dirname}/../src/theme.css`, 'utf8')
const block = (start) => {
  const from = css.indexOf(start)
  assert.notEqual(from, -1, start)
  return Object.fromEntries([...css.slice(from, css.indexOf('}', from)).matchAll(/--ui-([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]]))
}
const shared = block(':root {')
const themes = Object.fromEntries(names.map(([name]) => [name, block(`[data-theme="${name}"] {`)]))

const rgb = (value, dark) => {
  const hexes = value.match(/#[0-9a-f]{6}/gi)
  const hex = hexes.length > 1 && dark ? hexes[1] : hexes[0]
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
}
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2])
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
// Alpha compositing, which is what the browser does with the 14% soft fill.
const over = (top, under, alpha) => top.map((c, i) => c * alpha + under[i] * (1 - alpha))

const colors = ['primary', 'secondary', 'accent', 'neutral', 'info', 'success', 'warning', 'danger']

for (const [name, theme] of Object.entries(themes)) {
  for (const dark of [false, true]) {
    test(`${name} ${dark ? 'dark' : 'light'}: text reaches 4.5:1`, () => {
      const t = { ...shared, ...theme }
      const get = (key) => rgb(t[key], dark)
      const failures = []
      const check = (label, a, b) => {
        const r = ratio(a, b)
        if (r < 4.5) failures.push(`${label} ${r.toFixed(2)}`)
      }
      for (const surface of ['page', 'surface', 'raised']) {
        check(`ink on ${surface}`, get('ink'), get(surface))
        check(`muted on ${surface}`, get('muted'), get(surface))
        for (const c of colors) {
          check(`${c} text on ${surface}`, get(`${c}-text`), get(surface))
          check(`${c} soft on ${surface}`, get(`${c}-text`), over(get(c), get(surface), 0.14))
        }
      }
      for (const c of colors) {
        // The solid button has a 12% white shine at its top edge, fading to half that behind the text.
        const shine = over([1, 1, 1], get(c), 0.06)
        check(`${c} solid`, get(`${c}-content`), get(c))
        // A solid card fades from a shade mixed with black: 6% on bright fills, 18% on the rest.
        check(`${c} solid card`, get(`${c}-content`), t[`${c}-deep`] ? get(`${c}-deep`) : c === 'neutral' ? get(c) : over([0, 0, 0], get(c), ['info', 'success', 'warning'].includes(c) ? 0.06 : 0.18))
        check(`${c} solid behind text`, get(`${c}-content`), shine)
      }
      assert.deepEqual(failures, [])
    })
  }
}

test('every theme defines the same colors', () => {
  for (const theme of Object.values(themes)) assert.deepEqual(Object.keys(theme), Object.keys(themes.wine))
  // And the stylesheet has no theme the docs forgot.
  assert.equal(new Set(css.match(/\[data-theme="\w+"\] \{/g)).size, names.length)
})
