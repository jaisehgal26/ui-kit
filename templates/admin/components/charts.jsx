/*
  The charts come from UI Kit. For any other kind use <Chart type="ring" … /> from '@/ui-kit/react'.

  <LineChart label="Sales" labels={['Mon', 'Tue']} unit="dollars"
    series={[{ name: 'This week', color: 1, values: [3, 5] }]} />
*/
import { slug } from '@/lib/format'
import { Chart } from '@/ui-kit/react'
import { Icon } from './icons'

/* series: { name, color, values, faint } where faint draws a thin gray line for comparison. */
export function LineChart({ series, ...rest }) {
  const one = series.filter((s) => !s.faint).length === 1
  return <Chart type="line" legend={false} height="15rem" series={series.map((s) => ({ area: one && !s.faint, ...s }))} {...rest} />
}

/* Stacks the series in one column per label. */
export function BarChart(props) {
  return <Chart type="columns" legend={false} height="15rem" {...props} />
}

/* Ranked rows. rows: [name, value, color, note] */
export function RowChart({ rows, ...rest }) {
  return <Chart type="rows" rows={rows.map(([name, value, color, note]) => ({ name, value, color, note }))} {...rest} />
}

/* rows: { day, hours: [] }. The darker, the more. */
export function HeatChart({ rows, unit, ...rest }) {
  return <Chart type="heat" rows={rows.map((row) => ({ name: row.day, cells: row.hours }))} word={unit} every={2} first="2.5rem" {...rest} />
}

export function Spark(props) {
  return <Chart type="spark" {...props} />
}

/* items: [name, color, 'line' if it is a line] */
export function Key({ items }) {
  return <div className="chart"><div className="chart-key mb-0">{items.map(([name, color, kind = '']) => <span key={name}><i className={kind} style={{ '--c': color }} />{name}</span>)}</div></div>
}

/* A small button that shows the numbers behind a chart as a table. */
export function Numbers({ title, head, rows }) {
  const id = `numbers-${slug(title)}`
  return (
    <>
      <button className="btn icon ghost sm" popoverTarget={id} aria-label={`${title} as a table`}><Icon name="rows" /></button>
      <div className="dropdown end card max-h-80 gap-0 overflow-auto p-0" id={id} popover="auto">
        <table className="table sm">
          <thead><tr>{head.map((text, i) => <th className={i ? 'text-end' : ''} key={text}>{text}</th>)}</tr></thead>
          <tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td className={i ? 'text-end tabular-nums' : 'whitespace-nowrap'} key={head[i]}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </>
  )
}
