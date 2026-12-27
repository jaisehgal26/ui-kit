import { CalendarChart, HeatChart } from '@/components/charts'
import { months, stay, year } from '@/data/reading'
import { hours, week } from '@/data/traffic'
import { number } from '@/lib/format'

const ages = ['Under 25', '25 to 34', '35 to 49', '50 and up']
const liked = [['Novels', [38, 52, 66, 71]], ['Mystery', [41, 58, 63, 54]], ['True stories', [22, 35, 49, 60]], ['Comics', [74, 51, 28, 12]]].map(([name, cells]) => ({ name, cells }))
const plain = (head, rows, unit = (v) => v) => ({ head, rows: rows.map((r) => [r.name, ...r.cells.map((v) => (v === null ? '' : unit(v)))]) })

export const heat = [
  { id: 'year', name: 'A year of days', wide: true, use: 'Shows habits, weekends and holidays at once. One square is one day.', chart: () => <CalendarChart label="Readers per day for a year" days={year} word="readers" /> },
  { id: 'week-and-hour', name: 'Week and hour', use: 'When are people here? Good for planning support, sales and updates.', table: plain(['Hour', ...week.map((d) => d.name)], hours.map((h, i) => ({ name: h, cells: week.map((d) => d.cells[i]) })), number), chart: () => <HeatChart label="Visitors by weekday and hour" rows={week} columns={hours} word="visitors" every={4} /> },
  { id: 'cohort', name: 'Who stays', use: 'Each row is a group that started together. Read across to see how many are still here.', table: plain(['Joined in', ...months], stay, (v) => `${v}%`), chart: () => <div className="-m-1 overflow-x-auto p-1"><div className="min-w-[28rem] in-[.thumb]:min-w-0"><HeatChart label="Share of new readers who still read, by month they joined" rows={stay} columns={months} unit="percent" word="still read" numbers /></div></div> },
  { id: 'grid', name: 'Two groups against each other', use: 'A table where color points to the high numbers. The numbers stay readable.', table: plain(['Kind', ...ages], liked, (v) => `${v}%`), chart: () => <HeatChart label="Share of readers who like each kind of book, by age" rows={liked} columns={ages} unit="percent" word="like them" numbers first="5.5rem" /> },
]
