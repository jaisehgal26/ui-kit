import { Wrap } from './parts'

/* parts: [id, heading, paragraphs] */
export function Legal({ title, date, short, parts }) {
  return (
    <Wrap className="grid gap-x-20 gap-y-10 py-16 sm:py-24 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <nav className="lg:sticky lg:top-8 lg:self-start" aria-label="On this page"><ul className="menu -mx-2 w-full bg-transparent p-0 shadow-none">{parts.map(([id, name]) => <li key={id}><a href={`#${id}`}>{name}</a></li>)}</ul></nav>
      <article>
        <h1 className="text-5xl sm:text-7xl">{title}</h1>
        <p className="mt-5 text-muted">In force since {date}</p>
        <div className="alert info my-8 max-w-[42rem]"><div><strong>Sample text.</strong> It shows the layout and is not legal advice. Have a lawyer write yours.</div></div>
        <p className="mb-4 max-w-[36rem] font-display text-2xl leading-snug font-medium">{short}</p>
        <div className="prose">{parts.map(([id, name, texts]) => <section className="contents" key={id}><h2 className="scroll-mt-8" id={id}>{name}</h2>{texts.map((text) => <p key={text}>{text}</p>)}</section>)}</div>
      </article>
    </Wrap>
  )
}
