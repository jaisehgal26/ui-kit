import { cx } from '@/lib/react'

/* A reference table. The first column is code, and "kind" shows as a badge. */
export default function Rows({ head, rows }) {
  return (
    <div className="card mt-4 gap-0 overflow-x-auto p-0">
      <table className="table max-sm:text-[0.8125rem] max-sm:[&_:is(td,th)]:px-2.5">
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, at) => (
            <tr key={at}>{row.map((cell, i) => <td key={i} className="py-3">{i === 0 ? <code className={cx('inline-code', cell.length < 14 ? 'whitespace-nowrap' : 'sm:whitespace-nowrap max-sm:[overflow-wrap:anywhere]')}>{cell}</code> : head[i] === 'Type' ? <span className="badge sm">{cell}</span> : cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
