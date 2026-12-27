/* The store itself. Change these first. */
export const store = {
  name: 'Fieldhouse',
  today: 'Thursday, March 18',
  now: 14.3, // the time of day, in hours. Use the real clock in your app.
  courier: 17,
}

// The color follows the shop, on every chart.
export const shops = [
  { id: 'web', name: 'Online', color: 'var(--chart-1)', note: 'fieldhouse.example' },
  { id: 'harbor', name: 'Harbor Street', color: 'var(--chart-2)', note: '12 Harbor Street' },
  { id: 'market', name: 'Weekend market', color: 'var(--chart-3)', note: 'Saturdays and Sundays' },
  { id: 'trade', name: 'Trade', color: 'var(--chart-4)', note: '14 stockists' },
]
export const shopOf = (id) => shops.find((shop) => shop.id === id)

export const team = [
  { id: 'mei', name: 'Mei Tanaka', email: 'mei@fieldhouse.example', role: 'Owner', color: 'primary', active: 'Now', online: true },
  { id: 'jonas', name: 'Jonas Weber', email: 'jonas@fieldhouse.example', role: 'Manager', color: 'info', active: '12 min ago', online: true },
  { id: 'aisha', name: 'Aisha Bello', email: 'aisha@fieldhouse.example', role: 'Packer', color: 'success', active: '4 min ago', online: true },
  { id: 'carlos', name: 'Carlos Mendes', email: 'carlos@fieldhouse.example', role: 'Packer', color: 'warning', active: 'Yesterday' },
  { id: 'nora', name: 'Nora Lindqvist', email: 'nora@fieldhouse.example', role: 'Bookkeeper', color: 'accent', active: 'Monday' },
]
export const me = team[0]

export const roles = ['Owner', 'Manager', 'Packer', 'Bookkeeper']
export const permissions = [
  ['Orders', [
    ['See orders', [1, 1, 1, 1]],
    ['Pack and send orders', [1, 1, 1, 0]],
    ['Give refunds', [1, 1, 0, 0]],
  ]],
  ['Products', [
    ['Change stock', [1, 1, 1, 0]],
    ['Change prices', [1, 1, 0, 0]],
    ['Delete products', [1, 0, 0, 0]],
  ]],
  ['Business', [
    ['See reports', [1, 1, 0, 1]],
    ['Download invoices', [1, 0, 0, 1]],
    ['Invite and remove people', [1, 0, 0, 0]],
  ]],
]

export const alerts = [
  { title: 'Priya Raman wants to return a shirt', time: '10 min ago', href: '/returns', color: 'warning', unread: true },
  { title: 'Canvas bag is down to 6', time: '38 min ago', href: '/stock', color: 'danger', unread: true },
  { title: 'Tomas Novak sent a message', time: '1 hr ago', href: '/messages', color: 'info', unread: true },
  { title: 'Yesterday\u2019s courier list was collected', time: 'Yesterday, 5:04 pm', href: '/orders', color: 'success' },
  { title: 'Your March invoice is ready', time: 'Monday', href: '/billing', color: 'neutral' },
]

export const invoices = [
  ['FH-0312', 'March 1, 2027', 79, 'Paid'],
  ['FH-0287', 'February 1, 2027', 79, 'Paid'],
  ['FH-0261', 'January 1, 2027', 79, 'Paid'],
  ['FH-0238', 'December 1, 2026', 29, 'Paid'],
  ['FH-0214', 'November 1, 2026', 29, 'Paid'],
]
export const plans = [
  { name: 'Corner', price: 29, text: '1 shop, 2 people, 300 orders a month' },
  { name: 'Street', price: 79, text: '5 shops, 10 people, 2,000 orders a month', current: true },
  { name: 'Town', price: 199, text: 'Any number of shops and people, 10,000 orders a month' },
]

export const files = [
  ['Summer lookbook.pdf', 'PDF', '8.2 MB', 'Mei Tanaka', 'Today'],
  ['Price list, trade.xlsx', 'Sheet', '64 KB', 'Nora Lindqvist', 'Yesterday'],
  ['Courier contract.pdf', 'PDF', '410 KB', 'Jonas Weber', 'March 9'],
  ['Care labels.pdf', 'PDF', '1.1 MB', 'Aisha Bello', 'March 4'],
  ['February takings.csv', 'Sheet', '22 KB', 'Nora Lindqvist', 'March 1'],
]
export const folders = [['Product photos', 48], ['Labels', 12], ['Invoices', 31], ['Market days', 9]]

/* The calendar shows February to April 2027. */
export const months = [
  { id: 'feb', name: 'February 2027', year: 2027, month: 1 },
  { id: 'mar', name: 'March 2027', year: 2027, month: 2 },
  { id: 'apr', name: 'April 2027', year: 2027, month: 3 },
]
export const todayDate = '2027-03-18'
export const events = [
  ['2027-02-06', 'Winter market', '9 am', 'accent'], ['2027-02-13', 'Winter market', '9 am', 'accent'], ['2027-02-17', 'Stock count', '8 am', 'info'], ['2027-02-26', 'Trade fair', '10 am', 'primary'],
  ['2027-03-03', 'Linen delivery', '11 am', 'success'], ['2027-03-06', 'Weekend market', '9 am', 'accent'], ['2027-03-07', 'Weekend market', '9 am', 'accent'],
  ['2027-03-12', 'Product photos', '1 pm', 'info'], ['2027-03-13', 'Weekend market', '9 am', 'accent'], ['2027-03-14', 'Weekend market', '9 am', 'accent'],
  ['2027-03-18', 'Courier', '5 pm', 'neutral'], ['2027-03-18', 'Call with Lisbon mill', '3:30 pm', 'info'], ['2027-03-19', 'Canvas delivery', '10 am', 'success'],
  ['2027-03-20', 'Weekend market', '9 am', 'accent'], ['2027-03-21', 'Weekend market', '9 am', 'accent'], ['2027-03-24', 'Summer range goes live', '8 am', 'primary'], ['2027-03-31', 'Stock count', '8 am', 'info'],
  ['2027-04-03', 'Weekend market', '9 am', 'accent'], ['2027-04-08', 'Mug delivery', '2 pm', 'success'], ['2027-04-15', 'Bookkeeping day', '10 am', 'info'], ['2027-04-24', 'Harbor festival', '9 am', 'primary'],
]
