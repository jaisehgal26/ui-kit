import Link from 'next/link'
import { Look, Mark } from '@/components/shared'
import { Clip } from '@/components/sound'
import { site } from '@/data/site'
import { dateOf, notes } from '@/lib/posts'

export const metadata = { title: 'Wren’s notebook' }

/* The second home page: one person, short notes, newest first. To start here, move this file to app/page.jsx. */
export default function Notebook() {
  return (
    <div className="mx-auto max-w-[56rem] px-5 sm:px-8">
      <header className="flex items-center justify-between py-5"><Link className="flex items-center gap-2 text-sm font-medium" href="/"><Mark className="h-4 w-6 text-primary-text" />{site.name}</Link><Look /></header>
      <main id="content">
        <div className="py-12 md:ps-[11.5rem]">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Wren’s notebook</h1>
          <p className="read mt-4 max-w-[46ch] text-lg text-muted">I record sounds outdoors, mostly before breakfast. These are the bits that do not fit in <Link className="text-ink underline underline-offset-4" href="/authors/wren-castellano">an article</Link>.</p>
        </div>
        {notes().map((note) => (
          <article className="notebook-entry" id={`n${note.date}`} key={note.date}>
            <h2 className="pt-1 text-sm font-medium text-muted"><a className="hover:underline" href={`#n${note.date}`}><time dateTime={note.date}>{dateOf(note.date)}</time></a></h2>
            <div className="reading"><div dangerouslySetInnerHTML={{ __html: note.html }} />{note.sound && <Clip sound={note.sound} topic="tint" />}</div>
          </article>
        ))}
      </main>
      <footer className="flex flex-wrap justify-between gap-4 border-t border-line py-10 text-sm text-muted"><p>That is everything so far.</p><a className="hover:text-ink" href={`mailto:${site.email}`}>Write to Wren</a></footer>
    </div>
  )
}
