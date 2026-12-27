/*
  Charts drawn as plain SVG and CSS, in the colors of the current theme. No library.
  lib/charts.js adds the readout for mouse, touch and arrow keys.

  <LineChart label="Sales" labels={['Mon', 'Tue']} format={dollars}
    series={[{ name: 'This week', color: 'var(--chart-1)', values: [3, 5] }]} />
*/
import { Fragment } from 'react'
import { number, slug, sum } from '@/lib/format'
import { Icon } from './icons'

const ceiling = (max) => {
  const step = 10 ** Math.floor(Math.log10(max / 3))
  const size = [1, 2, 2.5, 5, 10].find((n) => n * step * 4 >= max) * step
  return { top: size * Math.ceil(max / size), size }
}
const path = (values, top) => values.map((v, i) => `${i ? 'L' : 'M'}${((i / (values.length - 1)) * 100).toFixed(2)} ${(100 - (v / top) * 100).toFixed(2)}`).join('')

function Frame({ label, labels, series, format, top, size, height, kind, every, bare, children }) {
  const data = { kind, labels, series: series.map(({ name, color, values }) => ({ name, color, values: values.map((v) => format(v)) })) }
  const ticks = Array.from({ length: Math.round(top / size) + 1 }, (_, i) => i * size)
  const at = (i) => (kind === 'line' ? (i / (labels.length - 1)) * 100 : ((i + 0.5) / labels.length) * 100)
  return (
    <figure className={`chart ${bare ? 'bare' : ''}`}>
      <div className="chart-area" role="img" tabIndex={0} aria-label={label} data-chart={JSON.stringify(data)} style={{ '--height': height }}>
        {ticks.map((tick) => <div className="chart-line" key={tick} style={{ bottom: `${(tick / top) * 100}%` }}>{!bare && <span>{format(tick)}</span>}</div>)}
        {children}
      </div>
      <div className="chart-x" aria-hidden="true">
        {labels.map((text, i) => i % every === 0 && (
          <span key={text} style={{ left: `${at(i)}%` }} data-edge={kind === 'line' && i === 0 ? 'start' : kind === 'line' && i === labels.length - 1 ? 'end' : undefined}>{text}</span>
        ))}
      </div>
    </figure>
  )
}

/* series: { name, color, values, faint } where faint draws a thin gray line for comparison. */
export function LineChart({ label, labels, series, format = number, height = '15rem', every = Math.ceil(labels.length / 6), bare }) {
  const { top, size } = ceiling(Math.max(...series.flatMap((s) => s.values)))
  const main = series.filter((s) => !s.faint)
  return (
    <Frame {...{ label, labels, series, format, top, size, height, every, bare }} kind="line">
      <svg className="chart-plot" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {series.filter((s) => s.faint).map((s) => <path className="faint" key={s.name} d={path(s.values, top)} />)}
        {main.map((s) => (
          <g key={s.name} style={{ '--c': s.color }}>
            {main.length === 1 && <path className="wash" d={`${path(s.values, top)}V100H0Z`} />}
            <path d={path(s.values, top)} />
          </g>
        ))}
      </svg>
      {main.map((s) => <i className="chart-dot" key={s.name} style={{ '--c': s.color, left: '100%', bottom: `${(s.values.at(-1) / top) * 100}%` }} />)}
    </Frame>
  )
}

/* Stacks the series in one column per label. marks: { at: 0 to 1, text, now, side } */
export function BarChart({ label, labels, series, format = number, height = '15rem', every = Math.ceil(labels.length / 10), marks = [], bare }) {
  const { top, size } = ceiling(Math.max(...labels.map((_, i) => sum(series.map((s) => s.values[i])))))
  return (
    <Frame {...{ label, labels, series, format, top, size, height, every, bare }} kind="bar">
      <div className="chart-bars">
        {labels.map((text, i) => (
          <div className="chart-col" key={text}>
            {series.map((s) => s.values[i] > 0 && <i key={s.name} style={{ '--c': s.color, '--v': `${(s.values[i] / top) * 100}%` }} />)}
          </div>
        ))}
      </div>
      {marks.map((mark) => <div className={`chart-mark ${mark.now ? 'now' : ''}`} key={mark.text} data-side={mark.side} style={{ left: `${mark.at * 100}%` }}><span>{mark.text}</span></div>)}
    </Frame>
  )
}

/* Ranked rows. rows: [name, value, color] */
export function RowChart({ rows, format = number }) {
  const max = Math.max(...rows.map((row) => row[1]))
  return (
    <ul className="chart-rows">
      {rows.map(([name, value, color = 'var(--chart-1)']) => (
        <li key={name}>
          <span className="truncate">{name}</span>
          <span className="tabular-nums">{format(value)}</span>
          <i style={{ '--v': `${(value / max) * 100}%`, '--c': color }} />
        </li>
      ))}
    </ul>
  )
}

/* rows: { day, hours: [] }. The darker, the more. */
export function HeatChart({ label, rows, columns, unit }) {
  const max = Math.max(...rows.flatMap((row) => row.hours))
  return (
    <div className="chart-heat" role="img" aria-label={label} style={{ '--n': columns.length }}>
      {rows.map((row) => (
        <Fragment key={row.day}>
          <span className="self-center">{row.day}</span>
          {row.hours.map((n, i) => <i key={columns[i]} data-cell={`${row.day}, ${columns[i]}`} data-value={`${n} ${unit}`} style={{ '--v': `${Math.round((n / max) * 100)}%` }} />)}
        </Fragment>
      ))}
      <span />
      {columns.map((text, i) => <span className="truncate text-center" key={text}>{i % 2 === 0 ? text : ''}</span>)}
    </div>
  )
}

export function Spark({ values, color }) {
  const low = Math.min(...values)
  const span = Math.max(...values) - low || 1
  return (
    <svg className="spark" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" style={{ '--c': color }}>
      <path d={path(values.map((v) => v - low + span * 0.08), span * 1.16)} />
    </svg>
  )
}

/* items: [name, color, 'line' if it is a line] */
export function Key({ items }) {
  return <div className="chart-key">{items.map(([name, color, kind = '']) => <span key={name}><i className={kind} style={{ '--c': color }} />{name}</span>)}</div>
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
