'use client'
import { useState } from 'react'
import Link from './link'

/* The project viewer on the home page. projects: id, name, summary and url of the first page */
export default function Projects({ projects }) {
  const [open, setOpen] = useState(projects[0])
  return (
    <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-8" data-projects="">
      <div className="home-projects" role="radiogroup" aria-label="Project">
        {projects.map((p) => <label key={p.id}><input type="radio" name="home-project" value={p.id} checked={p === open} onChange={() => setOpen(p)} />{p.name}</label>)}
      </div>
      <div className="min-w-0">
        <div className="mockup browser rounded-[1.75rem]" data-url="your-app.example.com">
          {/* The key makes a new frame each time, so the Back button leaves the page and not the preview */}
          <div className="@container relative aspect-[16/10] overflow-hidden bg-page"><iframe key={open.id} className="pointer-events-none absolute top-0 left-0 h-[900px] w-[1440px] origin-top-left scale-[calc(100cqw/1440px)]" src={open.url} title={`${open.name} preview`} tabIndex="-1" loading="lazy" /></div>
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[60ch] text-muted" data-summary="">{open.summary}</p>
          <Link className="btn primary lg" href={`/templates/${open.id}/`} data-open="">Open {open.name}</Link>
        </div>
      </div>
    </div>
  )
}
