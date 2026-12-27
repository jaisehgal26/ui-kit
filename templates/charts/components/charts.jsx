/*
  The charts come from UI Kit. Each name here is one of its charts without a legend, because Plot writes the
  legend beside the title. For any of the other kinds use <Chart type="network" … /> from '@/ui-kit/react'.

  <LineChart label="Readers" labels={['Mon', 'Tue']} unit="number"
    series={[{ name: 'This week', color: 1, values: [3, 5] }]} />

  color is 1 to 4, a word such as "success", or any CSS color.
*/
import { Chart } from '@/ui-kit/react'

const kind = (type, preset) => function Kind(props) { return <Chart type={type} legend={false} {...preset} {...props} /> }

/* With a scale */
export const LineChart = kind('line')
export const BarChart = kind('columns')
export const Waterfall = kind('waterfall', { unit: 'cash' })
export const ScatterChart = kind('scatter')

/* Rows, rings and grids */
export const RowChart = kind('rows')
export const DotChart = kind('dots', { unit: 'percent' })
export const Donut = kind('ring')
export const Rings = kind('rings')
export const Gauge = kind('gauge')
export const Radar = kind('radar')
export const HeatChart = kind('heat')
export const CalendarChart = kind('calendar')

/* Flows */
export const Funnel = kind('funnel')
export const FlowChart = kind('flow')
export const Treemap = kind('treemap', { unit: 'cash' })

/* Small ones, for tables and beside a number */
export const Spark = kind('spark')
export const SparkBars = kind('spark', { shape: 'columns' })
export const Streak = kind('spark', { shape: 'streak' })
