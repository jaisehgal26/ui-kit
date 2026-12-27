export const site = {
  name: 'Heddle',
  about: 'A small language for woven cloth. Write a few lines, see the fabric.',
  url: 'https://example.com', /* your own address, for llms.txt and the sitemap */
  version: '3.2',
  repo: '', /* for example https://github.com/you/docs/edit/main/content. Adds "Edit this page" to every page. */
}
/* The order of the pages. A page is a Markdown file in content/guides, content/reference or content/v2. */
export const order = {
  guides: ['start', 'install', 'shafts', 'color', 'repeat', 'floats', 'web', 'export', 'upgrade'],
  reference: ['use', 'yarn', 'warp', 'weft', 'thread', 'tie', 'tread', 'sett', 'values', 'javascript', 'command', 'errors'],
  v2: ['start', 'lines', 'colors'],
}
export const versions = [
  { name: '3.2', out: '2026-12-10', until: 'Current', text: 'What these pages describe.', href: '/guides/start', link: 'Read the docs' },
  { name: '2.9', out: '2026-05-06', until: 'Fixes until December 31, 2027', text: 'Files with colons and commas. Gets fixes, but nothing new.', href: '/v2/start', link: 'Read the version 2 docs' },
  { name: '1.6', out: '2025-03-11', until: 'Ended on June 30, 2026', text: 'No longer fixed. Move to version 2 first, then to 3.', href: '/changelog', link: 'See the changelog' },
]
/* kind is new, better or fixed. breaks marks a release that needs work from people who upgrade. */
export const releases = [
  { name: '3.2', date: '2026-12-10', text: 'Heddle now tells you when a thread would fall out.', changes: [['new', 'A warning for threads that are never woven in.', '/reference/errors#loose-thread'], ['new', 'draftSvg draws the draft of any cloth.', '/reference/javascript'], ['better', 'Messages suggest the nearest word when you mistype one.'], ['fixed', 'A float that ran over the edge of a repeat was counted as two short ones.']] },
  { name: '3.1', date: '2026-11-04', text: 'Ranges, and three yarns that follow your theme.', changes: [['new', 'Write 1..8 where you used to write eight numbers.', '/reference/values'], ['new', 'The yarns main, metal and deep use the colors of the page.', '/guides/web'], ['better', 'A picture draws one repeat only, so large cloth is as light as small cloth.'], ['fixed', 'sett accepted 0.']] },
  { name: '3.0', date: '2026-09-14', breaks: true, text: 'A shorter way to write everything. Version 2 files need to be converted.', changes: [['new', 'No more colons and commas.', '/guides/upgrade'], ['new', 'Groups: (white black)*4.', '/reference/values'], ['new', 'heddle upgrade converts whole folders.', '/reference/command'], ['better', 'weave returns every problem at once and never throws.', '/reference/javascript'], ['better', 'Up to 32 shafts. It was 9.']] },
  { name: '2.9', date: '2026-05-06', text: 'The last release of version 2 with anything new in it.', changes: [['better', 'Notes that a line will change in version 3.'], ['fixed', 'Windows line ends broke the last thread of a row.']] },
  { name: '2.0', date: '2025-09-22', breaks: true, text: 'Colors have names.', changes: [['new', 'Seven built-in colors, and your own with color.', '/v2/colors'], ['better', 'Pictures are SVG. They were PNG.']] },
]
