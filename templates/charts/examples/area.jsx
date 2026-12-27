import { LineChart } from '@/components/charts'
import { names, tableOf } from '@/components/parts'
import { cash, cashMonths } from '@/data/finance'
import { months, streams, subscribers } from '@/data/sales'

const people = [{ name: 'Subscribers', color: 'var(--chart-1)', values: subscribers, area: true, shape: 'smooth' }]
const lines = [{ name: 'In the bank', color: 'var(--chart-1)', values: cash.past }, { name: 'Expected', color: 'var(--chart-1)', values: cash.next, dashed: true }]

export const area = [
  { id: 'filled', name: 'Filled line', use: 'A line where the amount matters too. Starts at zero, so the height is honest.', table: tableOf('Month', months, people), chart: (p) => <LineChart label="Subscribers by month" labels={months} series={people} scaleUnit="short" {...p} /> },
  { id: 'stacked', name: 'Stacked', use: 'How a total grows and what it is made of. Put the steadiest part at the bottom.', items: names(streams), table: tableOf('Month', months, streams, 'dollars'), chart: (p) => <LineChart label="Revenue by month, by source" labels={months} series={streams} stack="sum" unit="dollars" scaleUnit="cash" {...p} /> },
  { id: 'share', name: 'Share of the total', use: 'When the mix matters and the size does not. Every month adds up to 100%.', items: names(streams), chart: (p) => <LineChart label="Share of revenue by source" labels={months} series={streams} stack="share" {...p} /> },
  { id: 'forecast', name: 'Forecast with a range', use: 'What happened, what you expect, and how sure you are. The further ahead, the wider the band.', items: names(lines), chart: (p) => <LineChart label="Money in the bank, with the range expected until August" labels={cashMonths} series={lines} from={2600000} unit="dollars" scaleUnit="cash" band={{ name: 'Expected', color: 'var(--chart-1)', low: cash.low, high: cash.high }} {...p} /> },
]
