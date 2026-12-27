import Link from 'next/link'
import { Row } from '@/components/post'
import { articles } from '@/lib/posts'

export const metadata = { title: 'Saved' }

export default function Saved() {
  return (
    <div className="mx-auto max-w-[64rem] px-5 pt-12 sm:px-8">
      <h1 className="text-5xl font-semibold tracking-[-0.035em] sm:text-7xl">Saved</h1>
      <p className="read mt-4 text-lg text-muted">This list stays in your browser. We cannot see it.</p>
      <h2 className="sr-only">Articles</h2>
      <ul className="mt-10" data-saved-list>{articles().map((post) => <Row post={post} hidden key={post.slug} />)}</ul>
      <div className="mt-10 grid justify-items-start gap-4" data-saved-empty><p className="text-xl font-medium">Nothing saved yet</p><p className="read max-w-[44ch] text-muted">Use the bookmark beside an article to keep it here.</p><Link className="btn primary" href="/archive">Find something to read</Link></div>
    </div>
  )
}
