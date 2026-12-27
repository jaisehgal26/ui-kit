import Link from 'next/link'
import { BarChart, Funnel, LineChart, RowChart } from '@/components/charts'
import { Icon } from '@/components/icons'
import { Key, names } from '@/components/parts'
import { spending } from '@/data/finance'
import { months, revenue, streams, subscribers } from '@/data/sales'
import { funnel } from '@/data/traffic'
import { cash, change, dollars, number, sum } from '@/lib/format'

export const metadata = { title: 'February report' }

const now = revenue.length - 1
const spent = sum(spending.map((s) => s.value))

function Part({ title, text, chart, items, caption }) {
  return (
    <section className="grid break-inside-avoid grid-cols-1 gap-x-12 gap-y-5 border-t border-line py-10 md:grid-cols-[15rem_minmax(0,1fr)]" data-plot>
      <div><h2 className="text-xl font-semibold tracking-tight">{title}</h2><p className="mt-2.5 text-muted">{text}</p></div>
      <figure className="min-w-0">{items && <div className="mb-3"><Key items={items} /></div>}<div data-chart-box>{chart}</div><figcaption className="mt-3 text-sm text-muted">{caption}</figcaption></figure>
    </section>
  )
}

export default function Report() {
  return (
    <article className="mx-auto max-w-4xl">
      <header className="pt-10 pb-12 sm:pt-16">
        <div className="mb-10 flex items-center justify-between gap-4" data-noprint>
          <Link className="link quiet inline-flex items-center gap-1.5 text-sm" href="/"><Icon name="left" className="size-3.5" />Sales</Link>
          <button className="btn" data-print><Icon name="print" />Print or save as PDF</button>
        </div>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-[1.05]">February 2027</h1>
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted">Nightstand took in {dollars(revenue[now])}, {change(revenue[now], revenue[now - 1])} than in January, and spent {dollars(spent)}. That leaves {dollars(revenue[now] - spent)}. We ended the month with {number(subscribers[now])} subscribers.</p>
      </header>
      <Part
        title="Revenue" text="Both plans grew. Gift cards nearly doubled for Valentine's Day." items={names(streams)} caption="Revenue by month and source, January 2026 to February 2027"
        chart={<BarChart label="Revenue by month and source" labels={months} series={streams} unit="dollars" scaleUnit="cash" pick={now} height="18rem" />}
      />
      <Part
        title="Subscribers" text={`${number(subscribers[now] - subscribers[now - 1])} more than at the end of January. Growth was faster before Christmas.`} caption="Subscribers at the end of each month. The scale starts at 35,000."
        chart={<LineChart label="Subscribers at the end of each month" labels={months} series={[{ name: 'Subscribers', color: 'var(--chart-1)', values: subscribers, shape: 'smooth' }]} scaleUnit="short" from={35000} height="16rem" />}
      />
      <Part title="From visit to subscription" text="Nearly half of all visitors open a book, but only 17 in 100 of those start a trial." caption="Visitors at each step, last four weeks" chart={<Funnel label="Visitors at each step" steps={funnel} unit="short" />} />
      <Part title="Spending" text="Marketing went over because of the Valentine's Day campaign. Everything else stayed within budget." caption="Spent in February. The dark line is the budget." chart={<RowChart unit="dollars" rows={spending} />} />
      <section className="border-t border-line py-10">
        <h2 className="text-xl font-semibold tracking-tight">Next month</h2>
        <ul className="mt-4 grid max-w-[60ch] list-disc gap-2 ps-5 text-muted marker:text-primary-text">
          <li>Try a trial that starts from the first chapter of a book, without signing up first.</li>
          <li>Offer a second month at half price to people who got a gift.</li>
          <li>Bring marketing back to {cash(spending[2].target)}.</li>
        </ul>
        <p className="mt-8 text-sm text-muted">Written by Noor Haddad, March 3, 2027</p>
      </section>
    </article>
  )
}
