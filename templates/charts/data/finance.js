import { sum } from '@/lib/format'
import { streams } from './sales'

/* Sample books, in dollars. Quarters of 2026, then months. */
const k = (list) => list.map((n) => n * 1000)
export const quarters = ['Q1', 'Q2', 'Q3', 'Q4']
const perQuarter = (values) => quarters.map((_, q) => sum(values.slice(q * 3, q * 3 + 3)))
export const income = streams.map((s) => ({ name: s.name, values: perQuarter(s.values) }))
export const costs = [
  { name: 'Authors and publishers', values: k([449, 486, 517, 612]) },
  { name: 'Team', values: k([452, 468, 489, 498]) },
  { name: 'Marketing', values: k([96, 102, 88, 121]) },
  { name: 'Servers', values: k([48, 52, 57, 64]) },
  { name: 'Tax and fees', values: k([22, 25, 28, 38]) },
]
const total = (list, q) => sum(list.map((row) => row.values[q]))
export const taken = quarters.map((_, q) => total(income, q))
export const spent = quarters.map((_, q) => total(costs, q))
export const profit = quarters.map((_, q) => taken[q] - spent[q])

/* The last quarter as steps */
export const steps = [
  { name: 'Oct 1', value: 2840000, total: true },
  { name: 'Plans', value: income[0].values[3] + income[1].values[3] },
  { name: 'Audio', value: income[2].values[3] },
  { name: 'Gifts', value: income[3].values[3] },
  { name: 'Authors', value: -costs[0].values[3] },
  { name: 'Team', value: -costs[1].values[3] },
  { name: 'Ads', value: -costs[2].values[3] },
  { name: 'Servers', value: -costs[3].values[3] },
  { name: 'Tax', value: -costs[4].values[3] },
  { name: 'Dec 31', total: true },
]

/* Money in the bank at the end of each month, then what we expect */
export const cashMonths = ['Jan 26', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan 27', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']
const past = k([2970, 2946, 2923, 2905, 2887, 2870, 2861, 2850, 2840, 2848, 2856, 2872, 2880, 2892])
const next = k([2908, 2927, 2950, 2976, 3004, 3035])
const empty = (n) => Array(n).fill(null)
export const cash = {
  past: [...past, ...empty(6)],
  next: [...empty(13), past.at(-1), ...next],
  low: [...empty(13), past.at(-1), ...next.map((n, i) => n - 14000 * (i + 1) * 1.25)],
  high: [...empty(13), past.at(-1), ...next.map((n, i) => n + 14000 * (i + 1) * 1.25)],
}

/* February: what was spent, and what the budget allowed */
export const spending = [['Authors and publishers', 204, 212], ['Team', 158, 160], ['Marketing', 44, 38], ['Servers', 23, 24], ['Offices', 14, 14], ['Software', 11, 12], ['Travel', 5, 9]].map(([name, value, budget]) => ({ name, value: value * 1000, target: budget * 1000 }))

export const invoices = [
  ['Marten Literary', 'Authors', 48200, 'Paid', 'success', 'Mar 12'],
  ['Northlight Audio', 'Recording', 21750, 'Due in 3 days', 'warning', 'Mar 20'],
  ['Quill and Sons', 'Authors', 17400, 'Paid', 'success', 'Mar 9'],
  ['Harbor Hosting', 'Servers', 7980, 'Late by 2 days', 'danger', 'Mar 15'],
  ['Studio Fjord', 'Marketing', 6300, 'Paid', 'success', 'Mar 4'],
].map(([name, kind, amount, status, color, date]) => ({ name, kind, amount, status, color, date }))
