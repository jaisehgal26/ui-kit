import Link from 'next/link'
import { Icon } from '@/components/icons'
import { PageHead, Wrap } from '@/components/parts'
import { roadmap } from '@/data/company'

export const metadata = { title: 'Roadmap' }

export default function Roadmap() {
  return (
    <>
      <PageHead title="What comes next" text="Vote for what you need. We look at the numbers every first Monday, and then we call a few of the people who voted."><Link className="btn lg" href="/changelog">What is done</Link></PageHead>
      <Wrap className="grid gap-x-10 gap-y-16 pb-28 lg:grid-cols-3">
        {roadmap.map(([title, text, items]) => (
          <section key={title}>
            <h2 className="text-4xl">{title}</h2><p className="mt-2 mb-6 text-muted">{text}</p>
            <ul className="border-b border-line">
              {items.map(([id, name, more, votes]) => (
                <li className="flex items-start gap-5 border-t border-line py-5" key={id}>
                  <div className="min-w-0 flex-1"><h3 className="font-medium">{name}</h3><p className="mt-1 text-sm text-muted">{more}</p></div>
                  <button className="btn sm h-auto flex-col gap-0.5 px-3 py-2 aria-pressed:bg-primary aria-pressed:text-primary-content" type="button" data-vote={id} aria-pressed="false"><Icon name="up" /><span className="sr-only">Vote for: {name}. Votes: </span><span className="tabular-nums" data-votes>{votes}</span></button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Wrap>
    </>
  )
}
