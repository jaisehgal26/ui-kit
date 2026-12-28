import { charts } from '@jaisehgal26/ui-kit/docs'
import Article from '@/components/article'
import ChartBox from '@/components/chart-box'
import ChartsBehavior from '@/components/charts-behavior'
import Code from '@/components/code'
import Rows from '@/components/rows'
import { meta } from '@/lib/react'
import { chartLinks } from '@/lib/links'

const h2 = 'mt-20 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl'

export const dynamicParams = false
export const generateStaticParams = () => charts.map(({ id }) => ({ id }))
const find = async (params) => {
  const { id } = await params
  return charts.find((c) => c.id === id)
}
export async function generateMetadata({ params }) {
  const { name, summary } = await find(params)
  return meta(name, summary)
}

export default async function Page({ params }) {
  const c = await find(params)
  const toc = [['try-it', 'Try it'], ...c.examples.map((e) => [e.id, e.title]), ['options', 'Options'], ['accessibility', 'Accessibility'], ['setup', 'Set up']]
  return (
    <Article path={`/charts/${c.id}/`} title={c.name} description={c.summary} links={chartLinks} label="Charts" toc={toc} stage={<div><ChartBox id="try-it" type={c.id} options={c.base} choices={c.try} live /></div>}>
      <p className="mt-10 max-w-[56ch] text-xl leading-relaxed text-pretty"><strong className="font-semibold">Use it for:</strong> {c.use}</p>
      {c.note && <div className="alert info mt-4"><div>{c.note}</div></div>}

      {c.examples.length > 0 && <h2 className={h2}>Examples</h2>}
      {c.examples.map((e) => <ChartBox key={e.id} id={e.id} title={e.title} text={e.text} type={c.id} options={e.options} />)}

      <h2 className={h2} id="options">Options</h2>
      <Rows head={['Option', 'Give it', 'What it does']} rows={c.rows} />

      <h2 className={h2} id="accessibility">Accessibility</h2>
      <ul className="mt-4 grid max-w-[68ch] list-disc gap-2 pl-5 marker:text-muted">{c.access.map((a) => <li key={a}>{a}</li>)}</ul>

      <h2 className={h2} id="setup">Set up</h2>
      <p className="mt-1 mb-4 max-w-[68ch] text-muted">Once per project. The first line draws charts and adds the readouts.{c.maps && ' The second one adds the outlines of the world, for the map and the globe.'}</p>
      <Code lang="js" label="JavaScript" code={`import '@jaisehgal26/ui-kit/charts.js'${c.maps ? "\nimport '@jaisehgal26/ui-kit/maps.js'" : ''}`} />
      <p className="mt-6 mb-4 max-w-[68ch] text-muted">In React, also import the component. It draws on the server too.</p>
      <Code lang="jsx" label="React" code={`import { Chart } from '@jaisehgal26/ui-kit/react'`} />
      <ChartsBehavior />
    </Article>
  )
}
