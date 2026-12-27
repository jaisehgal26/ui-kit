import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Crickets } from '@/components/crickets'
import { Icon } from '@/components/icons'
import { Byline, Tall } from '@/components/post'
import { Save, SignUp } from '@/components/shared'
import { Clip, Picture, Sound } from '@/components/sound'
import { authorOf } from '@/data/site'
import { articles, contentOf, dateOf } from '@/lib/posts'

export const dynamicParams = false
export const generateStaticParams = () => articles().map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = articles().find((one) => one.slug === slug)
  return { title: post?.title, description: post?.summary }
}

export default async function Article({ params }) {
  const { slug } = await params
  const all = articles()
  const post = all.find((one) => one.slug === slug)
  if (!post) notFound()
  const { blocks, headings } = contentOf(post)
  const author = authorOf(post.author)
  const near = [...all.filter((one) => one.topic === post.topic), ...all].filter((one, i, list) => one.slug !== slug && list.indexOf(one) === i).slice(0, 2)
  return (
    <article data-article>
      <Sound sound={post.sound} topic={post.topic} className="h-[min(24rem,46vh)] min-h-56" size="lg" />
      <header className="mx-auto max-w-[84rem] px-5 pt-9 pb-12 sm:px-8 lg:ps-[calc(17rem+2rem)]">
        <h1 className="max-w-[17ch] text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.035em]">{post.title}</h1>
        <p className="read mt-5 max-w-[42ch] text-xl text-muted">{post.summary}</p>
        <Byline post={post} className="mt-6" />
        <p className="mt-1 text-sm text-muted"><time dateTime={post.date}>{dateOf(post.date)}</time></p>
      </header>

      <div className="readbar" aria-hidden="true">
        <div className="mx-auto flex h-full max-w-[84rem] items-center gap-6 px-5 sm:px-8">
          <p className="w-[15rem] truncate text-sm font-medium max-lg:hidden">{post.title}</p>
          <div className="track" data-read><div><Picture sound={post.sound} /></div><div className="done"><Picture sound={post.sound} /></div></div>
        </div>
      </div>

      <div className="mx-auto max-w-[84rem] px-5 pt-12 sm:px-8 lg:grid lg:grid-cols-[15rem_minmax(0,39rem)] lg:gap-8">
        <aside className="max-lg:mb-10 lg:sticky lg:top-24 lg:self-start">
          <nav className="contents" aria-label="In this article" data-contents>{headings.map(({ id, text }) => <a href={`#${id}`} key={id} dangerouslySetInnerHTML={{ __html: text }} />)}</nav>
          <div className="mt-5 flex gap-2"><Save slug={post.slug} className="btn icon sm" /><button className="btn icon sm" type="button" aria-label="Copy the link" data-copy-link><Icon name="link" /></button></div>
        </aside>
        <div className="reading" data-body>
          {blocks.map((block, i) => block.kind === 'text' ? <div dangerouslySetInnerHTML={{ __html: block.html }} key={i} /> : block.kind === 'sound' ? <Clip sound={block.id} topic={post.topic} key={i} /> : <Crickets topic={post.topic} key={i} />)}
        </div>
      </div>

      <div className="mx-auto max-w-[84rem] px-5 sm:px-8">
        <section className="mt-16 lg:ms-[17rem] lg:max-w-[39rem]">
          <div className="flex gap-4 border-t border-line pt-6"><span className="avatar" aria-hidden="true">{author.name.split(' ').map((part) => part[0]).join('')}</span><div><h2 className="font-semibold"><Link className="hover:underline" href={`/authors/${author.id}`}>{author.name}</Link></h2><p className="read mt-1 text-[0.9375rem] text-muted">{author.text}</p></div></div>
        </section>
        <section className="mt-24"><h2 className="mb-7 text-3xl font-semibold tracking-tight">Listen to these next</h2><div className="grid gap-x-10 gap-y-12 md:grid-cols-2">{near.map((one) => <Tall post={one} height="h-52" title="text-2xl" key={one.slug} />)}</div></section>
        <section className="mt-24 grid items-end gap-x-16 gap-y-6 lg:grid-cols-2"><div><h2 className="text-3xl font-semibold tracking-tight">One sound, every second Sunday</h2><p className="read mt-3 text-muted">A short letter with a sound to listen for that week, and where to stand.</p></div><SignUp id="article-email" /></section>
      </div>
    </article>
  )
}
