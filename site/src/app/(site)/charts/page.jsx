import { charts } from '@jaisehgal26/ui-kit/docs'
import '@jaisehgal26/ui-kit/maps.js'
import { chart } from '@jaisehgal26/ui-kit/charts.js'
import Article from '@/components/article'
import Code from '@/components/code'
import Finder from '@/components/finder'
import Link from '@/components/link'
import { meta } from '@/lib/react'
import { chartLinks } from '@/lib/links'

const groups = [...new Set(charts.map((c) => c.group))]
const small = (c) => chart(c.id, { ...c.base, legend: false, zoom: undefined, height: ['ranks', 'schedule'].includes(c.id) ? undefined : '15rem', ...(c.id === 'map' ? { region: 'europe' } : {}) }).replace(/ (tabindex|data-options)="[^"]*"/g, '')

export const metadata = meta(`${charts.length} kinds of charts`, 'Drawn in the colors of your theme, with no chart library.')

export default function Page() {
  return (
    <Article path="/charts/" title={`${charts.length} kinds of charts`} description="Drawn in the colors of your theme, with no chart library." links={chartLinks} label="Charts" aside={<Finder label="Find a chart" />}>
      <div className="mt-8 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Code lang="html" label="HTML" code={`<div class="chart" data-chart="line">\n  <script type="application/json">\n    { "labels": ["Mon", "Tue", "Wed"],\n      "series": [\n        { "name": "Visits", "values": [3, 5, 4] }\n      ] }\n  </script>\n</div>`} />
        <Code lang="jsx" label="JSX" code={`import { Chart } from '@jaisehgal26/ui-kit/react'\n\n<Chart\n  type="line"\n  labels={['Mon', 'Tue', 'Wed']}\n  series={[{ name: 'Visits', values: [3, 5, 4] }]}\n/>`} />
      </div>
      {groups.map((group) => (
        <section key={group} className="mt-16" data-find-group="">
          <h2 className="text-3xl font-semibold tracking-[-0.03em]">{group}</h2>
          <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
            {charts.filter((c) => c.group === group).map((c) => (
              <article key={c.id} className="showcase plain" data-find={`${c.name} ${c.id} ${c.summary}`.toLowerCase()}>
                <div className="h-48 sm:h-56" inert aria-hidden="true"><div className="thumb" dangerouslySetInnerHTML={{ __html: small(c) }} /></div>
                <h3><Link href={`/charts/${c.id}/`}>{c.name}</Link></h3>
                <p>{c.summary}</p>
              </article>
            ))}
          </div>
        </section>
      ))}
    </Article>
  )
}
