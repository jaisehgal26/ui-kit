import { authors, site, topics } from '../../data/site.js'
import { articles } from '../../lib/posts.js'

export const dynamic = 'force-static'

export function GET() {
  const pages = [['/'], ['/topics'], ['/archive'], ['/notebook'], ['/about'], ['/newsletter'], ...topics.map(({ id }) => [`/topics/${id}`]), ...authors.map(({ id }) => [`/authors/${id}`]), ...articles().map(({ slug, date }) => [`/articles/${slug}`, date])]
  return new Response(`<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(([path, date]) => `  <url><loc>${site.url}${path}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } })
}
