/*
  Turns every folder in templates/ into two downloads and a live preview.
  The folder is a real Next.js project. The HTML version is rendered from it, so they always match.

  node templates/build.mjs            all of them
  node templates/build.mjs blog docs  only these

  site/public/downloads/<folder>-next.zip   the project, with the kit copied in
  site/public/downloads/<folder>-html.zip   plain pages, one example of each kind (or all, with "everyPage")
  site/public/downloads/<folder>-astro.zip  the same pages in Astro, with "astro"
  site/public/live/<id>/                    plain pages, all of them, for the preview
  site/src/generated/templates.json         what the site needs to know
*/
import { cpSync, existsSync, globSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, relative } from 'node:path'
import { compile } from '@tailwindcss/node'
import { Scanner } from '@tailwindcss/oxide'
import { build } from 'esbuild'
import { zipSync } from 'fflate'
import { format } from 'prettier'
import { makeAstro } from './astro.mjs'

const root = join(import.meta.dirname, '..')
const out = join(import.meta.dirname, '.build')
const kit = join(root, 'packages/ui-kit/src')
const site = join(root, 'site')
const slashes = (path) => path.replaceAll('\\', '/')
const write = (path, text) => { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, text) }

const zip = (folder, name) => {
  const files = {}
  for (const path of globSync('**/*', { cwd: folder, withFileTypes: false })) if (statSync(join(folder, path)).isFile()) files[`${name}/${slashes(path)}`] = readFileSync(join(folder, path))
  for (const dot of ['.gitignore']) if (existsSync(join(folder, dot))) files[`${name}/${dot}`] = readFileSync(join(folder, dot))
  const data = zipSync(files, { level: 9, mtime: new Date('2027-01-01') })
  write(join(site, 'public/downloads', `${name}.zip`), data)
  return { file: `/downloads/${name}.zip`, size: data.length, files: Object.keys(files).length }
}

/* Stand-ins for the parts of Next.js that a plain page does not have. */
const shims = {
  'next/link': `import { createElement } from 'react'; export default ({ children, ...props }) => createElement('a', props, children)`,
  'next/navigation': `export const usePathname = () => globalThis.__path; export const notFound = () => { throw new Error('notFound on ' + globalThis.__path) }`,
}

const render = async (project, config) => {
  const pages = globSync('app/**/page.jsx', { cwd: project }).map(slashes).map((file) => ({ file, route: `/${file.replace(/^app\//, '').replace(/\/?page\.jsx$/, '').replace(/\([^)]+\)\/?/g, '')}`.replace(/(.)\/$/, '$1') }))
  const layouts = (file) => {
    const parts = dirname(file).split('/')
    return parts.map((_, i) => `${parts.slice(0, parts.length - i).join('/')}/layout.jsx`).filter((path) => existsSync(join(project, path)))
  }
  const special = [['app/not-found.jsx', '/404'], ['app/(shell)/loading.jsx', '/loading'], ['app/(shell)/error.jsx', '/error']].filter(([file]) => existsSync(join(project, file))).map(([file, route]) => ({ file, route }))
  const every = [...pages, ...special]
  const routes = globSync('app/**/route.js', { cwd: project }).map(slashes)
  const unique = [...new Set([...every.flatMap(({ file }) => [file, ...layouts(file)]), ...routes])]
  const entry = `import { renderToStaticMarkup } from 'react-dom/server'\nimport { createElement } from 'react'\n${unique.map((file, i) => `import * as m${i} from './${file}'`).join('\n')}\nexport { renderToStaticMarkup, createElement }\nexport const modules = { ${unique.map((file, i) => `${JSON.stringify(file)}: m${i}`).join(', ')} }`
  const bundle = join(out, `${config.id}-render.cjs`)
  await build({
    stdin: { contents: entry, resolveDir: project, loader: 'js' }, outfile: bundle, bundle: true, platform: 'node', format: 'cjs', jsx: 'automatic',
    alias: { '@': project }, loader: { '.css': 'empty', '.js': 'jsx' }, define: { 'process.env.NODE_ENV': '"production"' }, nodePaths: [join(root, 'node_modules')], logLevel: 'error',
    plugins: [{ name: 'next', setup(b) { b.onResolve({ filter: /^next\// }, ({ path }) => ({ path, namespace: 'next' })); b.onLoad({ filter: /.*/, namespace: 'next' }, ({ path }) => ({ contents: shims[path] ?? `throw new Error('No stand-in for ${path}')`, resolveDir: root })) } }],
  })
  const require = createRequire(import.meta.url)
  delete require.cache[bundle]
  const { modules, renderToStaticMarkup, createElement } = require(bundle)

  /* Pages that read files expect to run in their own folder. */
  const started = process.cwd()
  process.chdir(project)
  const base = modules['app/layout.jsx'].metadata
  const list = []
  for (const { file, route } of every) {
    const page = modules[file]
    const variants = route.includes('[') ? await page.generateStaticParams() : [{}]
    for (const values of variants) {
      const path = route.replace(/\[(\w+)\]/g, (_, key) => values[key])
      globalThis.__path = path
      const params = Promise.resolve(values)
      const meta = page.generateMetadata ? await page.generateMetadata({ params }) : page.metadata
      let tree = page.default.constructor.name === 'AsyncFunction' ? await page.default({ params }) : createElement(page.default)
      for (const layout of layouts(file)) tree = createElement(modules[layout].default, null, tree)
      const title = meta?.title ? base.title.template.replace('%s', meta.title) : base.title.default
      list.push({ route, path, title, description: meta?.description ?? base.description, values, html: renderToStaticMarkup(tree) })
    }
  }
  const files = await Promise.all(routes.map(async (file) => ({ name: file.replace(/^app\/|\/route\.js$/g, ''), text: await modules[file].GET().text() })))
  process.chdir(started)
  return { list, files }
}

/* Page paths become file names: /orders/new is orders-new.html */
const fileFor = (page, config, all) => {
  if (page.route === '/') return 'index.html'
  const special = config.dynamic[page.route]
  if (special) return `${special.file}${all ? `-${Object.values(page.values).join('-')}` : ''}.html`
  return `${page.route.slice(1).replaceAll('/', '-')}.html`
}

const writeHtml = async ({ list, files }, config, folder, live) => {
  const all = live || config.everyPage
  const names = new Map(list.map((page) => [page.path, fileFor(page, config, all)]))
  for (const { name, text } of files) write(join(folder, name), text.replace(/(https:\/\/example\.com)(\/[\w/-]*)(?=[<")#])/g, (_, site, path) => `${site}/${path === '/' ? '' : names.get(path) ?? path.slice(1)}`).replace(/"url":"(\/[^"]*)"/g, (_, path) => `"url":"${names.get(path)}"`))
  const written = []
  for (const page of list) {
    const special = config.dynamic[page.route]
    if (special && !all && !Object.values(page.values).includes(special.example)) continue
    const point = (_, name, url) => {
      if (files.some((file) => url === `/${file.name}`)) return `${name}="${url.slice(1)}"`
      if (/\.\w+$/.test(url)) return `${name}="assets${url}"`
      const [path, hash] = url.split('#')
      const target = names.get(path)
      if (!target) throw new Error(`${page.path} links to ${url}, which does not exist`)
      return `${name}="${target}${hash ? `#${hash}` : ''}"`
    }
    const html = page.html
      .replace(/<link rel="preload"[^>]*>/g, '')
      .replace(/\s(data-[\w-]+)="true"/g, ' $1')
      .replace(/(?<=\s)(href|src|data-go)="(\/[^"]*)"/g, point)
      .replace('<head>', `<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${page.title}</title><meta name="description" content="${page.description}">${live ? '<meta name="robots" content="noindex">' : ''}${files.some((file) => file.name === 'feed.xml') ? '<link rel="alternate" type="application/rss+xml" href="feed.xml">' : ''}<link rel="icon" href="assets/icon.svg"><link rel="stylesheet" href="assets/style.css">`)
      .replace('</body>', '<script src="assets/app.js"></script></body>')
    const file = names.get(page.path)
    write(join(folder, file), live ? `<!doctype html>${html}` : await format(`<!doctype html>${html}`, { parser: 'html', printWidth: 140, bracketSameLine: true }))
    written.push({ route: page.route, path: page.path, file })
  }
  return written
}

const buildCss = async (folder) => {
  const compiler = await compile(readFileSync(join(folder, 'src/style.css'), 'utf8'), { base: join(folder, 'src'), onDependency() {} })
  const scanner = new Scanner({ sources: [{ base: folder, pattern: '*.html', negated: false }, { base: join(folder, 'assets'), pattern: 'app.js', negated: false }] })
  write(join(folder, 'assets/style.css'), compiler.build(scanner.scan()))
}

const made = []
const only = process.argv.slice(2)
const before = only.length ? JSON.parse(readFileSync(join(site, 'src/generated/templates.json'), 'utf8')) : []
rmSync(out, { recursive: true, force: true })
const settings = (id) => JSON.parse(readFileSync(join(import.meta.dirname, id, 'template.json'), 'utf8'))
const ids = readdirSync(import.meta.dirname).filter((name) => existsSync(join(import.meta.dirname, name, 'template.json'))).sort((a, b) => settings(a).order - settings(b).order)
for (const id of ids) {
  const kept = !only.includes(id) && before.find((one) => one.id === id)
  if (kept) { made.push(kept); continue }
  const source = join(import.meta.dirname, id)
  const config = settings(id)
  const next = join(out, `${config.folder}-next`)
  const html = join(out, `${config.folder}-html`)
  const live = join(site, 'public/live', id)

  /* Next.js: the folder itself, plus the kit */
  cpSync(source, next, { recursive: true, filter: (path) => !/template\.json$|README\.\w+\.md$|node_modules|\.next/.test(relative(source, path)) })
  cpSync(kit, join(next, 'ui-kit'), { recursive: true })
  cpSync(join(kit, '../LICENSE'), join(next, 'ui-kit/LICENSE'))

  /* HTML: the same pages, rendered */
  const rendered = await render(next, config)
  const { list } = rendered
  cpSync(join(next, 'public'), join(html, 'assets'), { recursive: true })
  cpSync(kit, join(html, 'src/ui-kit'), { recursive: true, filter: (path) => !/\.[jt]s$/.test(path) })
  cpSync(join(kit, '../LICENSE'), join(html, 'src/ui-kit/LICENSE'))
  const styles = readdirSync(join(next, 'app')).filter((name) => name.endsWith('.css') && name !== 'globals.css')
  for (const name of styles) cpSync(join(next, 'app', name), join(html, 'src', name))
  write(join(html, 'src/style.css'), readFileSync(join(next, 'app/globals.css'), 'utf8')
    .replace('@import "tailwindcss";', '@import "tailwindcss" source(none);').replace('"../ui-kit/index.css"', '"./ui-kit/index.css"').replaceAll('url("/', 'url("')
    .replace(/(?:@import [^\n]+\n)+/, (imports) => `${imports}@source "../*.html";\n@source "../assets/app.js";\n`))
  write(join(html, 'package.json'), `${JSON.stringify({ name: `${config.folder}-html`, version: '1.0.0', private: true, scripts: { css: 'tailwindcss -i src/style.css -o assets/style.css', 'css:watch': 'npm run css -- --watch' }, devDependencies: { '@tailwindcss/cli': '^4.3.5', tailwindcss: '^4.3.5' } }, null, 2)}\n`)
  write(join(html, 'README.md'), readFileSync(join(source, 'README.html.md')))
  await build({ stdin: { contents: `import './lib/app.js'${/charts/.test(readFileSync(join(next, 'components/behavior.jsx'), 'utf8')) ? "\nimport './ui-kit/charts.js'" : ''}`, resolveDir: next }, outfile: join(html, 'assets/app.js'), bundle: true, format: 'iife', target: 'es2022', charset: 'utf8', legalComments: 'inline', logLevel: 'error',
    /* Bundling drops comments, and the README tells people to look for "Your turn". */
    plugins: [{ name: 'your-turn', setup(b) { b.onLoad({ filter: /[\\/]lib[\\/][\w-]+\.js$/ }, ({ path }) => ({ contents: readFileSync(path, 'utf8').replace(/^(\s*)\/\/ (Your turn.*)$/gm, '$1/*! $2 */').replace(/^(\s*)\/\*(?= (?:(?!\*\/)[^\n])*Your turn)/gm, '$1/*!') })) } }],
  })

  const pages = await writeHtml(rendered, config, html, false)
  rmSync(live, { recursive: true, force: true })
  cpSync(html, live, { recursive: true, filter: (path) => !/\.html$|package\.json$|README\.md$/.test(path) && relative(html, path).split(/[\\/]/)[0] !== 'src' })
  const everyPage = await writeHtml(rendered, config, live, true)
  cpSync(join(html, 'src'), join(live, 'src'), { recursive: true })
  await buildCss(html)
  await buildCss(live)
  rmSync(join(live, 'src'), { recursive: true })

  if (config.astro) makeAstro({ next, folder: join(out, `${config.folder}-astro`), config, source })

  const nameOf = (route) => config.titles[route] ?? list.find((page) => page.route === route).title.split(' | ')[0]
  const preview = (route) => everyPage.find((page) => page.route === route && (!config.dynamic[route] || page.path.includes(config.dynamic[route].example))).file
  const listed = config.groups.flatMap(([, routes]) => routes)
  for (const { route } of pages) if (!listed.includes(route)) throw new Error(`${id}: ${route} is missing from groups in template.json`)
  made.push({
    id, name: config.name, summary: config.summary, features: config.features, count: new Set(pages.map((page) => page.route)).size,
    groups: config.groups.map(([name, routes]) => ({ name, pages: routes.map((route) => ({ name: nameOf(route), url: `/live/${id}/${preview(route)}` })) })),
    downloads: { next: zip(next, `${config.folder}-next`), html: zip(html, `${config.folder}-html`), ...(config.astro && { astro: zip(join(out, `${config.folder}-astro`), `${config.folder}-astro`) }) },
  })
  console.log(`${config.name}: ${pages.length} pages, ${everyPage.length} in the preview, HTML ${Math.round(made.at(-1).downloads.html.size / 1024)} KB, Next.js ${Math.round(made.at(-1).downloads.next.size / 1024)} KB`)
}
write(join(site, 'src/generated/templates.json'), `${JSON.stringify(made, null, 2)}\n`)
