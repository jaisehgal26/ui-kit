/* Payday. A made-up March in dollars. Today is Tuesday the 16th, and the next pay comes on Friday the 26th. */
export const today = 16
export const payday = 26
export const balance = 812
export const saving = 120 /* set aside for the goals this month */
export const bills = [
  { day: 18, name: 'Electricity', amount: 64 },
  { day: 19, name: 'Phone', amount: 28 },
  { day: 22, name: 'Gym', amount: 39 },
  { day: 24, name: 'Bike insurance', amount: 83 },
]
export const groups = [
  { name: 'Home', limit: 1150 }, { name: 'Food', limit: 420 }, { name: 'Going out', limit: 160 }, { name: 'Getting around', limit: 110 }, { name: 'Clothes', limit: 80 }, { name: 'Other', limit: 90 },
]
const spent = (day, name, group, amount) => ({ day, name, group, amount })
export const spending = [
  spent(16, 'Corner Bakery', 'Food', 7), spent(15, 'Green Grocer', 'Food', 48), spent(15, 'Train ticket', 'Getting around', 12), spent(14, 'Lupo, dinner with Ida', 'Going out', 64), spent(13, 'Farmers market', 'Food', 31), spent(13, 'Paperback', 'Other', 14), spent(12, 'Cinema', 'Going out', 28), spent(11, 'Bike repair', 'Getting around', 45), spent(10, 'Green Grocer', 'Food', 56), spent(9, 'Pharmacy', 'Other', 19), spent(8, 'Concert tickets', 'Going out', 84), spent(7, 'Rain jacket', 'Clothes', 72), spent(6, 'Green Grocer', 'Food', 61), spent(5, 'Water and heating', 'Home', 96), spent(4, 'Internet', 'Home', 35), spent(3, 'Bus pass', 'Getting around', 40), spent(2, 'Green Grocer', 'Food', 43), spent(1, 'Rent', 'Home', 980), spent(1, 'Coffee beans', 'Food', 18),
]
export const plan = (balance, open) => {
  const owed = open.reduce((sum, bill) => sum + bill.amount, 0)
  const days = payday - today
  return { owed, days, left: balance - owed - saving, daily: Math.floor((balance - owed - saving) / days) }
}
/* What was in the account each day, then what happens if you spend the daily amount. */
export const monthChart = (balance, open, list) => {
  const { daily } = plan(balance, open)
  const labels = Array.from({ length: payday }, (_, i) => `March ${i + 1}`)
  const past = labels.map((_, i) => (i + 1 > today ? null : balance + list.filter((s) => s.day > i + 1).reduce((sum, s) => sum + s.amount, 0)))
  const next = labels.map((_, i) => (i + 1 < today ? null : balance - daily * (i + 1 - today) - open.filter((bill) => bill.day <= i + 1).reduce((sum, bill) => sum + bill.amount, 0)))
  return { label: 'Money in the account in March, and what is left by payday', labels, series: [{ name: 'In the account', values: past, color: 1, area: true }, { name: 'If you keep to it', values: next, color: 1, dashed: true }], shape: 'step', unit: 'dollars', from: 0, legend: false, height: '15rem' }
}

/* have and want in dollars. month is what goes in each month. */
export const spare = 260
export const goals = [
  { id: 'lisbon', name: 'Two weeks in Lisbon', have: 1240, want: 1900, month: 110 },
  { id: 'cushion', name: 'Three quiet months', have: 2150, want: 6000, month: 90 },
  { id: 'piano', name: 'A used piano', have: 180, want: 900, month: 40 },
]
