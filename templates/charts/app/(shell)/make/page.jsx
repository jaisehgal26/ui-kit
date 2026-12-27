import { BarChart } from '@/components/charts'
import { Icon } from '@/components/icons'
import { PageHead } from '@/components/parts'

export const metadata = { title: 'Make a chart' }

const first = [['Mon', 21], ['Tue', 18], ['Wed', 24], ['Thu', 22], ['Fri', 15], ['Sat', 34], ['Sun', 41]]
const samples = [
  ['Two years', 'line', 'dollars', 'Month\tThis year\tLast year\nJan\t45200\t32500\nFeb\t47100\t33400\nMar\t48900\t33900\nApr\t47600\t34700\nMay\t52300\t36800\nJun\t54100\t36500'],
  ['A ranking', 'rows', 'number', 'Mystery, 8800\nNovels, 9100\nHistory, 3400\nScience, 4100\nPoetry, 2300\nComics, 6700'],
  ['Parts of a whole', 'ring', 'percent', 'Phone, 61\nComputer, 29\nTablet, 10'],
]

export default function Make() {
  return (
    <>
      <PageHead title="Make a chart" text="Paste rows from a spreadsheet, or type a name and a number on each line. The chart follows as you type." />
      <div className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-[24rem_minmax(0,1fr)]">
        <form className="grid content-start gap-5" data-maker>
          <label className="field">Numbers
            <textarea className="textarea min-h-56 font-mono text-sm" name="numbers" defaultValue={first.map((r) => r.join(', ')).join('\n')} spellCheck="false" aria-describedby="make-help make-problem" />
            <small id="make-help">Up to four columns of numbers. A first row with names is fine.</small>
          </label>
          <p className="-mt-2 text-sm text-danger-text empty:hidden" id="make-problem" role="status" data-problem />
          <fieldset>
            <legend className="mb-1.5 text-sm font-medium">Kind</legend>
            <div className="tabs">
              {[['columns', 'Columns'], ['line', 'Line'], ['rows', 'Rows'], ['ring', 'Ring']].map(([value, name]) => <label className="tab" key={value}><input type="radio" name="kind" value={value} defaultChecked={value === 'columns'} />{name}</label>)}
            </div>
          </fieldset>
          <label className="field">Write numbers as
            <select className="select" name="unit" defaultValue="number"><option value="number">1,200</option><option value="short">1.2K</option><option value="dollars">$1,200</option><option value="price">$1,200.00</option><option value="percent">12%</option><option value="minutes">12 min</option></select>
          </label>
          <div>
            <p className="mb-1.5 text-sm font-medium">Or start from</p>
            <div className="flex flex-wrap gap-2">{samples.map(([name, kind, unit, text]) => <button className="btn sm" type="button" data-sample={text} data-kind={kind} data-unit={unit} key={name}>{name}</button>)}</div>
          </div>
        </form>
        <section className="min-w-0 self-start rounded-card p-5 shadow-[0_0_0_1px_var(--ui-line)] sm:p-8" id="made" data-plot aria-label="Your chart">
          <div className="mb-4 flex justify-end"><button className="btn sm" data-copy-chart><Icon name="copy" />Copy HTML</button></div>
          <div data-chart-box><BarChart label="Value" labels={first.map((r) => r[0])} series={[{ name: 'Value', color: 'var(--chart-1)', values: first.map((r) => r[1]) }]} height="20rem" /></div>
        </section>
      </div>
    </>
  )
}
