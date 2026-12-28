import { Chart } from '@/components/chart'
import { bands, marks, pupils, spread, tasks } from '@/data/school'
import { mean } from '@/lib/mean'

export const metadata = { title: 'School, marks' }

export default function Marks() {
  const averages = marks.map(mean)
  const missing = marks.flat().filter((m) => m === null).length
  return (
    <div data-marks>
      <header className="max-w-3xl"><h1 className="display text-4xl font-bold sm:text-5xl">7B is at <span data-class-average>{Math.round(mean(averages))}</span> on average</h1><p className="mt-3 text-muted"><span data-missing-count>{missing}</span> marks are missing. Change any number and the averages follow. Enter goes to the next pupil.</p></header>
      <div className="mt-10 grid items-start gap-12 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="-mx-1 overflow-x-auto">
          <table className="markbook w-full text-sm">
            <thead><tr><th className="sticky start-0 z-1 bg-surface p-1 text-start font-medium">Pupil</th>{tasks.map((task) => <th className="p-1 font-medium" scope="col" key={task}>{task}</th>)}<th className="p-1 font-medium" scope="col">Average</th></tr></thead>
            <tbody>
              {pupils.map((p, r) => (
                <tr data-pupil={p.id} key={p.id}>
                  <th className="sticky start-0 z-1 bg-surface p-1 pe-4 text-start font-normal whitespace-nowrap" scope="row">{p.name}<span className="text-muted max-sm:hidden"> {p.last}</span></th>
                  {marks[r].map((mark, t) => <td key={t}><input type="number" min="0" max="100" inputMode="numeric" defaultValue={mark ?? ''} aria-label={`${p.name}, ${tasks[t]}`} data-mark data-task={t} data-low={(mark !== null && mark < 50) || undefined} data-none={mark === null || undefined} style={{ '--mark': mark ?? 0 }} /></td>)}
                  <td className="display px-3 text-center text-lg font-semibold tabular-nums" data-pupil-average>{Math.round(averages[r])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <aside aria-label="Averages" className="grid gap-10 xl:sticky xl:top-10">
          <section><h2 className="display mb-5 text-xl font-bold">Pupils by average</h2><div data-spread><Chart type="columns" label="Pupils by average mark" labels={bands} series={[{ name: 'Pupils', values: spread(averages) }]} numbers legend={false} height="12rem" /></div></section>
          <section><h2 className="display text-xl font-bold">May need help</h2><ul className="mt-3 grid gap-2" data-help>{pupils.filter((_, i) => averages[i] < 50).map((p) => <li className="flex justify-between" key={p.id}><span>{p.name}</span><span className="tabular-nums">{Math.round(averages[p.id])}</span></li>)}</ul></section>
        </aside>
      </div>
    </div>
  )
}
