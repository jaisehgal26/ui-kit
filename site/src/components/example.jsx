import { toJsx } from '@jaisehgal26/ui-kit/docs'
import Highlight from '@/components/highlight'

const layouts = {
  row: 'flex flex-wrap items-center gap-2.5',
  stack: 'mx-auto grid w-full grid-cols-1 max-w-xl gap-3',
  wide: 'grid w-full grid-cols-1',
  grid: 'grid grid-cols-1 gap-4 sm:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]',
}

export default function Example({ id, title, text, html, layout = 'row', level = 3 }) {
  const H = `h${level}`
  return (
    <section className={level === 2 ? "mt-20" : "mt-12"} id={id}>
      <H className={level === 2 ? "text-3xl font-semibold tracking-[-0.03em]" : "text-xl font-semibold tracking-tight"}><a href={`#${id}`} className="hover:underline hover:underline-offset-4">{title}</a></H>
      {text && <p className="mt-1 max-w-[68ch] text-muted">{text}</p>}
      <div className="card mt-4 gap-0 p-0" data-code-block="">
        <div className="rounded-t-card bg-page p-6 sm:p-8" data-preview=""><div className={layouts[layout]} dangerouslySetInnerHTML={{ __html: html }} /></div>
        <div className="flex items-center justify-between gap-3 border-y border-line p-2">
          <div className="tabs sm" role="radiogroup" aria-label={`Code format for ${title}`}>
            <label className="tab"><input type="radio" name={`code-${id}`} value="html" defaultChecked />HTML</label>
            <label className="tab"><input type="radio" name={`code-${id}`} value="jsx" />JSX</label>
          </div>
          <button className="btn sm ghost" data-copy="">Copy</button>
        </div>
        <Highlight className="code" data-pane="html" code={html} lang="html" />
        <Highlight className="code" data-pane="jsx" code={toJsx(html)} lang="jsx" />
      </div>
    </section>
  )
}
