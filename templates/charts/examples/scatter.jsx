import { DotChart, ScatterChart } from '@/components/charts'
import { bookKinds, books, split } from '@/data/reading'
import { number } from '@/lib/format'

const table = { head: ['Book', 'Pages', 'Finished', 'Readers'], rows: books.map((b) => [b.name, b.length, `${b.finished}%`, number(b.readers)]) }
const pages = { name: 'Pages', unit: 'number', to: 700 }
const finished = { name: 'Finished', unit: 'percent', to: 100 }
const items = bookKinds.map((name, i) => [name, `var(--chart-${i + 1})`])
/* Made up: what a feature costs to build, and how much readers want it. */
const ideas = [['Sleep timer', 14, 82, 'right'], ['Shared shelves', 72, 74, 'left'], ['Dark covers', 11, 31, 'right'], ['Read aloud', 81, 90, 'left'], ['Page sounds', 27, 14, 'right'], ['Book clubs', 64, 42, 'right'], ['Bigger type', 33, 66, 'left'], ['Stickers', 78, 18, 'left']]

export const scatter = [
  { id: 'dots', name: 'Dots with a trend', use: 'Do two measures go together? The gray line shows the direction.', table, chart: (p) => <ScatterChart label="Longer books are finished less often" trend points={books.map((b) => ({ name: b.name, x: b.length, y: b.finished }))} x={pages} y={finished} {...p} /> },
  { id: 'bubbles', name: 'Bubbles', use: 'Adds a third number as size and a group as color. Name only the few you talk about.', items, table, chart: (p) => <ScatterChart label="Books by length, share finished and number of readers" points={books.map((b) => ({ name: b.name, x: b.length, y: b.finished, size: b.readers, color: `var(--chart-${b.kind})`, group: b.kind - 1, tag: { 'The Salt Road': 'right', 'The Map Room': 'left' }[b.name] }))} x={pages} y={finished} {...p} /> },
  { id: 'four-fields', name: 'Four fields', use: 'Turns two measures into a decision. Name each field after what you will do.', table: { head: ['Idea', 'Work', 'Wanted'], rows: ideas.map(([name, x, y]) => [name, x, y]) }, chart: (p) => <ScatterChart label="Ideas by how much work they are and how much readers want them" points={ideas.map(([name, x, y, tag]) => ({ name, x, y, tag }))} x={{ name: 'Work', unit: 'score', to: 100 }} y={{ name: 'Wanted', unit: 'score', to: 100 }} split={{ x: 50, y: 50, names: ['Do first', 'Plan well', 'Maybe', 'Skip'] }} {...p} /> },
  { id: 'before-and-after', name: 'Before and after', use: 'Two values per row and the distance between them. The open dot is before.', table: { head: ['Kind', 'Before', 'After'], rows: split.map((r) => [r.name, `${r.a}%`, `${r.b}%`]) }, chart: () => <DotChart names={['Before', 'After']} rows={split} to={100} /> },
]
