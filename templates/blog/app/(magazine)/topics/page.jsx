import Link from 'next/link'
import { Picture } from '@/components/sound'
import { topics } from '@/data/site'
import { articles } from '@/lib/posts'

export const metadata = { title: 'Topics' }

export default function Topics() {
  const all = articles()
  return (
    <div className="mx-auto max-w-[84rem] px-5 pt-12 sm:px-8">
      <h1 className="text-5xl font-semibold tracking-[-0.035em] sm:text-7xl">Topics</h1>
      <p className="read mt-4 text-lg text-muted">Each topic has its own background, on every page.</p>
      <div className="mt-12 grid gap-14">
        {topics.map((topic) => {
          const posts = all.filter((post) => post.topic === topic.id)
          return (
            <section key={topic.id}>
              <div className={`ground-${topic.ground} flex h-40 overflow-hidden rounded-2xl`} aria-hidden="true">{posts.map((post) => <div className="relative flex-1" key={post.slug}><Picture sound={post.sound} /></div>)}</div>
              <div className="mt-5 grid gap-x-12 gap-y-3 md:grid-cols-2">
                <div><h2 className="text-3xl font-semibold tracking-tight"><Link className="hover:underline" href={`/topics/${topic.id}`}>{topic.name}</Link></h2><p className="read mt-1.5 max-w-[40ch] text-muted">{topic.text}</p></div>
                <ul className="grid content-start gap-1.5">{posts.map((post) => <li key={post.slug}><Link className="text-lg hover:underline" href={`/articles/${post.slug}`}>{post.title}</Link></li>)}</ul>
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
