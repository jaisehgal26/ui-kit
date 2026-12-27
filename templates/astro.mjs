/*
  Makes the Astro version of a template that has "astro": true in its template.json.
  The pages keep their JSX, which Astro turns into plain HTML while it builds.
*/
import { cpSync, existsSync, globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const write = (path, text) => { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, text) }
const versions = { '@astrojs/react': '^7.1.11', '@tailwindcss/vite': '^4.3.5', astro: '^7.5.3', tailwindcss: '^4.3.5' }

export const makeAstro = ({ next, folder, config, source }) => {
  const from = (path) => join(next, path)
  const to = (path) => join(folder, path)
  const forAstro = (text) => text
    .replace("from 'next/link'", "from '@/components/link'")
    .replace(/import \{ notFound \} from 'next\/navigation'\n/, '').replace(/ *if \(!\w+\) notFound\(\)\n/, '')
    .replace(/export const dynamicParams = false\n/, '')

  for (const part of ['data', 'lib', 'ui-kit']) cpSync(from(part), to(`src/${part}`), { recursive: true })
  for (const part of ['public', 'content', '.gitignore']) if (existsSync(from(part))) cpSync(from(part), to(part), { recursive: true })
  for (const name of globSync('*.jsx', { cwd: from('components') })) if (name !== 'behavior.jsx') write(to(`src/components/${name}`), forAstro(readFileSync(from(`components/${name}`), 'utf8')))
  write(to('src/components/link.jsx'), 'export default function Link({ children, ...props }) {\n  return <a {...props}>{children}</a>\n}\n')
  write(to('src/components/show.jsx'), '/* Shows a view that is already made */\nexport const Show = ({ view }) => view\n')
  write(to('src/styles/global.css'), readFileSync(from('app/globals.css'), 'utf8'))

  const root = readFileSync(from('app/layout.jsx'), 'utf8')
  const early = root.match(/const early = `(.*)`/)[1]
  const theme = root.match(/data-theme="(\w+)"/)[1]
  write(to('src/layouts/Base.astro'), `---
import '../styles/global.css'
import { site } from '../data/site.js'
const { title, description = site.about } = Astro.props
---
<!doctype html>
<html lang="en" data-theme="${theme}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title ? \`\${title} | \${site.name}\` : site.name}</title>
    <meta name="description" content={description} />
    <link rel="icon" href="/icon.svg" />
    <link rel="alternate" type="application/rss+xml" title={site.name} href="/feed.xml" />
    <script is:inline>${early}</script>
  </head>
  <body>
    <slot />
    <script>import '../lib/app.js'</script>
  </body>
</html>
`)

  const pages = [...globSync('app/**/page.jsx', { cwd: next }).map((path) => path.replaceAll('\\', '/')), 'app/not-found.jsx']
  for (const path of pages) {
    const group = path.match(/^app\/\((\w+)\)\//)?.[1]
    const route = path === 'app/not-found.jsx' ? '404' : path.replace(/^app\/|\([^)]+\)\/|\/?page\.jsx$/g, '') || 'index'
    const name = route.replaceAll('/', '-').replace(/[[\]]/g, '')
    const up = '../'.repeat(route.split('/').length)
    const text = readFileSync(from(path), 'utf8')
    write(to(`src/views/${name}.jsx`), forAstro(text))
    if (group) write(to(`src/views/layout-${group}.jsx`), forAstro(readFileSync(from(`app/(${group})/layout.jsx`), 'utf8')))
    const moving = route.includes('[')
    const wrap = (inside) => (group ? `<Layout>${inside}</Layout>` : inside)
    write(to(`src/pages/${route}.astro`), `---
import Base from '${up}layouts/Base.astro'
${group ? `import Layout from '${up}views/layout-${group}.jsx'\n` : ''}${moving ? `import { Show } from '${up}components/show.jsx'
import View, { generateMetadata, generateStaticParams } from '${up}views/${name}.jsx'

export const getStaticPaths = () => generateStaticParams().map((params) => ({ params }))
const params = Promise.resolve(Astro.params)
const { title, description } = await generateMetadata({ params })
const view = await View({ params })
---
<Base title={title} description={description}>${wrap('<Show view={view} />')}</Base>
` : `import View${/export const metadata/.test(text) ? ', { metadata }' : ''} from '${up}views/${name}.jsx'
---
<Base${/export const metadata/.test(text) ? ' title={metadata.title}' : ''}>${wrap('<View />')}</Base>
`}`)
  }
  for (const path of globSync('app/**/route.js', { cwd: next }).map((one) => one.replaceAll('\\', '/'))) {
    const name = path.replace(/^app\/|\/route\.js$/g, '')
    write(to(`src/pages/${name}.js`), readFileSync(from(path), 'utf8').replaceAll("'../../", "'../").replace(/export const dynamic = .*\n/, ''))
  }

  const { dependencies } = JSON.parse(readFileSync(from('package.json'), 'utf8'))
  const { next: _, ...rest } = dependencies
  write(to('package.json'), `${JSON.stringify({ name: `${config.folder}-astro`, version: '1.0.0', private: true, type: 'module', scripts: { dev: 'astro dev', build: 'astro build', preview: 'astro preview' }, dependencies: Object.fromEntries(Object.entries({ ...rest, ...versions }).sort()) }, null, 2)}\n`)
  write(to('jsconfig.json'), '{ "compilerOptions": { "jsx": "react-jsx", "paths": { "@/*": ["./src/*"] } } }\n')
  write(to('astro.config.mjs'), `import { fileURLToPath } from 'node:url'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  integrations: [react()],
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()], resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } }, build: { cssTarget: ['chrome123', 'edge123', 'firefox128', 'safari17.5'] } },
})
`)
  write(to('README.md'), readFileSync(join(source, 'README.astro.md')))
}
