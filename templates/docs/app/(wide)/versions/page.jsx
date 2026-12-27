import Link from 'next/link'
import { versions } from '@/data/site'
import { dateOf } from '@/lib/pages'

export const metadata = { title: 'Versions', description: 'Which versions of Heddle get fixes, and for how long.' }

export default function Versions() {
  return (
    <div className="mx-auto max-w-[64rem] px-5 pt-12 sm:px-8">
      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Versions</h1>
      <p className="mt-4 max-w-[54ch] text-xl text-muted">A version gets fixes for at least a year after the next one comes out.</p>
      <ul className="mt-10">{versions.map((one, i) => <li className="versionrow" key={one.name}><h2>{one.name}</h2><div><p className="text-lg">{one.text}</p><p className="mt-1 text-sm text-muted">Out since {dateOf(one.out)}. {i ? `${one.until}.` : 'Gets new features and fixes.'}</p></div><Link className={`btn ${i ? '' : 'primary'}`} href={one.href}>{one.link}</Link></li>)}</ul>
      <h2 className="mt-16 text-3xl font-bold tracking-tight">Coming from version 2?</h2>
      <p className="mt-3 max-w-[54ch] text-lg text-muted">Paste a file and get the same cloth in version 3. A whole folder takes one command.</p>
      <Link className="btn mt-5" href="/guides/upgrade">Move from version 2</Link>
    </div>
  )
}
