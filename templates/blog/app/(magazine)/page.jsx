import Link from 'next/link'
import { Byline, Row, Tall } from '@/components/post'
import { SignUp } from '@/components/shared'
import { Picture, Sound } from '@/components/sound'
import { topics } from '@/data/site'
import { articles, dateOf, notes } from '@/lib/posts'

export default function Home() {
  const [first, second, third, ...rest] = articles()
  const [note] = notes()
  return (
    <>
      <article>
        <Sound sound={first.sound} topic={first.topic} className="h-[min(30rem,58vh)] min-h-64" size="lg" />
        <div className="mx-auto grid max-w-[84rem] items-end gap-x-14 gap-y-5 px-5 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <h1 className="text-[clamp(2.75rem,7.2vw,6rem)] leading-[0.95] font-semibold tracking-[-0.035em]"><Link className="hover:underline" href={`/articles/${first.slug}`}>{first.title}</Link></h1>
          <div><p className="read text-xl">{first.summary}</p><Byline post={first} className="mt-4" /></div>
        </div>
      </article>
      <div className="mx-auto max-w-[84rem] px-5 sm:px-8">
        <p className="mt-14 border-t border-line pt-5 text-lg text-muted">Every picture here is its sound. <span className="text-ink">Time runs to the right and pitch goes up.</span> Press play and follow the line.</p>

        <h2 className="sr-only">New</h2>
        <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <Tall post={second} height="h-80" title="text-4xl" />
          <Tall post={third} height="h-80" title="text-3xl" />
        </div>

        <section className="mt-24">
          <h2 className="mb-6 text-3xl font-semibold tracking-tight">Earlier</h2>
          <ul>{rest.slice(0, 5).map((post) => <Row post={post} key={post.slug} />)}</ul>
          <Link className="btn mt-4" href="/archive">See all {rest.length + 3} articles</Link>
        </section>

        <section className="mt-24">
          <h2 className="mb-6 text-3xl font-semibold tracking-tight">Topics</h2>
          <TopicBands />
        </section>

        <div className="mt-24 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <section>
            <h2 className="text-3xl font-semibold tracking-tight">From Wren’s notebook</h2>
            <p className="mt-2 text-sm text-muted">{dateOf(note.date, false)}</p>
            <div className="reading mt-3" dangerouslySetInnerHTML={{ __html: note.html }} />
            <Link className="btn mt-6" href="/notebook">Open the notebook</Link>
          </section>
          <section>
            <h2 className="text-3xl font-semibold tracking-tight">One sound, every second Sunday</h2>
            <p className="read mt-3 mb-6 text-muted">A short letter with a sound to listen for that week, and where to stand.</p>
            <SignUp id="home-email" />
          </section>
        </div>
      </div>
    </>
  )
}

function TopicBands() {
  const all = articles()
  return (
    <ul className="grid gap-2">
      {topics.map((topic) => {
        const posts = all.filter((post) => post.topic === topic.id)
        return (
          <li key={topic.id}>
            <Link className={`ground-${topic.ground} group relative flex h-24 items-center overflow-hidden rounded-xl px-6`} href={`/topics/${topic.id}`}>
              <div className="absolute inset-y-0 end-0 flex w-[62%] opacity-45 transition-opacity group-hover:opacity-100">{posts.slice(0, 3).map((post) => <div className="relative flex-1" key={post.slug}><Picture sound={post.sound} /></div>)}</div>
              <span className="relative text-2xl font-semibold tracking-tight">{topic.name}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
