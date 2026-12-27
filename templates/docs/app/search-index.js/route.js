import { contentOf, pagesIn } from '../../lib/pages.js'

export const dynamic = 'force-static'

/* A script and not JSON, so the search also works in pages opened from a folder. */
export function GET() {
  const list = ['guides', 'reference'].flatMap((section) => pagesIn(section).flatMap((page) => contentOf(page).sections.map(({ id, title, text }) => ({ page: page.title, area: section === 'guides' ? 'Guides' : 'Reference', url: page.href, id, title, text: id ? text : `${page.summary} ${text}` }))))
  return new Response(`window.searchIndex = ${JSON.stringify(list)}\n`, { headers: { 'Content-Type': 'text/javascript; charset=utf-8' } })
}
