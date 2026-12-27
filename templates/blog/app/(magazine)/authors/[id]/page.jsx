import { Row } from '@/components/post'
import { authorOf, authors } from '@/data/site'
import { articles } from '@/lib/posts'

export const dynamicParams = false
export const generateStaticParams = () => authors.map(({ id }) => ({ id }))
export const generateMetadata = async ({ params }) => ({ title: authorOf((await params).id)?.name })

export default async function Author({ params }) {
  const author = authorOf((await params).id)
  const posts = articles().filter((post) => post.author === author.id)
  return (
    <div className="mx-auto max-w-[84rem] px-5 pt-12 sm:px-8">
      <header className="grid gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div><h1 className="text-5xl font-semibold tracking-[-0.035em] sm:text-7xl">{author.name}</h1><p className="mt-3 text-lg text-muted">{author.job}</p></div>
        <div className="read text-lg"><p>{author.text}</p><p className="mt-3 text-muted">Always packed: {author.keeps[0].toLowerCase() + author.keeps.slice(1)}</p></div>
      </header>
      <h2 className="mt-16 mb-6 text-3xl font-semibold tracking-tight">{posts.length === 1 ? 'One article' : `${posts.length} articles`}</h2>
      <ul>{posts.map((post) => <Row post={post} key={post.slug} />)}</ul>
    </div>
  )
}
