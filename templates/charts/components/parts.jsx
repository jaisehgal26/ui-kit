import { show, slug } from '@/lib/format'
import { Icon } from './icons'

export const names = (series) => series.map((s) => [s.name, s.color, s.dashed ? 'dashed' : s.faint || s.line ? 'line' : ''])
export const tableOf = (first, labels, series, unit) => ({ head: [first, ...series.map((s) => s.name)], rows: labels.map((label, i) => [label, ...series.map((s) => show(s.values[i], s.unit ?? unit))]) })

/* items: [name, color, kind] where kind is line, dashed or empty. Press one to bring it forward. */
export function Key({ items }) {
  return <div className="chart"><div className="chart-key">{items.map(([name, color, kind], i) => <button type="button" aria-pressed="false" data-series={i} key={name}><i className={kind} style={{ '--c': color }} />{name}</button>)}</div></div>
}

/*
  A chart with its heading, key and numbers.
  title says what the chart shows, best as a finding. table: { head, rows } is the same data as text.
*/
export function Plot({ title, text, items, table, action, level: H = 'h2', className = '', children }) {
  const id = `numbers-${slug(title)}`
  return (
    <section className={`min-w-0 ${className}`} data-plot data-chart-group>
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <H className="text-lg leading-snug font-semibold tracking-tight text-balance">{title}</H>
          {text && <p className="mt-1 max-w-[60ch] text-sm text-muted">{text}</p>}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {action}
          {table && (
            <>
              <button className="btn icon ghost sm" popoverTarget={id} aria-label={`Numbers: ${title}`}><Icon name="rows" /></button>
              <div className="dropdown end card w-max max-w-[min(34rem,92vw)] gap-0 p-0" id={id} popover="auto">
                <div className="relative max-h-72 overflow-auto">
                  <table className="table sm" id={`${id}-table`}>
                    <thead><tr>{table.head.map((name, i) => <th className={i ? 'text-end' : ''} key={name}>{name}</th>)}</tr></thead>
                    <tbody>{table.rows.map((row, r) => <tr key={r}>{row.map((cell, i) => <td className={i ? 'text-end tabular-nums' : 'whitespace-nowrap'} key={i}>{cell}</td>)}</tr>)}</tbody>
                  </table>
                </div>
                <div className="flex gap-1 border-t border-line p-2">
                  <button className="btn sm ghost" data-csv={`${id}-table`}><Icon name="download" />Download</button>
                  <button className="btn sm ghost" data-copy-chart><Icon name="copy" />Copy HTML</button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      {items && <Key items={items} />}
      <div data-chart-box>{children}</div>
    </section>
  )
}

export function PageHead({ title, text, children }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5 pt-8 pb-10 sm:pt-12">
      <div className="min-w-0 flex-[1_1_24rem]">
        <h1 className="max-w-[24ch] text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        {text && <p className="mt-3 max-w-[60ch] text-muted">{text}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </header>
  )
}

/* items: [name, value, note] */
export function Figures({ items, className = '' }) {
  return (
    <dl className={`flex flex-wrap gap-x-12 gap-y-5 ${className}`}>
      {items.map(([name, value, note]) => (
        <div key={name}>
          <dt className="text-sm opacity-90">{name}</dt>
          <dd className="mt-0.5 text-2xl font-semibold tracking-tight">{value}</dd>
          {note && <dd className="mt-0.5 text-sm opacity-90">{note}</dd>}
        </div>
      ))}
    </dl>
  )
}
