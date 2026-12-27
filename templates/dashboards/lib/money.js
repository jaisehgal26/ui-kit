import { balance as start, bills, monthChart, plan, spending } from '../data/money.js'
import { setChart } from '../ui-kit/charts.js'
import { arrival } from './money-dates.js'
import { all, dollars, each, on, one, say, toast } from './tools.js'

/* ---- Month ---- */
let state
each('[data-month]', () => { state = { balance: start, open: bills, list: spending } })
const draw = () => {
  const { owed, left, daily } = plan(state.balance, state.open)
  say('[data-daily]', dollars(Math.max(0, daily)))
  say('[data-balance]', dollars(state.balance))
  say('[data-owed]', dollars(-owed))
  say('[data-left-over]', dollars(left))
  say('[data-month-warning]', left < 0 ? `You are ${dollars(-left)} short. Move a bill or take less for your goals this month.` : '')
  setChart(one('[data-month-chart] [data-chart]'), monthChart(state.balance, state.open, state.list))
}
/* Your turn: save each payment. */
on('submit', '[data-spend]', (form, event) => {
  event.preventDefault()
  const before = state
  const amount = Number(form.elements.amount.value)
  const name = form.elements.name.value
  state = { ...state, balance: state.balance - amount, list: [{ day: 16, name, group: form.elements.group.value, amount }, ...state.list] }
  draw()
  form.reset()
  form.elements.amount.focus()
  toast(`${dollars(amount)} for ${name}`, { action: { label: 'Undo', onClick: () => { state = before; draw() } } })
})
on('change', '[data-bill]', (input) => {
  const bill = bills.find((one) => one.name === input.dataset.bill)
  const sign = input.checked ? 1 : -1
  state = { balance: state.balance - bill.amount * sign, open: input.checked ? state.open.filter((one) => one !== bill) : [...state.open, bill], list: input.checked ? [{ day: 16, name: bill.name, group: 'Home', amount: bill.amount }, ...state.list] : state.list.filter((one) => one.name !== bill.name) }
  draw()
})

/* ---- Spending: the sum follows the filter ---- */
const total = () => setTimeout(() => say('[data-bought-sum]', dollars(all('#bought tbody tr:not([hidden], [data-empty]) td:last-child').reduce((sum, cell) => sum + Number(cell.dataset.sort), 0))))
for (const type of ['input', 'change']) on(type, '[data-table="bought"]', total)

/* ---- Goals ---- */
const goal = (box) => {
  const month = Number(one('[data-goal-range]', box).value)
  const [have, want] = [Number(box.dataset.have), Number(box.dataset.want)]
  one('.moneyjar', box).style.setProperty('--have', Math.min(have, want))
  say('[data-goal-have]', dollars(have), box)
  say('[data-goal-month]', dollars(month), box)
  say('[data-goal-date]', arrival(have, want, month), box)
  one('[data-goal-add]', box).disabled = have >= want
  const left = Number(one('[data-goals]').dataset.spare) - all('[data-goal-range]').reduce((sum, input) => sum + Number(input.value), 0)
  say('[data-goals-left]', left < 0 ? `That is ${dollars(-left)} more than you have. Take some back.` : left ? `${dollars(left)} of it has no goal yet.` : 'All of it has a goal.')
  one('[data-goals-left]').classList.toggle('text-danger-text!', left < 0)
}
on('input', '[data-goal-range]', (input) => goal(input.closest('[data-goal]')))
on('click', '[data-goal-add]', (button) => {
  const box = button.closest('[data-goal]')
  const add = (amount) => { box.dataset.have = Number(box.dataset.have) + amount; goal(box) }
  add(20)
  toast(`$20 for ${one('h2', box).textContent}`, { color: 'success', action: { label: 'Undo', onClick: () => add(-20) } })
})
