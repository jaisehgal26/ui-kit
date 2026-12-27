import { site } from '../../data/site.js'
import { markdownOf, pagesIn } from '../../lib/pages.js'

export const dynamic = 'force-static'

/* All pages as one text file, for AI tools. */
export function GET() {
  const pages = [...pagesIn('guides'), ...pagesIn('reference')]
  return new Response(`# ${site.name}\n\n> ${site.about}\n\n${pages.map((page) => `- [${page.title}](${site.url}${page.href}): ${page.summary}`).join('\n')}\n\n${pages.map((page) => markdownOf(page).replaceAll('](/', `](${site.url}/`)).join('\n---\n\n')}`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
