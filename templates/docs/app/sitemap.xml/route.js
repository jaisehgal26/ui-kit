import { order, site } from '../../data/site.js'

export const dynamic = 'force-static'

export function GET() {
  const pages = ['/', '/reference', '/examples', '/playground', '/changelog', '/versions', ...Object.entries(order).flatMap(([section, list]) => list.map((slug) => `/${section}/${slug}`))]
  return new Response(`<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((path) => `  <url><loc>${site.url}${path}</loc></url>`).join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } })
}
