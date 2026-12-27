import Link from 'next/link'
import { LineChart } from '@/components/charts'
import { Icon } from '@/components/icons'
import { Links } from '@/components/nav'
import { PageHead, Plot } from '@/components/parts'
import { families } from '@/data/store'

export const metadata = { title: 'When there is no data' }

const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const box = 'grid h-72 content-center justify-items-center gap-3 rounded-card bg-page p-6 text-center'

export default function States() {
  return (
    <>
      <PageHead title="When there is no data" text="A chart spends part of its life empty, loading or broken. Keep the size the same each time, so the page does not jump." />
      <div className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-[11rem_minmax(0,1fr)]">
        <nav className="familynav" aria-label="Kinds of charts"><Links links={[...families.map(([key, text]) => [`/charts/${key}`, text]), ['/charts/states', 'When there is no data']]} /></nav>
        <div className="grid min-w-0 grid-cols-1 gap-x-12 gap-y-16 xl:grid-cols-2">
          <Plot title="Loading" text="Show the shape that is coming. Leave it out if the numbers arrive in under a second.">
            <div className="flex h-72 items-end gap-3" role="status" aria-label="Loading the chart">{[44, 62, 51, 78, 66, 88, 72].map((h, i) => <span className="skeleton flex-1" style={{ height: `${h}%` }} key={i} />)}</div>
          </Plot>
          <Plot title="Nothing yet" text="Say what will appear here and how to start.">
            <div className={box}><p className="font-medium">No readers yet</p><p className="max-w-xs text-sm text-muted">Your first readers show up here a few minutes after the app goes live.</p><Link className="btn primary" href="/make">Try it with your own numbers</Link></div>
          </Plot>
          <Plot title="Something went wrong" text="Say what happened and offer a way out. Never draw a zero instead.">
            <div className={box} role="alert"><Icon name="alert" className="size-6 text-danger-text" /><p className="font-medium">The numbers did not load</p><p className="max-w-xs text-sm text-muted">The server took too long to answer. Your data is safe.</p><button className="btn" data-again>Try again</button></div>
          </Plot>
          <Plot title="Days without numbers" text="Leave a gap. Joining the ends would invent a value.">
            <LineChart label="Readers by day. There are no numbers for Thursday." labels={labels} series={[{ name: 'Readers', color: 'var(--chart-1)', values: [21400, 20800, 22100, null, 19900, 25300, 27100] }]} scaleUnit="short" height="17rem" notes={[{ at: 3, text: 'No numbers' }]} />
          </Plot>
        </div>
      </div>
    </>
  )
}
