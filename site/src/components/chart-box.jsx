import { chartHtml, chartJsx } from '@jaisehgal26/ui-kit/docs'
import '@jaisehgal26/ui-kit/maps.js'
import { chart } from '@jaisehgal26/ui-kit/charts.js'
import Highlight from '@/components/highlight'
import { cx } from '@/lib/react'

/* A chart with its switches and its code. try comes from docs/charts.js. */
export default function ChartBox({ id, title, text, type, options, choices = [], level = 3, live }) {
  const H = `h${level}`
  const html = chartHtml(type, options)
  const jsx = chartJsx(type, options)
  return (
    <section className={live ? undefined : 'mt-12'} id={id} aria-label={live ? 'Try it' : undefined}>
      {live && <h2 className="sr-only">Try it</h2>}
      {title && <H className="text-xl font-semibold tracking-tight"><a href={`#${id}`} className="hover:underline hover:underline-offset-4">{title}</a></H>}
      {text && <p className="mt-1 max-w-[68ch] text-muted">{text}</p>}
      <div className={cx('card gap-0 p-0', { 'mt-4': title, 'rounded-[1.5rem] shadow-[0_30px_60px_-30px_#000a]': live })} data-code-block="" data-chart-box={live ? '' : undefined}>
        {live && <script type="application/json" data-chart-setup="" dangerouslySetInnerHTML={{ __html: JSON.stringify({ type, options, choices }).replaceAll('</', '<\\/') }} />}
        <div className={cx(live ? "rounded-t-[1.5rem]" : "rounded-t-card", "bg-surface p-5 sm:p-8")} data-preview="" dangerouslySetInnerHTML={{ __html: chart(type, options) }} />
        {choices.length > 0 && (
          <div className="flex flex-wrap items-end gap-4 border-t border-line p-4">
            {choices.map(([name, list], i) => Array.isArray(list)
              ? <label key={name} className="field">{name}<select className="select sm" data-choice={i}>{list.map(([word], k) => <option key={word} value={k}>{word}</option>)}</select></label>
              : <label key={name} className="flex min-h-8 items-center gap-2.5 text-sm"><input type="checkbox" className="checkbox" data-choice={i} />{name}</label>)}
          </div>
        )}
        <div className="flex items-center justify-between gap-3 border-y border-line p-2">
          <div className="tabs sm" role="radiogroup" aria-label={`Code format${title ? ` for ${title}` : ''}`}>
            <label className="tab"><input type="radio" name={`code-${id}`} value="html" defaultChecked />HTML</label>
            <label className="tab"><input type="radio" name={`code-${id}`} value="jsx" />JSX</label>
          </div>
          <button className="btn sm ghost" data-copy="">Copy</button>
        </div>
        <div className="code" data-pane="html">{live ? <pre tabIndex="0"><code>{html}</code></pre> : <Highlight code={html} lang="html" />}</div>
        <div className="code" data-pane="jsx">{live ? <pre tabIndex="0"><code>{jsx}</code></pre> : <Highlight code={jsx} lang="jsx" />}</div>
      </div>
    </section>
  )
}
