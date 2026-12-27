/* Turns pasted numbers into a chart. */
import { chart } from '../ui-kit/charts.js'
import { show } from './format.js'

/* Reads rows from a spreadsheet, or lines such as "Monday, 24". The first row may hold names. */
export const read = (text) => {
  const lines = text.trim().split(/\r?\n/).filter((row) => row.trim())
  if (!lines.length) return { error: 'Paste some rows first, like Monday, 24' }
  const cut = lines.some((row) => row.includes('\t')) ? '\t' : lines.some((row) => row.includes(';')) ? ';' : ','
  const rows = lines.map((row) => row.split(cut).map((part) => part.trim()))
  const value = (part) => (part ? Number(part.replace(/[$€£₹%\s]/g, '').replace(/,(?=\d{3}\b)/g, '')) : NaN)
  const head = rows[0].length > 1 && rows[0].slice(1).every((part) => Number.isNaN(value(part))) ? rows.shift() : null
  const count = Math.min(4, Math.max(0, ...rows.map((row) => row.length - 1)))
  if (!rows.length || !count) return { error: 'Each row needs a name and a number, like Monday, 24' }
  if (rows.length > 60) return { error: `That is ${rows.length} rows. A chart stays readable up to 60` }
  const bad = rows.findIndex((row) => row.slice(1, count + 1).length < count || row.slice(1, count + 1).some((part) => Number.isNaN(value(part))))
  if (bad >= 0) return { error: `Row ${bad + 1 + (head ? 1 : 0)} has no number: ${rows[bad].join(', ')}` }
  return { labels: rows.map((row) => row[0]), series: Array.from({ length: count }, (_, i) => ({ name: head?.[i + 1] ?? (count > 1 ? `Series ${i + 1}` : 'Value'), values: rows.map((row) => value(row[i + 1])) })) }
}

const below = (series) => series.some((s) => Math.min(...s.values) < 0)
const kinds = {
  columns({ labels, series }, common) {
    if (series.length > 1 && below(series)) return { error: 'Side by side columns cannot go below zero. Try a line' }
    return ['columns', { ...common, labels, series, group: series.length > 1 }]
  },
  line({ labels, series }, common) {
    return labels.length < 2 ? { error: 'A line needs at least two rows' } : ['line', { ...common, labels, series }]
  },
  rows({ labels, series: [first] }, common) {
    if (below([first]) || Math.max(...first.values) <= 0) return { error: 'Rows need numbers above zero' }
    return ['rows', { ...common, rows: labels.map((name, i) => ({ name, value: first.values[i] })).sort((a, b) => b.value - a.value) }]
  },
  ring({ labels, series: [first] }, common) {
    const total = first.values.reduce((a, b) => a + b, 0)
    if (below([first]) || total <= 0) return { error: 'A ring needs numbers above zero' }
    const sorted = labels.map((name, i) => ({ name, value: first.values[i] })).sort((a, b) => b.value - a.value)
    const parts = sorted.length > 4 ? [...sorted.slice(0, 3), { name: 'Other', value: sorted.slice(3).reduce((a, p) => a + p.value, 0) }] : sorted
    return ['ring', { ...common, parts, big: show(total, common.unit), small: 'in total' }]
  },
}

/* Returns { html, note } or { error } */
export const make = (text, kind, unit) => {
  const data = read(text)
  if (data.error) return data
  const made = kinds[kind](data, { label: data.series.map((s) => s.name).join(', '), unit, height: '20rem' })
  if (made.error) return made
  const note = data.series.length > 1 && ['rows', 'ring'].includes(kind) ? `Shows ${data.series[0].name} only. This kind of chart takes one column of numbers` : ''
  return { note, html: chart(...made) }
}
