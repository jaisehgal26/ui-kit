import Link from 'next/link'
import { Save } from './shared'
import { Sound } from './sound'
import { authorOf, topicOf } from '@/data/site'
import { dateOf } from '@/lib/posts'

export function Byline({ post, className = '' }) {
  return <p className={`text-sm text-muted ${className}`}>By <Link className="text-ink underline decoration-1 underline-offset-4 hover:decoration-2" href={`/authors/${post.author}`}>{authorOf(post.author).name}</Link> in <Link className="text-ink underline decoration-1 underline-offset-4 hover:decoration-2" href={`/topics/${post.topic}`}>{topicOf(post.topic).name}</Link>, {post.minutes} min to read</p>
}

/* The picture above, the words below */
export function Tall({ post, height = 'h-64', title = 'text-3xl' }) {
  return (
    <article>
      <Sound sound={post.sound} topic={post.topic} className={`${height} rounded-2xl`} />
      <h3 className={`mt-5 leading-[1.08] font-semibold tracking-tight ${title}`}><Link className="hover:underline" href={`/articles/${post.slug}`}>{post.title}</Link></h3>
      <p className="read mt-2.5 max-w-[46ch] text-muted">{post.summary}</p>
      <Byline post={post} className="mt-3" />
    </article>
  )
}

/* One line in a list. The picture is on the left. */
export function Row({ post, hidden, more }) {
  return (
    <li className="postrow" data-post={post.slug} data-text={more ? post.text : undefined} data-topic={post.topic} hidden={hidden}>
      <Sound sound={post.sound} topic={post.topic} className="h-28 rounded-xl" size="sm" />
      <div className="min-w-0">
        <h3 className="text-xl leading-tight font-semibold tracking-tight"><Link className="hover:underline" href={`/articles/${post.slug}`} data-title>{post.title}</Link></h3>
        <p className="read mt-1.5 max-w-[60ch] text-[0.9375rem] text-muted" data-summary>{post.summary}</p>
        <p className="mt-2 text-sm text-muted">{authorOf(post.author).name}, {dateOf(post.date)}</p>
      </div>
      <Save slug={post.slug} />
    </li>
  )
}
