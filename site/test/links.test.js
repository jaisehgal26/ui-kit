/* Run after a build: checks every page, link and anchor in dist. */
import assert from 'node:assert/strict'
import { existsSync, globSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

const dist = join(import.meta.dirname, '../dist')
const pages = globSync('**/*.html', { cwd: dist }).map((file) => {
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
