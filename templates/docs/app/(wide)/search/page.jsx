import Link from 'next/link'

export const metadata = { title: 'Search' }

export default function Search() {
  return (
    <div className="mx-auto max-w-[56rem] px-5 pt-12 sm:px-8" data-search data-go="/search-index.js">
      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Search</h1>
      <form className="mt-8" role="search" data-search-form><input className="input lg" type="search" name="q" aria-label="Search the docs" placeholder="A word, a sign, a message" autoComplete="off" data-query /></form>
      <p className="mt-5 text-muted" role="status" data-count />
      <ul className="results" data-results />
      <div data-hint><p className="text-muted">Mistyped words are fine. You can also start with <Link className="link" href="/reference">every word on one page</Link> or <Link className="link" href="/reference/errors">all error messages</Link>.</p></div>
    </div>
  )
}
