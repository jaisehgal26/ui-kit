import Link from 'next/link'
import { Cloth, openIn } from '@/components/cloth'
import { examples, kinds } from '@/data/examples'

export const metadata = { title: 'Examples', description: 'Twelve kinds of cloth to take apart.' }

export default function Examples() {
  return (
    <div className="mx-auto max-w-[78rem] px-5 pt-12 sm:px-8">
      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">The sample book</h1>
      <p className="mt-4 max-w-[52ch] text-xl text-muted">Twelve kinds of cloth. Open one in the playground and pull a thread.</p>
      <fieldset className="chips mt-8 mb-10" data-filter="samples"><legend className="sr-only">Kind</legend><label><input type="radio" name="kind" value="" defaultChecked />All</label>{kinds.map((kind) => <label key={kind}><input type="radio" name="kind" value={kind} />{kind}</label>)}</fieldset>
      <ul className="samples" id="samples">
        {examples.map((one) => <li data-kind={one.kind} key={one.id}><Link href={openIn(one.code)}><Cloth code={one.code} id={`sample-${one.id}`} size={8} className="sample" /><h2>{one.name}</h2><p>{one.text}</p></Link></li>)}
      </ul>
    </div>
  )
}
