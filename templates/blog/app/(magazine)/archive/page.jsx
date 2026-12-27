import Link from 'next/link'
import { Sound } from '@/components/sound'
import { topicOf, topics } from '@/data/site'
import { sounds } from '@/data/sounds'
import { articles, dateOf } from '@/lib/posts'

export const metadata = { title: 'Archive' }

export default function Archive() {
  const posts = articles()
  const seconds = posts.reduce((sum, post) => sum + sounds[post.sound].length, 0)
  return (
    <div className="mx-auto max-w-[84rem] px-5 pt-12 sm:px-8">
      <h1 className="max-w-[18ch] text-5xl leading-none font-semibold tracking-[-0.035em] sm:text-7xl"><span data-archive-count>{posts.length} sounds</span>, <span data-archive-time>{seconds} seconds</span></h1>
      <p className="read mt-5 max-w-[52ch] text-lg text-muted">Every strip is as long as its sound. One column is one second.</p>
      <form className="mt-10 mb-6 flex flex-wrap items-center justify-between gap-4" data-archive>
        <fieldset className="chips"><legend className="sr-only">Topic</legend><label><input type="radio" name="topic" value="" defaultChecked />All</label>{topics.map((topic) => <label key={topic.id}><input type="radio" name="topic" value={topic.id} />{topic.name}</label>)}</fieldset>
        <div className="flex items-center gap-2"><button className="btn" type="button" data-play-all>Play them all</button><select className="select w-44" name="sort" aria-label="Order" defaultValue="newest"><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="longest">Longest sound</option><option value="shortest">Shortest sound</option></select></div>
      </form>
      <ol data-archive-list>
        {posts.map((post) => (
          <li className="soundline" data-topic={post.topic} data-date={post.date} data-long={sounds[post.sound].length} key={post.slug}>
            <time className="text-sm text-muted" dateTime={post.date}>{dateOf(post.date)}</time>
            <div className="soundtrack" style={{ '--long': sounds[post.sound].length }}><Sound sound={post.sound} topic={post.topic} size="sm" /></div>
            <div><h2 className="text-lg leading-tight font-semibold tracking-tight"><Link className="hover:underline" href={`/articles/${post.slug}`}>{post.title}</Link></h2><p className="mt-1 text-sm text-muted">{topicOf(post.topic).name}, {sounds[post.sound].length} seconds</p></div>
          </li>
        ))}
      </ol>
    </div>
  )
}
