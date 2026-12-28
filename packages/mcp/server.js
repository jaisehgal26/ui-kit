#!/usr/bin/env node
import { chartHtml, chartJsx, charts, colors, components, sizes, styles, templates, themes, toJsx } from '@jaisehgal26/ui-kit/docs'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { readFileSync } from 'node:fs'
import { z } from 'zod'

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))
const server = new McpServer({ name: 'ui-kit', version })
const text = (value) => ({ content: [{ type: 'text', text: value }] })
const table = (rows) => rows.map(([name, ...rest]) => `- \`${name}\`: ${rest.join('. ')}`).join('\n')
const format = z.enum(['html', 'jsx']).default('html').describe('Code format for the examples')
const code = (html, as) => `\`\`\`${as}\n${as === 'jsx' ? toJsx(html) : html}\n\`\`\``
const readOnly = { annotations: { readOnlyHint: true } }

server.registerTool('get_guide', { description: 'How to install UI Kit, name classes and set themes. Read this first.', ...readOnly }, () => text(`# UI Kit

Tailwind CSS 4 component classes. In the main CSS file:

\`\`\`css
@import "tailwindcss";
@import "@jaisehgal26/ui-kit";
\`\`\`

Write a component class, then plain words in any order: \`btn primary soft lg\`.
Words also work with Tailwind variants (\`md:lg\`), and Tailwind utilities override the component.

## Colors
${table(colors)}

## Styles (button, card, badge, alert, avatar)
${table(styles)}

## Sizes
${table(sizes)}

## Themes
Set \`data-theme\` to one of these, and \`data-mode\` to \`light\` or \`dark\`, on <html> or any section.
${table(themes)}

## Charts
Charts are drawn from numbers, in the theme colors. Use list_charts to pick one and get_chart for its options.

Color utilities: bg-page, bg-surface, bg-raised, text-ink, text-muted, border-line, bg-primary, text-primary-text.`))

server.registerTool('list_components', { description: 'List every UI Kit component with its main class.', ...readOnly }, () =>
  text(components.map((c) => `- ${c.id} (\`${c.base}\`): ${c.summary}`).join('\n')))

server.registerTool('get_component', {
  description: 'Get all classes, attributes, accessibility notes and code examples for one component.',
  inputSchema: { id: z.enum(components.map((c) => c.id)), format },
  ...readOnly,
}, ({ id, format: as }) => {
  const c = components.find((item) => item.id === id)
  return text([
    `# ${c.name}\n\n${c.summary}`,
    c.note,
    `## Classes\n${c.classes.map(([name, kind, what]) => `- \`${name}\` (${kind}): ${what}`).join('\n')}`,
    c.attributes.length && `## Attributes\n${table(c.attributes)}`,
    `## Accessibility\n${c.access.map((a) => `- ${a}`).join('\n')}`,
    ...c.examples.map((e) => `## ${e.title}\n${e.text ?? ''}\n${code(e.html, as)}`),
  ].filter(Boolean).join('\n\n'))
})

server.registerTool('list_charts', { description: 'List every chart and when to use it.', ...readOnly }, () =>
  text(charts.map((c) => `- ${c.id} (${c.group}): ${c.summary} ${c.use}`).join('\n')))

server.registerTool('get_chart', {
  description: 'Get the options, accessibility notes and code examples for one chart.',
  inputSchema: { id: z.enum(charts.map((c) => c.id)), format },
  ...readOnly,
}, ({ id, format: as }) => {
  const c = charts.find((item) => item.id === id)
  const show = (options) => `\`\`\`${as}\n${(as === 'jsx' ? chartJsx : chartHtml)(id, options)}\n\`\`\``
  const files = ['charts.js', c.maps && 'maps.js'].filter(Boolean).map((file) => `import '@jaisehgal26/ui-kit/${file}'`)
  return text([
    `# ${c.name}\n\n${c.summary}\n\nUse it for: ${c.use}`,
    c.note,
    `## Set up\nOnce, in your JavaScript:\n\`\`\`js\n${files.join('\n')}\n\`\`\`${as === 'jsx' ? "\nIn the component: `import { Chart } from '@jaisehgal26/ui-kit/react'`" : ''}`,
    `## Example\n${show(c.base)}`,
    `## Options\n${table(c.rows)}`,
    `## Accessibility\n${c.access.map((a) => `- ${a}`).join('\n')}`,
    ...c.examples.map((e) => `## ${e.title}\n${e.text ?? ''}\n${show(e.options)}`),
  ].filter(Boolean).join('\n\n'))
})

server.registerTool('list_templates', { description: 'List the full-page templates.', ...readOnly }, () =>
  text(templates.map((t) => `- ${t.id}: ${t.summary}`).join('\n')))

server.registerTool('get_template', {
  description: 'Get the full code of one page template.',
  inputSchema: { id: z.enum(templates.map((t) => t.id)), format },
  ...readOnly,
}, ({ id, format: as }) => {
  const t = templates.find((item) => item.id === id)
  return text(`# ${t.name}\n\n${t.summary}\n\n${code(t.html, as)}`)
})

await server.connect(new StdioServerTransport())
