import { components, templates, toJsx } from '@jaisehgal26/ui-kit/docs'
import Article from '@/components/article'
import Highlight from '@/components/highlight'
import Link from '@/components/link'
import Project from '@/components/project'
import projects from '@/generated/templates.json'
import { meta } from '@/lib/react'
import { templateLinks } from '@/lib/links'

export const dynamicParams = false
export const generateStaticParams = () => [...templates, ...projects].map(({ id }) => ({ id }))
const find = async (params) => {
  const { id } = await params
  return { t: templates.find((t) => t.id === id), project: projects.find((project) => project.id === id) }
}
export async function generateMetadata({ params }) {
  const { t, project } = await find(params)
  const { name, summary } = t ?? project
  return meta(name, summary)
}

export default async function Page({ params }) {
  const { t, project } = await find(params)
  if (project) return (
    <Article path={`/templates/${project.id}/`} title={project.name} description={project.summary} links={templateLinks} label="Templates" aside={<><a className="btn lg bg-primary-content text-primary shadow-none" href="#downloads">Get the code</a></>}><Project project={project} /></Article>
  )
  return (
    <Article path={`/templates/${t.id}/`} title={t.name} description={t.summary} links={templateLinks} label="Templates">
      <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
        <div className="tabs" role="radiogroup" aria-label="Preview width">
          <label className="tab"><input type="radio" name="width" value="100%" data-width="" defaultChecked />Full</label>
          <label className="tab"><input type="radio" name="width" value="768px" data-width="" />Tablet</label>
          <label className="tab"><input type="radio" name="width" value="390px" data-width="" />Phone</label>
        </div>
        <a className="btn" href={`/preview/${t.id}/`} target="_blank">Open full page</a>
      </div>
      <div className="mockup browser mt-4" data-url="your-app.example.com"><div className="flex overflow-x-auto bg-hover"><iframe className="mx-auto h-[720px] w-full shrink-0 bg-page transition-[width] duration-300" src={`/preview/${t.id}/`} title={`${t.name} preview`} data-frame=""></iframe></div></div>

      <h2 className="mt-20 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Code</h2>
      <div className="card mt-4 gap-0 p-0" data-code-block="">
        <div className="flex items-center justify-between gap-3 border-b border-line p-2">
          <div className="tabs sm" role="radiogroup" aria-label="Code format">
            <label className="tab"><input type="radio" name="code-template" value="html" defaultChecked />HTML</label>
            <label className="tab"><input type="radio" name="code-template" value="jsx" />JSX</label>
          </div>
          <button className="btn sm ghost" data-copy="">Copy</button>
        </div>
        <Highlight className="code" data-pane="html" code={t.html} lang="html" />
        <Highlight className="code" data-pane="jsx" code={toJsx(t.html)} lang="jsx" />
      </div>

      <h2 className="mt-20 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Components used</h2>
      <div className="mt-4 flex flex-wrap gap-2">{t.uses.map((id) => <Link key={id} className="btn sm" href={`/components/${id}/`}>{components.find((c) => c.id === id).name}</Link>)}</div>
    </Article>
  )
}
