import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { test } from 'node:test'
import { compile } from '@tailwindcss/node'
import { charts, components as documented } from '../docs/index.js'
import { draw } from '../src/charts.js'
import '../src/maps.js'

const base = import.meta.dirname
const build = async (classes, source = '@import "../src/index.css";') => {
  const css = `@import "tailwindcss";\n${source}`
  const compiler = await compile(css, { base, onDependency() {} })
  return compiler.build(classes)
}
const has = (css, name) => new RegExp(`\\.${name.replace(/[:]/g, '\\\\$&')}(?![\\w-])`).test(css)

/* Classes that only live inside a drawn chart */
const inside = new Set(charts.flatMap((c) => [c.base, ...c.examples.map((e) => e.options), ...c.try.flatMap(([, v]) => (Array.isArray(v) ? v.map(([, change]) => ({ ...c.base, ...change })) : [{ ...c.base, ...v }]))]
  .flatMap((options) => [...draw(c.id, options).matchAll(/ class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)))))

const components = documented.map((c) => c.base)
const words = ['primary', 'secondary', 'accent', 'neutral', 'info', 'success', 'warning', 'danger', 'solid', 'soft', 'bordered', 'ghost', 'xs', 'sm', 'md', 'lg', 'xl']

test('every component and shared word compiles', async () => {
  const css = await build([...components, ...words])
  for (const name of [...components, ...words]) assert.ok(has(css, name), `${name} is missing`)
})

test('only the classes in use are emitted', async () => {
  const css = await build(['btn', 'primary'])
  assert.ok(has(css, 'btn') && has(css, 'primary'))
  // toast is always there, because ui-kit.js creates it where Tailwind cannot see it.
  for (const name of components.slice(1).filter((c) => c !== 'toast')) assert.ok(!has(css, name), `${name} should not be emitted`)
})

test('words work with Tailwind variants', async () => {
  const css = await build(['md:lg', 'hover:danger', 'btn'])
  assert.ok(has(css, 'md:lg'))
  assert.match(css, /--u-tone: var\(--ui-danger\)/)
})

test('component rules sit in a lower layer, so utilities always win', async () => {
  const css = await build([...components, 'px-8'])
  const blocks = /^  @layer ui \{\n[\s\S]*?^  \}\n/gm
  const kit = css.match(blocks).join('')
  // Tailwind has its own `table` utility (display: table), which is harmless here.
  const outside = css.replace(blocks, '').replace(/\.table \{\s*display: table;\s*\}/, '')
  assert.ok(has(outside, 'px-8'))
  for (const name of components) {
    assert.ok(has(kit, name), `${name} is not in the ui layer`)
    assert.ok(!has(outside, name), `${name} has rules outside the ui layer`)
  }
})

test('theme colors are available as utilities', async () => {
  const css = await build(['bg-surface', 'text-muted', 'border-line', 'bg-primary', 'rounded-card'])
  for (const name of ['bg-surface', 'text-muted', 'border-line', 'bg-primary', 'rounded-card']) assert.ok(has(css, name), name)
})

test('every component file can be imported alone', async () => {
  const files = readdirSync(`${base}/../src`).filter((f) => f.endsWith('.css') && !['index.css', 'theme.css', 'words.css'].includes(f))
  assert.equal(files.length, components.length + 1) // and chart.css
  for (const file of files) {
    const name = file === 'button.css' ? 'btn' : file.replace('.css', '')
    assert.ok(has(await build([name], `@import "../src/${file}";`), name), file)
  }
})

test('classes inside a chart mean nothing to Tailwind or the kit', async () => {
  const taken = (css, name) => new RegExp(`^ *\\.${name} \\{`, 'm').test(css)
  assert.ok(taken(await build(['ring', 'link']), 'ring') && taken(await build(['link']), 'link'), 'the check itself works')
  const css = await build([...inside].filter((name) => name !== 'chart'))
  for (const name of inside) if (name !== 'chart') assert.ok(!taken(css, name), `${name} already means something`)
})

test('every chart draws without a bad number', () => {
  for (const c of charts) {
    const drawn = draw(c.id, c.base)
    assert.ok(drawn.length > 100, `${c.id} is empty`)
    assert.doesNotMatch(drawn, /NaN|undefined|Infinity|\[object/, c.id)
  }
})

test('chart data cannot add markup', () => {
  const bad = '<img src=x onerror=alert(1)>"\''
  let drawnCount = 0
  for (const c of charts) {
    const swap = (v, k) => (typeof v === 'string' && !['type', 'shape', 'unit', 'icon', 'region', 'color', 'from', 'to', 'direction', 'start', 'end', 'at', 'height', 'stack'].includes(k) && !/^\d{4}-/.test(v) ? bad : Array.isArray(v) ? v.map((x) => swap(x, k)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([n, x]) => [n, swap(x, n)])) : v)
    let drawn
    try { drawn = draw(c.id, swap(c.base)) } catch { continue }
    drawnCount++
    assert.ok(!drawn.includes('<img'), c.id)
  }
  assert.ok(drawnCount > 35, `only ${drawnCount} charts were checked`)
})

test('the scripts load on a server, where there is no page', async () => {
  for (const file of ['ui-kit.js', 'charts.js', 'maps.js']) await import(`../src/${file}`)
})
