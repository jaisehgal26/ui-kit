import { Row } from '@/components/post'
import { articles } from '@/lib/posts'

export const metadata = { title: 'Search' }
const ideas = ['whistle', 'lake', 'traffic', '60 times a second', 'night']

export default function Search() {
  return (
    <div className="mx-auto max-w-[64rem] px-5 pt-12 sm:px-8" data-search>
      <h1 className="text-5xl font-semibold tracking-[-0.035em] sm:text-7xl">Search</h1>
      <form className="mt-8" role="search" data-search-form><input className="input lg w-full" type="search" name="q" aria-label="Search all articles" placeholder="A word, a name, a sound" autoComplete="off" data-search-box /></form>
      <p className="mt-5 text-muted" role="status" data-search-count />
      <div className="mt-2 flex flex-wrap items-center gap-2" data-search-ideas><span className="me-1 text-muted">Try</span>{ideas.map((idea) => <button className="btn sm" type="button" data-idea key={idea}>{idea}</button>)}</div>
      <h2 className="sr-only">Results</h2>
      <ul className="mt-6">{articles().map((post) => <Row post={post} more hidden key={post.slug} />)}</ul>
    </div>
  )
}
