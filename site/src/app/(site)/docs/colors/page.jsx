import { colors } from '@jaisehgal26/ui-kit/docs'
import Article from '@/components/article'
import Example from '@/components/example'
import Rows from '@/components/rows'
import { css, meta } from '@/lib/react'
import { docs } from '@/lib/links'

const h2 = 'mt-20 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl'
const surfaces = [['page', 'The page background'], ['surface', 'Cards'], ['raised', 'Menus and modals'], ['ink', 'Main text'], ['muted', 'Quieter text'], ['line', 'Dividers'], ['edge', 'Control borders'], ['hover', 'Hover tint']]

export const metadata = meta('Colors', 'Every theme color is also a Tailwind color, such as bg-surface or text-muted.')

export default function Page() {
  return (
    <Article path="/docs/colors/" title="Colors" description="Every theme color is also a Tailwind color, such as bg-surface or text-muted." links={docs} label="Docs" toc={[['brand', 'Brand and status'], ['surfaces', 'Surfaces and text'], ['use', 'Use them'], ['shapes', 'Corner sizes']]}>
      <h2 className={h2} id="brand">Brand and status</h2>
      <p className="mt-1 max-w-[68ch] text-muted">Each has three parts: the fill, the text on that fill, and a readable version for text on the page.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {colors.map(([c]) => (
          <div key={c} className="card gap-3">
            <div className="rounded-box px-4 py-6 font-medium" style={css(`background:var(--ui-${c});color:var(--ui-${c}-content)`)}>{c}</div>
            <p className="text-sm" style={css(`color:var(--ui-${c}-text)`)}>{c === 'neutral' ? 'bg-neutral, text-neutral-content' : `bg-${c}, text-${c}-content, text-${c}-text`}</p>
          </div>
        ))}
      </div>
      <h2 className={h2} id="surfaces">Surfaces and text</h2>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {surfaces.map(([c]) => <div key={c}><div className="h-16 rounded-box shadow-[inset_0_0_0_1px_var(--ui-line)]" style={css(`background:var(--ui-${c})`)}></div><p className="mt-2 text-sm">{c}</p></div>)}
      </div>
      <Rows head={['Color', 'Use it for']} rows={surfaces} />
      <Example id="use" title="Use them" level={2} layout="stack" html={`<div class="rounded-card border border-line bg-surface p-5">\n  <p class="text-ink">Main text</p>\n  <p class="text-muted">Quieter text</p>\n  <a class="text-primary-text underline underline-offset-4" href="#">A link in the brand color</a>\n</div>`} />
      <Example id="shapes" title="Corner sizes" level={2} text="Three radius sizes that match the components." html={`<div class="rounded-field bg-primary p-6 text-primary-content">rounded-field</div>\n<div class="rounded-box bg-primary p-6 text-primary-content">rounded-box</div>\n<div class="rounded-card bg-primary p-6 text-primary-content">rounded-card</div>`} />
    </Article>
  )
}
