import { colors, sizes, styles } from '@jaisehgal26/ui-kit/docs'
import Article from '@/components/article'
import Example from '@/components/example'
import Rows from '@/components/rows'
import { meta } from '@/lib/react'
import { docs } from '@/lib/links'

const h2 = 'mt-20 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl'
const make = (words) => words.map(([w]) => `<button class="btn primary ${w}">${w}</button>`).join('\n')

export const metadata = meta('Class names', 'Start with a component, then add plain words in any order.')

export default function Page() {
  return (
    <Article path="/docs/classes/" title="Class names" description="Start with a component, then add plain words in any order." links={docs} label="Docs" toc={[['pattern', 'The pattern'], ['color-words', 'Color words'], ['style-words', 'Style words'], ['size-words', 'Size words'], ['variants', 'Tailwind variants'], ['utilities', 'Tailwind utilities']]}>
      <Example id="pattern" title="The pattern" level={2} text="A component, a color, a style and a size. Leave out any you do not need." html={`<button class="btn primary soft lg">Save changes</button>\n<span class="badge success dot">Paid</span>`} />
      <h2 className={h2} id="color-words">Color words</h2>
      <Rows head={['Class', 'What it does']} rows={colors} />
      <Example id="color-example" title="Color example" html={colors.map(([w]) => `<button class="btn ${w}">${w}</button>`).join('\n')} />
      <h2 className={h2} id="style-words">Style words</h2>
      <p className="mt-1 text-muted">For button, card, badge, alert and avatar.</p>
      <Rows head={['Class', 'What it does']} rows={styles} />
      <Example id="style-example" title="Style example" html={make(styles)} />
      <h2 className={h2} id="size-words">Size words</h2>
      <Rows head={['Class', 'What it does']} rows={sizes} />
      <Example id="size-example" title="Size example" html={make(sizes)} />
      <Example id="variants" title="Tailwind variants" level={2} text="Words work with every Tailwind variant. This button grows on wider screens and turns red on hover." html={`<button class="btn primary sm md:lg hover:danger">Delete draft</button>`} />
      <Example id="utilities" title="Tailwind utilities" level={2} text="A utility always overrides the component, so you never need !important." html={`<button class="btn primary rounded-lg px-10">Custom shape</button>`} />
    </Article>
  )
}
