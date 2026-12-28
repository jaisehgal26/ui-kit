/* Reads the Markdown in content/. This runs while the site is built, never in the browser. */
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { Marked } from 'marked'
import { order } from '../data/site.js'
import { codeBlock, loom, safe, upgrader, yarnList } from './blocks.js'
import { upgrade } from './heddle.js'

const read = (section, slug) => {
  const [, head, body] = readFileSync(join(process.cwd(), 'content', section, `${slug}.md`), 'utf8').replaceAll('\r\n', '\n').match(/^---\n([\s\S]*?)---\n([\s\S]*)$/)
  const facts = Object.fromEntries(head.split('\n').filter(Boolean).map((line) => [line.slice(0, line.indexOf(':')).trim(), line.slice(line.indexOf(':') + 1).trim().replace(/^"(.*)"$/, '$1')]))
  return { section, slug, href: `/${section}/${slug}`, ...facts, source: body.trim() }
}
export const pagesIn = (section) => order[section].map((slug) => read(section, slug))
export const groupsIn = (section) => Object.entries(Object.groupBy(pagesIn(section), (page) => page.group))
export const pageOf = (section, slug) => order[section].includes(slug) ? read(section, slug) : undefined

const signs = { NOTE: ['info', 'Good to know'], TIP: ['success', 'Try this'], WARNING: ['warning', 'Watch out'] }
const plain = (html) => html.replace(/<[^>]+>/g, '').replaceAll('&#39;', '’').replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&')
const oldFile = '# picnic blanket\ncolor sky = #9ec1d9\nwarp: red x8, white x8, sky x2\nweft: red x8, white x8, sky x2\nshafts: 1,2,3,4\ntieup: 12 23 34 41\npicks: 1,2,3,4\ndensity: 12'

/*
  Markdown, plus:
  ```heddle live      an example you can change, with its cloth
  ```heddle draft     the same, with the draft
  ```heddle wrong     an example that is broken on purpose
  ```sh [npm]         several of these in a row become tabs
  > [!NOTE]           a note. Also TIP and WARNING
  ## Title {#id}      a heading with its own address
  {{yarns}} and {{upgrade}}
*/
export const contentOf = (page) => {
  const headings = [], sections = [{ id: '', title: '', text: '' }]
  let count = 0
  const next = (kind) => `${kind}-${++count}`
  const code = (text, info = '') => {
    const [language, mode] = info.split(' ')
    if (language !== 'heddle' || !mode) return codeBlock(text, language === 'old' ? '' : language)
    return loom(text, { id: next('cloth'), view: mode === 'draft' ? 'draft' : 'cloth', wrong: mode === 'wrong' })
  }
  const slots = []
  const tables = []
  const slot = (html) => `\n<div data-slot="${slots.push(html) - 1}"></div>\n\n`
  const source = page.source
    .replace(/(?:^```[\w]+ \[[^\]]+\]\n[\s\S]*?^```\n*){2,}/gm, (all) => {
      const id = next('tabs')
      const parts = [...all.matchAll(/^```(\w+) \[([^\]]+)\]\n([\s\S]*?)\n```$/gm)]
      return slot(`<div class="codetabs"><div class="tabs line" role="tablist" aria-label="Choose">${parts.map(([, , name], i) => `<button class="tab" type="button" role="tab" id="${id}-${i}-tab" aria-controls="${id}-${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''} data-same="${safe(name)}">${safe(name)}</button>`).join('')}</div>${parts.map(([, language, , text], i) => `<div role="tabpanel" id="${id}-${i}" aria-labelledby="${id}-${i}-tab"${i ? ' hidden' : ''}>${codeBlock(text, language)}</div>`).join('')}</div>`)
    })
    .replace(/^\{\{yarns\}\}$/m, () => slot(yarnList()))
    .replace(/^\{\{upgrade\}\}$/m, () => slot(upgrader(oldFile, upgrade(oldFile))))

  const marked = new Marked({ renderer: {
    code: ({ text, lang }) => code(text, lang),
    heading({ tokens, depth }) {
      const [, title, own] = this.parser.parseInline(tokens).match(/^(.*?)(?:\s*\{#([\w-]+)\})?$/)
      const id = own ?? plain(title).toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-')
      headings.push({ id, title: plain(title), depth })
      return `<h${depth} id="${id}">${title}<a class="heading-link" href="#${id}" aria-label="Link to ${safe(plain(title))}"></a></h${depth}>`
    },
    blockquote({ tokens, text }) {
      const [, kind] = text.match(/^\[!(\w+)\]/) ?? []
      const inside = this.parser.parse(tokens)
      if (!kind) return `<blockquote>${inside}</blockquote>`
      const [color, title] = signs[kind]
      return `<div class="aside ${color}" role="note"><strong>${title}</strong>${inside.replace(/\[!\w+\]\s*(?:<br>)?/, '')}</div>`
    },
    table({ header, rows }) {
      const near = headings.at(-1)?.title ?? page.title
      const used = tables.filter((name) => name === near).length
      tables.push(near)
      const cells = (row, tag) => row.map((cell) => `<${tag}>${this.parser.parseInline(cell.tokens)}</${tag}>`).join('')
      return `<div class="table-box" tabindex="0" role="region" aria-label="Table: ${safe(near)}${used ? ` ${used + 1}` : ''}"><table class="table"><thead><tr>${cells(header, 'th')}</tr></thead><tbody>${rows.map((row) => `<tr>${cells(row, 'td')}</tr>`).join('')}</tbody></table></div>`
    },
  } })
  const html = marked.parse(source).replace(/<div data-slot="(\d+)"><\/div>/g, (_, i) => slots[i])

  /* What the search looks through: one entry for each heading. */
  let fence = false
  for (const line of page.source.split('\n')) {
    if (line.startsWith('```')) fence = !fence
    const heading = !fence && line.match(/^#{2,3} (.*)/)
    if (heading) { const { id, title } = headings[sections.length - 1]; sections.push({ id, title, text: '' }) }
    else if (!line.startsWith('```') && !line.startsWith('{{')) sections.at(-1).text += ` ${line}`
  }
  const tidy = (text) => text.replace(/\[!\w+\]|\| ---.*?\|(?=\s)|[`*>]|^\s*-\s/g, '').replace(/\s*\|\s*/g, ' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim()
  return { html, headings, sections: sections.map((one) => ({ ...one, text: tidy(one.text) })) }
}
export const markdownOf = (page) => `# ${page.title}\n\n${page.summary}\n\n${page.source}\n`
export const dateOf = (date) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
