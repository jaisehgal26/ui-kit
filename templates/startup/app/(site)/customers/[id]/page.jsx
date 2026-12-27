import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Cast, Curtain, Quote, Wrap } from '@/components/parts'
import { Poster } from '@/components/poster'
import { customerOf, customers } from '@/data/customers'

export const generateStaticParams = () => customers.map(({ id }) => ({ id }))
export const generateMetadata = async ({ params }) => ({ title: customerOf((await params).id)?.name })

export default async function Story({ params }) {
  const c = customerOf((await params).id)
  if (!c) notFound()
  const at = customers.indexOf(c)
  const next = [1, 2].map((n) => customers[(at + n) % customers.length])
  return (
    <>
      <Wrap className="grid gap-x-20 gap-y-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <article className="min-w-0">
          <nav aria-label="Breadcrumb"><ol className="breadcrumbs"><li><Link href="/customers">Customers</Link></li><li aria-current="page">{c.name}</li></ol></nav>
          <h1 className="mt-8 mb-14 max-w-[16ch] text-5xl sm:text-7xl">{c.line}</h1>
          <Quote text={c.quote} name={c.by} role={c.role} />
          <div className="prose mt-14">{c.story.map(([title, texts]) => <section className="contents" key={title}><h2>{title}</h2>{texts.map((text) => <p key={text}>{text}</p>)}</section>)}</div>
        </article>
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <Poster kind={c.poster} className="max-lg:hidden" />
          <Cast className="mt-6" items={[['What', c.kind], ['Where', c.city], ['People', c.people], ['Places', c.places], ['Usually covered in', `${c.minutes} minutes`]]} />
        </aside>
      </Wrap>
      <section className="border-t border-line">
        <Wrap className="py-20">
          <h2 className="mb-8 text-3xl">Two more</h2>
          <ul className="grid gap-8 sm:grid-cols-2">
            {next.map((n) => <li className="group relative flex items-center gap-6" key={n.id}><Poster kind={n.poster} className="max-w-28" /><div><p className="font-display text-2xl leading-tight font-medium tracking-tight"><Link className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4" href={`/customers/${n.id}`}>{n.line}</Link></p><p className="mt-2 text-muted">{n.name}, {n.city}</p></div></li>)}
          </ul>
        </Wrap>
      </section>
      <Curtain title="Tonight could be covered." />
    </>
  )
}
