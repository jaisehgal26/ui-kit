import { BarChart, CalendarChart, DotChart, HeatChart, Radar, ScatterChart } from '@/components/charts'
import { Figures, names, PageHead, Plot, tableOf } from '@/components/parts'
import { bookKinds, books, kinds, minutes, months, spans, split, stay, tastes, year } from '@/data/reading'
import { day, number, sum } from '@/lib/format'

export const metadata = { title: 'Reading' }

const best = year.reduce((a, b) => (b.value > a.value ? b : a))
const recent = sum(year.slice(-28).map((d) => d.value)) / 28

export default function Reading() {
  return (
    <>
      <PageHead title="A year of evenings with a book" text="One square is one day. The stronger the color, the more people opened a book." />
      <Plot title={`${number(recent)} people read on a normal day`} text={`The best day was ${day(best.date)}, with ${number(best.value)}.`} table={{ head: ['Day', 'Readers'], rows: year.slice(-60).reverse().map((d) => [day(d.date), number(d.value)]) }}>
        <CalendarChart label={`Readers per day for a year. Sundays and the end of December are the strongest. The best day was ${day(best.date)}.`} days={year} word="readers" />
      </Plot>
      <Figures className="mt-8" items={[['Finished books, last 4 weeks', '31,480'], ['Pages a day', '27', 'for people who read that day'], ['Longest streak', '412 days', 'and still going']]} />

      <div className="mt-16 grid grid-cols-1 gap-x-14 gap-y-16 lg:grid-cols-2">
        <Plot title="Readers who joined in December leave sooner" text="Of everyone who joined in a month, how many still read later" table={{ head: ['Joined in', ...months], rows: stay.map((r) => [r.name, ...r.cells.map((v) => (v === null ? '' : `${v}%`))]) }}>
          <div className="-m-1 overflow-x-auto p-1"><div className="min-w-[30rem]"><HeatChart label="Share of new readers who still read in the months after they joined" rows={stay} columns={months} unit="percent" word="still read" numbers first="3rem" /></div></div>
        </Plot>
        <Plot title="Fifteen to twenty minutes is the usual evening" text="Readers by minutes read on a normal day" table={{ head: ['Minutes', 'Readers'], rows: spans.map((s, i) => [s, number(minutes[i])]) }}>
          <BarChart label="Readers by minutes a day. Most read between 10 and 25 minutes." labels={spans} series={[{ name: 'Readers', color: 'var(--chart-1)', values: minutes }]} tight pick={3} scaleUnit="short" every={2} height="18rem" />
        </Plot>
        <Plot className="lg:col-span-2" title="Short books get finished" text="Each dot is a book. Larger dots have more readers." items={bookKinds.map((name, i) => [name, `var(--chart-${i + 1})`])} table={{ head: ['Book', 'Pages', 'Finished', 'Readers'], rows: books.map((b) => [b.name, b.length, `${b.finished}%`, number(b.readers)]) }}>
          <ScatterChart
            label="Books by length and by how many readers finish them. The longer the book, the fewer finish." height="25rem" trend
            points={books.map((b) => ({ name: b.name, x: b.length, y: b.finished, size: b.readers, color: `var(--chart-${b.kind})`, group: b.kind - 1, tag: b.tag }))}
            x={{ name: 'Pages', unit: 'number', to: 700 }} y={{ name: 'Finished', unit: 'percent', to: 100 }}
          />
        </Plot>
        <Plot title="Phones are for comics and mystery, tablets for novels" text="How often each kind is opened, out of 100" items={names(tastes)} table={tableOf('Kind', kinds, tastes, 'score')}>
          <Radar label="What people read on phones and tablets" axes={kinds} series={tastes} />
        </Plot>
        <Plot title="Shorter chapters helped the hardest books most" text="Share who finish, before and after long chapters were split. The open dot is before." table={{ head: ['Kind', 'Before', 'After'], rows: split.map((r) => [r.name, `${r.a}%`, `${r.b}%`]) }}>
          <DotChart names={['Before', 'After']} rows={split} to={100} />
        </Plot>
      </div>
    </>
  )
}
