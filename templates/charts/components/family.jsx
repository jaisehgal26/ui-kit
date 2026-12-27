/* One family of charts. The charts themselves are in examples/. */
import Link from 'next/link'
import { families } from '@/data/store'
import { examples } from '@/examples'
import { Icon } from './icons'
import { Links } from './nav'
import { PageHead, Plot } from './parts'

export function Family({ id }) {
  const at = families.findIndex(([key]) => key === id)
  const [, name, use] = families[at]
  const next = families[(at + 1) % families.length]
  return (
    <>
      <PageHead title={name} text={use} />
      <div className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-[11rem_minmax(0,1fr)]">
        <nav className="familynav" aria-label="Kinds of charts"><Links links={[...families.map(([key, text]) => [`/charts/${key}`, text]), ['/charts/states', 'When there is no data']]} /></nav>
        <div className="grid min-w-0 grid-cols-1 gap-x-12 gap-y-16 xl:grid-cols-2">
          {examples[id].map((e) => (
            <div className={`min-w-0 ${e.wide ? 'xl:col-span-2' : ''}`} id={e.id} key={e.id}>
              <Plot title={e.name} text={e.use} items={e.items} table={e.table} action={!e.table && <button className="btn icon ghost sm" data-copy-chart aria-label={`Copy HTML: ${e.name}`}><Icon name="copy" /></button>}>{e.chart({ height: '17rem' })}</Plot>
            </div>
          ))}
          <Link className="link self-start xl:col-span-2" href={`/charts/${next[0]}`}>Next: {next[1]}</Link>
        </div>
      </div>
    </>
  )
}
