import { Row, Tall } from '@/components/post'
import { topicOf, topics } from '@/data/site'
import { articles } from '@/lib/posts'

export const dynamicParams = false
export const generateStaticParams = () => topics.map(({ id }) => ({ id }))
export const generateMetadata = async ({ params }) => ({ title: topicOf((await params).id)?.name })

export default async function Topic({ params }) {
  const topic = topicOf((await params).id)
  const [first, ...rest] = articles().filter((post) => post.topic === topic.id)
  return (
    <div className="mx-auto max-w-[84rem] px-5 pt-12 sm:px-8">
      <h1 className="text-5xl font-semibold tracking-[-0.035em] sm:text-7xl">{topic.name}</h1>
      <p className="read mt-4 max-w-[46ch] text-lg text-muted">{topic.text}</p>
      <h2 className="sr-only">Newest</h2>
      <div className="mt-12"><Tall post={first} height="h-80" title="text-4xl" /></div>
      <h2 className="sr-only">More</h2>
      <ul className="mt-16">{rest.map((post) => <Row post={post} key={post.slug} />)}</ul>
    </div>
  )
}
