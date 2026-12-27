import { Chart } from '@/components/chart'
import { groups, spending } from '@/data/money'
import { dollars } from '@/lib/tools'

export const metadata = { title: 'Money, spending' }

export default function Spending() {
  const rows = groups.map((group) => ({ name: group.name, value: spending.filter((s) => s.group === group.name).reduce((sum, s) => sum + s.amount, 0), target: group.limit })).map((row) => ({ ...row, color: row.value > row.target ? 2 : 1 }))
  const over = rows.filter((row) => row.value > row.target)
  return (
    <>
      <h1 className="display text-4xl font-medium tracking-tight sm:text-5xl">{over[0].name} is {dollars(over[0].value - over[0].target)} over its limit</h1>
      <p className="mt-3 text-muted">{dollars(rows.reduce((sum, row) => sum + row.value, 0))} spent in March so far. The upright line in each row is the limit you set.</p>
      <div className="mt-10"><Chart type="rows" label="Spending by group against its limit" rows={rows} unit="dollars" /></div>
      <section className="mt-16">
        <h2 className="display text-2xl font-medium">Everything you bought</h2>
        <div className="toolbar mt-3 px-0" data-table="bought">
          <input className="input" type="search" placeholder="Search" aria-label="Search" />
          <select className="select" aria-label="Group" data-column="3"><option value="">All groups</option>{groups.map((group) => <option key={group.name}>{group.name}</option>)}</select>
          <p className="text-sm tabular-nums" role="status" data-bought-sum>{dollars(spending.reduce((sum, s) => sum + s.amount, 0))}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="table" id="bought">
            <thead><tr><th aria-sort="descending"><button className="sort" type="button">Day</button></th><th>What</th><th className="max-sm:hidden">Group</th><th className="text-end" aria-sort="none"><button className="sort" type="button">Price</button></th></tr></thead>
            <tbody>
              {spending.map((s) => <tr key={s.day + s.name}><td className="whitespace-nowrap text-muted" data-sort={s.day}>March {s.day}</td><td>{s.name}</td><td className="text-muted max-sm:hidden">{s.group}</td><td className="text-end tabular-nums" data-sort={s.amount}>{dollars(s.amount)}</td></tr>)}
              <tr data-empty hidden><td colSpan="4" className="py-10 text-center text-muted">Nothing found. Try fewer letters.</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  )
}
