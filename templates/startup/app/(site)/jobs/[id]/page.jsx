import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Cast, Sent, Wrap } from '@/components/parts'
import { jobOf, jobs } from '@/data/company'

export const generateStaticParams = () => jobs.map(({ id }) => ({ id }))
export const generateMetadata = async ({ params }) => ({ title: jobOf((await params).id)?.title })

export default async function Job({ params }) {
  const j = jobOf((await params).id)
  if (!j) notFound()
  return (
    <Wrap className="grid gap-x-20 gap-y-14 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_25rem]">
      <article>
        <nav aria-label="Breadcrumb"><ol className="breadcrumbs"><li><Link href="/jobs">Jobs</Link></li><li aria-current="page">{j.title}</li></ol></nav>
        <h1 className="mt-8 text-5xl sm:text-7xl">{j.title}</h1>
        <p className="mt-6 max-w-[46ch] text-xl text-muted">{j.about}</p>
        <Cast className="mt-8 max-w-[42rem]" items={[['Where', j.where], ['Hours', j.hours], ['Pay', j.pay], ['Team', j.team]]} />
        <div className="prose mt-6"><h2>What you will do</h2><ul>{j.work.map((text) => <li key={text}>{text}</li>)}</ul><h2>What helps</h2><ul>{j.you.map((text) => <li key={text}>{text}</li>)}</ul><p>You do not need all three. Write to us anyway, and tell us which one you would like to learn.</p></div>
      </article>
      <aside className="card h-fit p-6 sm:p-8 lg:sticky lg:top-8">
        <form className="grid gap-5" data-form>
          <h2 className="text-3xl">Apply</h2>
          <label className="field">Name<input className="input" name="name" autoComplete="name" required /></label>
          <label className="field">Email<input className="input" type="email" name="email" autoComplete="email" required /></label>
          <label className="field">A link to your work<input className="input" type="url" name="link" placeholder="https://" /><small>Optional</small></label>
          <label className="field">A shift you will not forget<textarea className="textarea min-h-32" name="shift" required /><small>We read this first. A few lines are enough.</small></label>
          <button className="btn primary lg">Send application</button>
        </form>
        <Sent title="Thank you" text={<>We answer within a week, to <span className="font-medium text-ink" data-say="email" />.</>}><Link className="link" href="/jobs">Back to all jobs</Link></Sent>
      </aside>
    </Wrap>
  )
}
