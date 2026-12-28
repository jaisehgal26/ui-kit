import { components } from '@jaisehgal26/ui-kit/docs'
import Article from '@/components/article'
import Builder from '@/components/builder'
import Code from '@/components/code'
import Example from '@/components/example'
import Rows from '@/components/rows'
import { meta } from '@/lib/react'
import { componentLinks } from '@/lib/links'

const h2 = 'mt-20 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl'

export const dynamicParams = false
export const generateStaticParams = () => components.map(({ id }) => ({ id }))
const find = async (params) => {
  const { id } = await params
  return components.find((c) => c.id === id)
}
export async function generateMetadata({ params }) {
  const { name, summary } = await find(params)
  return meta(name, summary)
}

export default async function Page({ params }) {
  const c = await find(params)
  const toc = [
    ['try-it', 'Try it'],
    ['classes', 'Classes'],
    ...c.examples.map((e) => [e.id, e.title]),
    ...(c.attributes.length ? [['attributes', 'Attributes']] : []),
    ['accessibility', 'Accessibility'],
    ['import', 'Import on its own'],
  ]
  return (
    <Article path={`/components/${c.id}/`} title={c.name} description={c.summary} links={componentLinks} label="Components" toc={toc} stage={<div><Builder component={c} /></div>}>
      {c.note && <div className="alert info mt-4"><div>{c.note}</div></div>}

      <h2 className={h2} id="classes">Classes</h2>
      <Rows head={['Class', 'Type', 'What it does']} rows={c.classes} />

      <h2 className={h2}>Examples</h2>
      {c.examples.map((e) => <Example key={e.id} {...e} />)}

      {c.attributes.length > 0 && <>
        <h2 className={h2} id="attributes">Attributes</h2>
        <Rows head={['Attribute', 'What it does']} rows={c.attributes} />
      </>}

      <h2 className={h2} id="accessibility">Accessibility</h2>
      <ul className="mt-4 grid max-w-[68ch] list-disc gap-2 pl-5 marker:text-muted">{c.access.map((a) => <li key={a}>{a}</li>)}</ul>

      <h2 className={h2} id="import">Import on its own</h2>
      <p className="mt-1 mb-4 max-w-[68ch] text-muted">Importing the whole kit only adds the classes you use, so this is optional.</p>
      <Code lang="css" label="app.css" code={`@import "tailwindcss";\n@import "@jaisehgal26/ui-kit/theme.css";\n@import "@jaisehgal26/ui-kit/words.css";\n@import "@jaisehgal26/ui-kit/${c.id}.css";`} />
    </Article>
  )
}
