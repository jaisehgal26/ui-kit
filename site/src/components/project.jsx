import { cx } from '@/lib/react'

const size = (bytes) => `${Math.round(bytes / 1024)} KB`
const Arrow = () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M2.5 10.5v3h11v-3" /></svg>

/* The page of a full template: preview, downloads and everything inside. */
export default function Project({ project }) {
  const first = project.groups[0].pages[0].url
  return (
    <>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <h2 className="sr-only">Preview</h2>
        <select className="select w-52" aria-label="Page to preview" data-frame-page="">
          {project.groups.map((group) => <optgroup key={group.name} label={group.name}>{group.pages.map((page) => <option key={page.url} value={page.url}>{page.name}</option>)}</optgroup>)}
        </select>
        <div className="tabs" role="radiogroup" aria-label="Preview width">
          <label className="tab"><input type="radio" name="width" value="100%" data-width="" defaultChecked />Full</label>
          <label className="tab"><input type="radio" name="width" value="768px" data-width="" />Tablet</label>
          <label className="tab"><input type="radio" name="width" value="390px" data-width="" />Phone</label>
        </div>
        <a className="btn ms-auto" href={first} target="_blank" data-frame-link="">Open full page</a>
      </div>
      <div className="mockup browser mt-4" data-url="your-app.example.com"><div className="flex overflow-x-auto bg-hover"><iframe className="mx-auto h-[760px] w-full shrink-0 bg-page transition-[width] duration-300" src={first} title={`${project.name} preview`} data-frame=""></iframe></div></div>

      <h2 className="mt-20 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Download it</h2>
      <p className="mt-3 max-w-[56ch] text-muted">Every download is the whole project, with the kit inside.</p>
      <div id="downloads" className={cx('mt-5 grid gap-4 sm:grid-cols-2', project.downloads.astro && 'xl:grid-cols-3')}>
        <div className="card">
          <h2 className="card-title">Next.js project</h2>
          <p className="text-sm text-muted">Pages, layouts, components and data files. Run npm install, then npm run dev.</p>
          <div className="card-actions items-center"><a className="btn primary" href={project.downloads.next.file} download><Arrow />Download</a><span className="text-sm text-muted">{size(project.downloads.next.size)}, {project.downloads.next.files} files</span></div>
        </div>
        {project.downloads.astro && (
          <div className="card">
            <h2 className="card-title">Astro project</h2>
            <p className="text-sm text-muted">The same pages and Markdown, built to plain HTML. Run npm install, then npm run dev.</p>
            <div className="card-actions items-center"><a className="btn primary" href={project.downloads.astro.file} download><Arrow />Download</a><span className="text-sm text-muted">{size(project.downloads.astro.size)}, {project.downloads.astro.files} files</span></div>
          </div>
        )}
        <div className="card">
          <h2 className="card-title">HTML and CSS project</h2>
          <p className="text-sm text-muted">Ready-made pages. Open index.html, nothing to install. The Tailwind source is included.</p>
          <div className="card-actions items-center"><a className="btn primary" href={project.downloads.html.file} download><Arrow />Download</a><span className="text-sm text-muted">{size(project.downloads.html.size)}, {project.downloads.html.files} files</span></div>
        </div>
      </div>

      <h2 className="mt-20 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">What is inside</h2>
      <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
        {project.features.map((text) => <li key={text} className="flex gap-3"><svg className="mt-1 size-4 shrink-0 text-primary-text" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 8.5 3.5 3.5L13 4.5" /></svg>{text}</li>)}
      </ul>

      <h2 className="mt-20 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">All {project.count} pages</h2>
      <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
        {project.groups.map((group) => (
          <section key={group.name}>
            <h3 className="text-sm font-medium text-muted">{group.name}</h3>
            <ul className="mt-2.5 grid gap-1.5">{group.pages.map((page) => <li key={page.url}><a className="link quiet" href={page.url} target="_blank">{page.name}</a></li>)}</ul>
          </section>
        ))}
      </div>

      <div className="alert mt-14"><div><strong>Before you go live.</strong> The data is made up, nothing is saved and the sign-in page is only a design. The README in each download shows where to connect your own.</div></div>
    </>
  )
}
