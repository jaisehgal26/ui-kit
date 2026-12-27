import Link from 'next/link'
import { PageHead, Wrap } from '@/components/parts'
import { team } from '@/data/company'

export const metadata = { title: 'Team' }

/* A cast list, as in a theater program */
export default function Team() {
  return (
    <>
      <PageHead title="In order of appearance" text="Sixteen people make Understudy. One of them is away, and yes, we have cover." />
      <Wrap className="pb-28">
        <div className="paper mx-auto max-w-4xl px-6 py-12 sm:px-16 sm:py-20" data-mode="light">
          {team.map(([title, people]) => (
            <section className="mt-14 first:mt-0" key={title}>
              <h2 className="mb-4 text-center text-3xl sm:text-4xl">{title}</h2>
              <ul className="cast sm:text-lg">
                {people.map(([role, name, note]) => (
                  <li className="!flex-wrap" key={name}>
                    <span className="text-muted">{role}</span><i className="dots" />
                    <span className="font-display font-semibold">{note?.startsWith('/') ? <Link className="link" href={note}>{name}</Link> : name}</span>
                    {note && !note.startsWith('/') && <span className="-mt-1 w-full text-sm text-muted">{note}</span>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Wrap>
    </>
  )
}
