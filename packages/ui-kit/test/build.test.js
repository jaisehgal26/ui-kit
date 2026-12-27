import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { test } from 'node:test'
import { compile } from '@tailwindcss/node'

const base = import.meta.dirname
const build = async (classes, source = '@import "../src/index.css";') => {
  const css = `@import "tailwindcss";\n${source}`
  const compiler = await compile(css, { base, onDependency() {} })
  return compiler.build(classes)
}
const has = (css, name) => new RegExp(`\\.${name.replace(/[:]/g, '\\\\$&')}(?![\\w-])`).test(css)

const components = ['btn', 'input', 'select', 'checkbox', 'radio', 'toggle', 'card', 'badge', 'alert', 'modal', 'dropdown', 'tabs', 'table', 'menu', 'tooltip', 'file', 'accordion', 'avatar', 'toast', 'progress', 'skeleton', 'breadcrumbs', 'pagination', 'steps', 'drawer']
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
  assert.equal(files.length, components.length)
  for (const file of files) {
    const name = file === 'button.css' ? 'btn' : file.replace('.css', '')
    assert.ok(has(await build([name], `@import "../src/${file}";`), name), file)
  }
})
