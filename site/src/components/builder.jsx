import { colors, sizes, styles, toJsx } from '@jaisehgal26/ui-kit/docs'
import { css } from '@/lib/react'

const lists = { color: ['Color', colors], style: ['Style', styles], size: ['Size', sizes] }

export default function Builder({ component: c }) {
  const start = c.uses.includes('color') && !['input', 'select', 'tabs'].includes(c.id) ? 'primary' : ''
  const html = c.template.replace('{class}', [c.base, start].filter(Boolean).join(' '))
  return (
    <section id="try-it" aria-label="Try it">
      <h2 className="sr-only">Try it</h2>
      <div className="card gap-0 rounded-[1.5rem] p-0 shadow-[0_30px_60px_-30px_#000a]" data-builder="" data-base={c.base} data-html={c.template} data-jsx={toJsx(c.template)} data-code-block="">
        <div className="grid min-h-72 grid-cols-1 place-items-center rounded-t-[1.5rem] bg-page p-5 sm:p-8" data-preview=""><div className={c.layout === 'wide' ? 'w-full' : c.layout === 'stack' ? 'w-full max-w-md' : 'flex max-w-full flex-wrap items-center gap-2.5'} data-stage="" dangerouslySetInnerHTML={{ __html: html }} /></div>
        {(c.uses.length > 0 || c.mods.length > 0) && (
          <div className="grid gap-4 border-t border-line p-4 sm:p-5">
            {c.uses.map((kind) => (
              <fieldset key={kind} className="grid gap-2 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:items-start">
                <legend className="sr-only">{lists[kind][0]}</legend>
                <span className="text-sm text-muted sm:pt-1.5" aria-hidden="true">{lists[kind][0]}</span>
                <div className="chips sm">
                  <label><input type="radio" name={`builder-${kind}`} value="" data-word="" defaultChecked={kind !== 'color' || !start} />none</label>
                  {lists[kind][1].filter(([w]) => w !== 'md').map(([w]) => <label key={w}><input type="radio" name={`builder-${kind}`} value={w} data-word="" defaultChecked={kind === 'color' && w === start} />{kind === 'color' && <span className="size-2.5 rounded-full shadow-[0_0_0_1px_#ffffff80]" style={css(`background:var(--ui-${w})`)}></span>}{w}</label>)}
                </div>
              </fieldset>
            ))}
            {c.mods.length > 0 && (
              <fieldset className="grid gap-2 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:items-start">
                <legend className="sr-only">Extras</legend>
                <span className="text-sm text-muted sm:pt-1.5" aria-hidden="true">Extras</span>
                <div className="chips sm">{c.mods.map((m) => <label key={m}><input type="checkbox" value={m} data-word="" />{m}</label>)}</div>
              </fieldset>
            )}
          </div>
        )}
        <div className="flex items-center justify-between gap-3 border-y border-line p-2">
          <div className="tabs sm" role="radiogroup" aria-label="Code format">
            <label className="tab"><input type="radio" name="code-builder" value="html" defaultChecked />HTML</label>
            <label className="tab"><input type="radio" name="code-builder" value="jsx" />JSX</label>
          </div>
          <button className="btn sm ghost" data-copy="">Copy</button>
        </div>
        <div className="code" data-pane="html"><pre tabIndex="0"><code>{html}</code></pre></div>
        <div className="code" data-pane="jsx"><pre tabIndex="0"><code>{toJsx(html)}</code></pre></div>
      </div>
    </section>
  )
}
