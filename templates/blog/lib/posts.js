/* Reads the Markdown in content/. This runs while the site is built, never in the browser. */
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { marked } from 'marked'

const read = (folder) => {
  const path = join(process.cwd(), 'content', folder)
  return readdirSync(path).filter((name) => name.endsWith('.md')).map((name) => {
    const [, head, body] = readFileSync(join(path, name), 'utf8').replaceAll('\r\n', '\n').match(/^---\n([\s\S]*?)---\n([\s\S]*)$/)
    const facts = Object.fromEntries(head.split('\n').filter(Boolean).map((line) => [line.slice(0, line.indexOf(':')).trim(), line.slice(line.indexOf(':') + 1).trim()]))
    return { slug: name.replace(/\.md$/, ''), ...facts, body: body.trim() }
  })
}
const newest = (a, b) => (a.date < b.date ? 1 : -1)
const plain = (body) => body.replace(/^\[\^\w+\]: .*$/gm, '').replace(/\{\{.*?\}\}|\[\^\w+\]|[#>*]/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim()
const idOf = (text) => text.toLowerCase().replace(/<[^>]+>|[^\w\s-]/g, '').trim().replace(/\s+/g, '-')

export const articles = () => read('articles').sort(newest).map((post) => ({ ...post, text: plain(post.body), minutes: Math.max(1, Math.round(plain(post.body).split(' ').length / 200)) }))
export const notes = () => read('notes').map((note) => ({ ...note, date: note.slug, html: marked.parse(note.body) })).sort(newest)

/*
  Markdown, plus three extras:
  [^1] and [^1]: text      a note in the margin
  {{sound bell-hum}}       a player for a sound from data/sounds.js
  {{crickets}}             the cricket thermometer
*/
export const contentOf = (post) => {
  const asides = Object.fromEntries([...post.body.matchAll(/^\[\^(\w+)\]: (.*)$/gm)].map(([, id, text]) => [id, marked.parseInline(text)]))
  const body = post.body.replace(/^\[\^\w+\]: .*$/gm, '').replace(/\[\^(\w+)\]/g, (_, id) => `<span class="noted"><button type="button" aria-expanded="false" aria-controls="note-${id}" aria-label="Note ${id}" data-note>${id}</button><span class="note" id="note-${id}" role="note">${asides[id]}</span></span>`)
  const headings = []
  const blocks = body.split(/^(\{\{.+?\}\})$/m).filter((part) => part.trim()).map((part) => {
    const [, kind, id] = part.match(/^\{\{(\w+) ?([\w-]*)\}\}$/) ?? []
    if (kind) return { kind, id }
    return { kind: 'text', html: marked.parse(part).replace(/<h2>(.*?)<\/h2>/g, (_, text) => { headings.push({ id: idOf(text), text }); return `<h2 id="${idOf(text)}">${text}</h2>` }) }
  })
  return { blocks, headings }
}
export const dateOf = (date, year = true) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: year ? 'numeric' : undefined, timeZone: 'UTC' })
