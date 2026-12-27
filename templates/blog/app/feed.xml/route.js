import { authorOf, site } from '../../data/site.js'
import { articles, contentOf } from '../../lib/posts.js'

export const dynamic = 'force-static'
const safe = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const plain = (html) => html.replace(/<span class="noted">.*?<\/span><\/span>/g, '')

export function GET() {
  const items = articles().map((post) => `
    <item>
      <title>${safe(post.title)}</title>
      <link>${site.url}/articles/${post.slug}</link>
      <guid>${site.url}/articles/${post.slug}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <dc:creator>${safe(authorOf(post.author).name)}</dc:creator>
      <description>${safe(post.summary)}</description>
      <content:encoded><![CDATA[${contentOf(post).blocks.filter((block) => block.html).map((block) => plain(block.html)).join('')}]]></content:encoded>
    </item>`).join('')
  return new Response(`<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${safe(site.name)}</title>
    <link>${site.url}/</link>
    <description>${safe(site.about)}</description>
    <language>en-us</language>
    <atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>
`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
