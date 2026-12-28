import Article from '@/components/article'
import Code from '@/components/code'
import { meta } from '@/lib/react'
import { docs } from '@/lib/links'

const h2 = 'mt-16 mb-5 text-3xl font-semibold tracking-[-0.03em]'

export const metadata = meta('Install', 'Add UI Kit to any project that uses Tailwind CSS 4.')

export default function Page() {
  return (
    <Article path="/docs/" title="Install" description="Add UI Kit to any project that uses Tailwind CSS 4." links={docs} label="Docs" toc={[['add', 'Add the package'], ['import', 'Import it'], ['use', 'Use a class'], ['browsers', 'Name your browsers'], ['font', 'Font']]}>
      <div className="alert warning mt-8"><div><strong>Not on npm yet.</strong> The install command works after the first release.</div></div>
      <h2 className={h2} id="add">1. Add the package</h2>
      <Code lang="bash" label="Terminal" code="npm install @jaisehgal26/ui-kit" />
      <h2 className={h2} id="import">2. Import it after Tailwind</h2>
      <Code lang="css" label="app.css" code={`@import "tailwindcss";\n@import "@jaisehgal26/ui-kit";`} />
      <h2 className={h2} id="use">3. Use a class</h2>
      <Code lang="html" label="HTML" code={`<button class="btn primary">Save changes</button>`} />
      <p className="mt-4 max-w-[68ch] text-muted">Only the classes you use end up in your CSS. It works with React, Vue, Svelte, Astro and plain HTML, because the components are CSS classes.</p>
      <h2 className={h2} id="browsers">Name your browsers</h2>
      <p className="mb-4 max-w-[68ch] text-muted">Next.js and some other tools rewrite the theme colors for older browsers. Then a section cannot have its own light or dark mode. Add this to keep the colors as they are:</p>
      <Code lang="json" label="package.json" code={`"browserslist": ["chrome 123", "edge 123", "firefox 128", "safari 17.5"]`} />
      <h2 className={h2} id="font">Font</h2>
      <p className="mb-4 max-w-[68ch] text-muted">Components use your page's font. This site uses Geist. To match it:</p>
      <Code lang="css" label="app.css" code={`@import "@fontsource-variable/geist";\n\n@theme {\n  --font-sans: "Geist Variable", sans-serif;\n}`} />
    </Article>
  )
}
