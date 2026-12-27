import Link from 'next/link'
import { releases } from '@/data/site'
import { dateOf } from '@/lib/pages'

export const metadata = { title: 'Changelog', description: 'What is new in Heddle, and what was fixed.' }
const kinds = { new: ['New', 'success'], better: ['Better', 'info'], fixed: ['Fixed', 'warning'] }

export default function Changelog() {
  return (
    <div className="mx-auto max-w-[64rem] px-5 pt-12 sm:px-8">
      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Changelog</h1>
      <fieldset className="chips mt-8" data-filter="releases"><legend className="sr-only">Show</legend><label><input type="radio" name="kind" value="" defaultChecked />Everything</label>{Object.entries(kinds).map(([kind, [name]]) => <label key={kind}><input type="radio" name="kind" value={kind} />{name}</label>)}</fieldset>
      <div id="releases">
        {releases.map((release) => (
          <section className="release" id={`v${release.name}`} key={release.name}>
            <div><h2><a href={`#v${release.name}`}>{release.name}</a></h2><p className="text-sm text-muted">{dateOf(release.date)}</p>{release.breaks && <span className="badge danger mt-2">Needs changes</span>}</div>
            <div><p className="text-xl leading-snug">{release.text}</p><ul>{release.changes.map(([kind, text, href]) => <li data-kind={kind} key={text}><span className={`badge ${kinds[kind][1]}`}>{kinds[kind][0]}</span><p>{text} {href && <Link className="link" href={href}>Read more</Link>}</p></li>)}</ul></div>
          </section>
        ))}
      </div>
    </div>
  )
}
