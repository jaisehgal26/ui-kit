import Link from 'next/link'
import { Sound } from '@/components/sound'
import { authors, site } from '@/data/site'
import { articles } from '@/lib/posts'

export const metadata = { title: 'About' }

const countOf = (count) => `${count} ${count === 1 ? 'article' : 'articles'}`

export default function About() {
  const all = articles()
  return (
    <>
      <div className="mx-auto max-w-[84rem] px-5 pt-12 sm:px-8">
        <h1 className="max-w-[16ch] text-5xl leading-[0.98] font-semibold tracking-[-0.035em] sm:text-7xl">We write about things you have already heard</h1>
        <div className="mt-10 grid items-end gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,39rem)_minmax(0,1fr)]">
        <div className="reading">
          <div><p>Most sounds have a good reason, and hardly anyone tells you what it is. Earshot takes one at a time: a fridge, a foghorn, the first blackbird. We go and listen, ask somebody who knows, and write it down in a few minutes of reading.</p></div>
          <h2>About the pictures</h2>
          <p>Each one is drawn from its sound. Left to right is time. Bottom to top is pitch, from 45 to 12,000 hertz. A thick line is loud, and a cloud of dashes is noise.</p>
          <p>The sounds are rebuilt, not recorded. We write down when each part starts, how high it is and how it fades, and your browser plays that list. It is a sketch of a foghorn, in the way a drawing is a sketch of a face.</p>
        </div>
        <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2 text-sm text-muted">
          <p className="flex flex-col justify-between text-end"><span>High</span><span>Low</span></p>
          <Sound sound="blackbird" topic="tint" className="h-80 rounded-2xl" />
          <p className="col-start-2 flex justify-between"><span>Start</span><span>7 seconds</span></p>
          <p className="col-start-2 text-base text-ink">A blackbird. Two low, slow phrases, each with a fast, high ending.</p>
        </div>
        </div>
      </div>
      <div className="mx-auto max-w-[84rem] px-5 sm:px-8">
        <h2 className="mt-16 mb-4 text-3xl font-semibold tracking-tight">Who writes it</h2>
        <ul>{authors.map((author) => <li className="grid items-baseline gap-x-10 gap-y-2 border-t border-line py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_7rem]" key={author.id}><div><h3 className="text-2xl font-semibold tracking-tight"><Link className="hover:underline" href={`/authors/${author.id}`}>{author.name}</Link></h3><p className="text-sm text-muted">{author.job}</p></div><p className="read text-muted">{author.text}</p><p className="text-sm text-muted md:text-end">{countOf(all.filter((post) => post.author === author.id).length)}</p></li>)}</ul>
        <h2 className="mt-16 text-3xl font-semibold tracking-tight">Tell us what you heard</h2>
        <p className="read mt-3 mb-6 max-w-[52ch] text-muted">Several of our articles began as a letter that said “what is this noise?” Say where you were, what time it was and what it did.</p>
        <a className="btn primary" href={`mailto:${site.email}`}>Email us</a>
      </div>
    </>
  )
}
