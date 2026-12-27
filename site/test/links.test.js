/* Run after a build: checks every page, link and anchor in dist. */
import assert from 'node:assert/strict'
import { existsSync, globSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

const dist = join(import.meta.dirname, '../dist')
const files = globSync('**/*.html', { cwd: dist }).map((file) => file.replaceAll('\\', '/'))
const pages = files.filter((file) => !file.startsWith('live/')).map((file) => {
  const html = readFileSync(join(dist, file), 'utf8')
  return { file, html, ids: [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]) }
})
const byPath = new Map(pages.map((p) => [`/${p.file.replaceAll('\\', '/').replace(/index\.html$/, '')}`, p]))

test('the site was built', () => assert.ok(pages.length > 25, 'run npm run build first'))

test('links and frames point to pages and sections that exist', () => {
  const broken = []
  for (const [path, page] of byPath) {
    for (const [, url] of page.html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
      if (url === '#' || /^(https?:|data:)/.test(url)) continue
      const [target, hash] = url.split('#')
      const found = target ? byPath.get(target) : page
      if (!found && !existsSync(join(dist, target))) broken.push(`${path} -> ${url}`)
      if (hash && found && !found.ids.includes(hash)) broken.push(`${path} -> ${url}`)
    }
  }
  assert.deepEqual(broken, [])
})

test('ids are unique, and every page has one h1, a title and a description', () => {
  for (const [path, { html, ids }] of byPath) {
    assert.deepEqual(ids.filter((id, i) => ids.indexOf(id) !== i), [], path)
    if (path.startsWith('/preview/')) continue
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${path} h1`)
    assert.match(html, /<title>.+<\/title>/, path)
    assert.match(html, /<meta name="description" content="[^"]+/, path)
  }
})

/* The full templates are plain files with relative links. */
test('template previews: links work, ids are unique, one h1, title and no leftovers', () => {
  const live = files.filter((file) => file.startsWith('live/'))
  assert.ok(live.length > 20)
  const wrong = []
  for (const file of live) {
    const html = readFileSync(join(dist, file), 'utf8')
    const folder = file.replace(/[^/]+$/, '')
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])
    for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
      if (/^(mailto:|tel:|https?:)/.test(url)) continue
      const [target, hash] = url.split('#')
      if (target && !existsSync(join(dist, folder, target))) wrong.push(`${file} -> ${url}`)
      if (hash && !target && !ids.includes(hash)) wrong.push(`${file} -> ${url}`)
    }
    for (const [, id] of html.matchAll(/\s(?:popovertarget|commandfor|aria-controls|for|data-open-panel|data-csv)="([^"]*)"/g)) if (!ids.includes(id)) wrong.push(`${file}: no element with id ${id}`)
    if (new Set(ids).size !== ids.length) wrong.push(`${file}: ids repeat: ${ids.filter((id, i) => ids.indexOf(id) !== i)}`)
    if (html.match(/<h1[ >]/g)?.length !== 1) wrong.push(`${file}: ${html.match(/<h1[ >]/g)?.length ?? 0} h1`)
    if (/undefined|\bNaN\b|\[object/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) wrong.push(`${file}: a value is missing`)
  }
  assert.deepEqual(wrong, [])
})
