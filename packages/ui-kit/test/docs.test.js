import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { compile } from '@tailwindcss/node'
import { transform } from 'esbuild'
import * as React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { components, templates, toJsx } from '../docs/index.js'

const samples = [
  ...components.flatMap((c) => c.examples.map((e) => [`${c.id}: ${e.title}`, e.html])),
  ...templates.map((t) => [`template: ${t.id}`, t.html]),
]
const classesIn = (html) => [...html.matchAll(/\sclass="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)).filter(Boolean)

test('every class in the samples exists', async () => {
  const compiler = await compile('@import "tailwindcss";\n@import "../src/index.css";', { base: import.meta.dirname, onDependency() {} })
  const before = compiler.build([])
  // Modifiers live inside a component's rules, so Tailwind does not know them by themselves.
  const documented = new Set(components.flatMap((c) => c.classes.map(([name]) => name)))
  const unknown = new Set()
  for (const [name, html] of samples) {
    for (const cls of classesIn(html)) if (!documented.has(cls) && cls !== 'group') unknown.add(`${cls}\t${name}`)
  }
  const failures = []
  let last = before
  for (const item of unknown) {
    const next = compiler.build([item.split('\t')[0]])
    if (next === last && !next.includes(`.${CSS_escape(item.split('\t')[0])}`)) failures.push(item)
    last = next
  }
  assert.deepEqual(failures, [])
})
const CSS_escape = (s) => s.replace(/[^\w-]/g, '\\$&')

test('every documented class is styled', async () => {
  const compiler = await compile('@import "tailwindcss";\n@import "../src/index.css";', { base: import.meta.dirname, onDependency() {} })
  for (const c of components) {
    const css = compiler.build([c.base, ...c.classes.map(([name]) => name)])
    for (const [name] of c.classes) assert.match(css, new RegExp(`\\.${name}(?![\\w-])`), `${c.id}: ${name}`)
  }
})

test('JSX samples render the same page as the HTML, with no React warnings', async (t) => {
  const warnings = []
  t.mock.method(console, 'error', (...args) => warnings.push(args.join(' ')))
  // React writes a bare data-x as data-x="true", which means the same here.
  const shape = (html) => [...html.matchAll(/<(\w+)([^>]*)/g)].map(([, tag, rest]) => `${tag} ${[...rest.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map((m) => `${m[1].toLowerCase()}=${m[1].startsWith('data-') && m[2] === 'true' ? '' : m[2] ?? ''}`).sort().join(' ')}`)
  await Promise.all(samples.map(async ([name, html]) => {
    const { code } = await transform(`(${toJsx(html)})`, { loader: 'jsx' })
    const rendered = renderToStaticMarkup(new Function('React', `return ${code}`)(React))
      .replace(/<link rel="preload"[^>]*>/g, '') // React adds these for images
      .replace(/&#x27;/g, "'").replace(/&amp;/g, '&') // and writes these two as codes
    assert.deepEqual(shape(rendered), shape(html), name)
  }))
  assert.deepEqual(warnings, [])
})

test('a closed dropdown stays hidden, whatever it is combined with', async () => {
  const compiler = await compile('@import "tailwindcss";\n@import "../src/index.css";', { base: import.meta.dirname, onDependency() {} })
  assert.match(compiler.build(['dropdown']), /\.dropdown\[popover\]:not\(:popover-open\) \{\s*display: none/)
})

test('ids are unique on every component page', () => {
  for (const c of components) {
    const ids = [...c.examples.map((e) => e.id), ...[c.template, ...c.examples.map((e) => e.html)].join('').matchAll(/\sid="([^"]+)"/g).map((m) => m[1])]
    assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [], c.id)
  }
})

test('every class is written out in full, because Tailwind reads the source as text', () => {
  const source = readdirSync(`${import.meta.dirname}/../docs`).map((file) => readFileSync(`${import.meta.dirname}/../docs/${file}`, 'utf8')).join('\n')
  const missing = templates.flatMap((t) => [...new Set(classesIn(t.html))].filter((name) => !source.includes(name)).map((name) => `${t.id}: ${name}`))
  assert.deepEqual(missing, [])
})
