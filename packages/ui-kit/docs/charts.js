/*
  Every chart, with its options, examples and code.
  try:   switches on the page. [name, [[label, changes], ...]] is a list, [name, changes] a checkbox.
  rows:  [option, what you can give, what it does]
*/
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const short = ['North', 'South', 'East', 'West']
/* The same numbers on every build, so pages do not change by themselves */
const random = (seed) => () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648 }
const bell = (next) => (next() + next() + next() + next() - 2) / 2
const many = (n, make) => Array.from({ length: n }, (_, i) => make(i))
const to = (n, digits = 0) => +n.toFixed(digits)

const dates = many(120, (i) => new Date(Date.UTC(2026, 6, 1) + i * 864e5).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }))
const daily = (() => { const next = random(7); let v = 420; return many(120, (i) => { v += bell(next) * 60 + 1.5; return to(v + (i % 7 > 4 ? -70 : 0)) }) })()
const market = (() => {
  const next = random(23)
  let price = 182
  return many(60, (i) => {
    const open = price
    const close = open + bell(next) * 11 + 0.35
    price = close
    return { name: dates[i], open: to(open, 2), high: to(Math.max(open, close) + next() * 3, 2), low: to(Math.min(open, close) - next() * 3, 2), close: to(close, 2), volume: to(20 + next() * 60) * 1000 }
  })
})()
const heights = (() => { const next = random(5); return many(90, () => to(168 + bell(next) * 34)) })()
const spread = (seed, middle, wide, n = 24) => { const next = random(seed); return many(n, () => to(middle + bell(next) * wide)) }
const swarm = (() => { const next = random(31); return many(420, (i) => ({ x: to((i % 3 ? 34 : 68) + bell(next) * 44, 1), y: to((i % 3 ? 38 : 66) + bell(next) * 48, 1) })).filter((p) => p.x > 0 && p.x < 100 && p.y > 0 && p.y < 100) })()

const sales = [{ name: 'Shop', values: [42, 45, 51, 49, 58, 63, 61, 68, 72, 78, 91, 104] }, { name: 'Online', values: [28, 31, 30, 38, 41, 47, 52, 55, 61, 70, 88, 97] }]
const mix = [{ name: 'Coffee', values: [32, 34, 33, 38, 41, 44, 43, 46, 49, 52, 58, 61] }, { name: 'Tea', values: [18, 19, 21, 20, 22, 21, 19, 20, 24, 27, 31, 34] }, { name: 'Cake', values: [9, 11, 12, 14, 13, 15, 18, 19, 18, 17, 21, 26] }]
const common = {
  label: ['label', 'text', 'What the chart shows. Screen readers say it, so always set it.'],
  unit: ['unit', 'name or text', 'How numbers look: number, short, percent, dollars, euros, rupees and more, or your own text such as "kg".'],
  height: ['height', 'CSS size', 'How tall the chart is, such as 16rem.'],
  key: ['legend', 'true or false', 'Shows the names of the series. On by itself when there are two or more.'],
  labels: ['labels', 'list of text', 'The names along the bottom.'],
  zoom: ['zoom', '[from, to]', 'Adds a strip under the chart to pick the part in view, in percent.'],
}
const pointing = 'Point at the chart, or focus it and use the arrow keys, to read each value.'
const turning = 'Focus the chart and use the arrow keys to turn it. Dragging does the same.'

const files = {
  name: 'Website', value: 480, children: [
    { name: 'Pages', value: 190, children: [{ name: 'Home', value: 80, children: [{ name: 'Hero', value: 52 }, { name: 'List', value: 20 }] }, { name: 'Shop', value: 70, children: [{ name: 'Filters', value: 38 }] }, { name: 'About', value: 30 }] },
    { name: 'Images', value: 160, children: [{ name: 'Resize', value: 96, children: [{ name: 'Decode', value: 60 }] }, { name: 'Upload', value: 48 }] },
    { name: 'Fonts', value: 56, children: [{ name: 'Subset', value: 40 }] },
    { name: 'Styles', value: 44 },
  ],
}
const company = { name: 'Studio', children: [{ name: 'Design', children: [{ name: 'Brand' }, { name: 'Product' }, { name: 'Motion' }] }, { name: 'Build', children: [{ name: 'Web' }, { name: 'Mobile' }, { name: 'Data' }, { name: 'Quality' }] }, { name: 'Sell', children: [{ name: 'Partners' }, { name: 'Support' }] }] }
const menu = [{ name: 'Fruity', children: [{ name: 'Berry', children: [{ name: 'Cherry', value: 6 }, { name: 'Plum', value: 5 }] }, { name: 'Citrus', children: [{ name: 'Lemon', value: 7 }, { name: 'Lime', value: 4 }] }] }, { name: 'Sweet', children: [{ name: 'Honey', value: 8 }, { name: 'Sugar', children: [{ name: 'Caramel', value: 7 }, { name: 'Toffee', value: 4 }] }] }, { name: 'Nutty', children: [{ name: 'Cocoa', value: 9 }, { name: 'Almond', value: 6 }] }, { name: 'Floral', children: [{ name: 'Rose', value: 4 }, { name: 'Jasmine', value: 5 }] }]
const budget = [{ name: 'Home', children: [{ name: 'Rent', value: 1450 }, { name: 'Power', value: 160 }, { name: 'Internet', value: 60 }] }, { name: 'Food', children: [{ name: 'Groceries', value: 520 }, { name: 'Eating out', value: 240 }] }, { name: 'Travel', children: [{ name: 'Train', value: 210 }, { name: 'Trips', value: 330 }] }, { name: 'Fun', children: [{ name: 'Books', value: 60 }, { name: 'Music', value: 40 }, { name: 'Sport', value: 95 }] }]
const friends = {
  nodes: [['Ada', 'Design', 9], ['Ben', 'Design', 4], ['Cleo', 'Design', 5], ['Dev', 'Build', 10], ['Elif', 'Build', 6], ['Finn', 'Build', 4], ['Gia', 'Build', 5], ['Hugo', 'Sell', 8], ['Iris', 'Sell', 4], ['Jon', 'Sell', 3], ['Kaya', 'Build', 3], ['Leo', 'Design', 3]].map(([id, group, size]) => ({ id, group, size })),
  links: [['Ada', 'Ben'], ['Ada', 'Cleo'], ['Ada', 'Leo'], ['Ada', 'Dev'], ['Dev', 'Elif'], ['Dev', 'Finn'], ['Dev', 'Gia'], ['Dev', 'Hugo'], ['Hugo', 'Iris'], ['Hugo', 'Jon'], ['Hugo', 'Ada'], ['Elif', 'Gia'], ['Gia', 'Kaya'], ['Cleo', 'Elif'], ['Iris', 'Ben']].map(([from, to]) => ({ from, to })),
}
const cities = [['London', -0.1, 51.5, 92, 'left'], ['New York', -74, 40.7, 84, 'left'], ['Delhi', 77.2, 28.6, 71, 'right'], ['Tokyo', 139.7, 35.7, 66, 'right'], ['Sao Paulo', -46.6, -23.5, 38, 'left'], ['Sydney', 151.2, -33.9, 41, 'left'], ['Lagos', 3.4, 6.5, 33, 'left'], ['Dubai', 55.3, 25.2, 47]].map(([name, lon, lat, value, tag]) => ({ name, lon, lat, value, ...(tag ? { tag } : {}) }))
const visitors = { US: 48200, CA: 9100, MX: 7300, BR: 15800, AR: 5200, GB: 21400, FR: 13900, DE: 18700, ES: 9800, IT: 8800, PL: 5100, SE: 4300, NO: 3100, TR: 7800, EG: 4100, NG: 8600, KE: 2900, ZA: 6200, SA: 5400, IN: 39500, CN: 12200, JP: 14100, KR: 8200, ID: 11300, TH: 5600, VN: 4700, AU: 10400, NZ: 2200 }
const places = [{ from: 'London', to: 'New York' }, { from: 'London', to: 'Delhi' }, { from: 'Dubai', to: 'Sydney' }, { from: 'Delhi', to: 'Tokyo' }, { from: 'New York', to: 'Sao Paulo' }, { from: 'London', to: 'Lagos' }]
const hours = many(24, (i) => `${i % 12 || 12} ${i < 12 ? 'am' : 'pm'}`)
const busy = week.map((name, d) => ({ name, cells: many(24, (h) => to(Math.max(2, 60 * Math.exp(-((h - 12.5) ** 2) / 14) * (d > 4 ? 0.6 : 1) + 48 * Math.exp(-((h - 19) ** 2) / 6) * (d > 3 ? 1.35 : 0.8) + ((h * 7 + d * 5) % 6)))) }))
const ideas = [{ name: 'Sleep timer', x: 14, y: 82, tag: 'right' }, { name: 'Shared lists', x: 72, y: 74, tag: 'left' }, { name: 'New covers', x: 11, y: 31, tag: 'right' }, { name: 'Read aloud', x: 81, y: 90, tag: 'left' }, { name: 'Page sounds', x: 27, y: 14, tag: 'right' }, { name: 'Clubs', x: 64, y: 42, tag: 'right' }]
const homes = many(26, (i) => { const x = 35 + i * 4.6; return { name: `Home ${i + 1}`, x: to(x), y: to(90 + x * 2.4 + Math.sin(i * 2.3) * 42), group: ['Centre', 'Suburb'][i % 2] } })
const steps = [{ name: 'Visited', value: 12400 }, { name: 'Looked', value: 7300 }, { name: 'Added', value: 2900 }, { name: 'Paid', value: 1480 }]
const waves = many(15, (j) => many(15, (i) => { const d = Math.hypot(i - 7, j - 7) * 0.82; return to(40 + 46 * Math.cos(d) * Math.exp(-d / 6)) }))
const spiral = many(90, (i) => ({ x: to(Math.cos(i / 6) * (20 + i / 2.4), 1), y: to(Math.sin(i / 6) * (20 + i / 2.4), 1), z: i }))
const stars = (() => { const next = random(11); return many(66, (i) => ({ name: `Song ${i + 1}`, group: ['Calm', 'Pop', 'Dance'][i % 3], x: to(24 + (i % 3) * 26 + bell(next) * 30), y: to(70 - (i % 3) * 18 + bell(next) * 40), z: to(20 + (i % 3) * 28 + bell(next) * 34) })) })()

export const charts = [
  {
    id: 'line', name: 'Line', group: 'Over time', summary: 'How something changes. The eye follows the slope.', use: 'Time goes from left to right, and there are at least five points. For separate things with no order, use columns.',
    base: { label: 'Sales by month', labels: months, series: sales, unit: 'cash' },
    try: [['Shape', [['Straight', {}], ['Smooth', { shape: 'smooth' }], ['Steps', { shape: 'step' }]]], ['Stack', [['Off', {}], ['Add up', { stack: 'sum' }], ['Share of 100%', { stack: 'share' }]]], ['Fill', { area: true }], ['Dots', { dots: true }], ['Names at the end', { names: true }]],
    rows: [common.label, common.labels, ['series', '{ name, values, color, faint, dashed, area, shape }', 'One line each. Use null in values for a gap. faint draws a thin gray line for comparison.'], ['shape', 'straight, smooth or step', 'How points are joined.'], ['area', 'true or false', 'Fills the space under each line.'], ['stack', 'sum or share', 'Piles the series up, or makes every point add up to 100%.'], ['band', '{ name, low, high }', 'A lighter range around a line.'], ['names', 'true or false', 'Writes each name at the end of its line instead of a key.'], ['dots', 'true or false', 'A dot on every point.'], ['from', 'number', 'Where the scale starts. Zero by itself.'], ['target', '{ value, text }', 'A dashed line across.'], ['notes', '{ at, text, side }', 'A short text at one point.'], ['range', '{ name, values }', 'Lets people drag across the chart to add up that part.'], common.zoom, common.unit, common.height, common.key],
    examples: [
      { id: 'area', title: 'Area', text: 'When the amount matters as much as the change.', options: { label: 'Subscribers by month', labels: months, series: [{ name: 'Subscribers', values: [1200, 1450, 1610, 1980, 2240, 2310, 2680, 3050, 3390, 3720, 4180, 4610] }], shape: 'smooth', area: true, unit: 'short' } },
      { id: 'stacked', title: 'Stacked', text: 'How a total grows and what it is made of. Put the steadiest part first, at the bottom.', options: { label: 'Sales by month and product', labels: months, series: mix, stack: 'sum', unit: 'cash' } },
      { id: 'steps', title: 'Steps and notes', text: 'For values that stay the same until someone changes them.', options: { label: 'Price of the yearly plan', labels: months, series: [{ name: 'Yearly plan', values: [48, 48, 48, 60, 60, 60, 60, 60, 72, 72, 72, 72] }], shape: 'step', area: true, unit: 'dollars', notes: [{ at: 3, text: 'To $60' }, { at: 8, text: 'To $72' }] } },
      { id: 'forecast', title: 'Forecast with a range', text: 'What happened, what you expect, and how sure you are.', options: { label: 'Orders, with the range expected until December', labels: months, series: [{ name: 'Orders', values: [310, 340, 360, 355, 390, 420, 445, 460, null, null, null, null] }, { name: 'Expected', color: 1, dashed: true, values: [null, null, null, null, null, null, null, 460, 480, 505, 540, 580] }], band: { name: 'Range', low: [null, null, null, null, null, null, null, 460, 460, 465, 475, 485], high: [null, null, null, null, null, null, null, 460, 505, 550, 610, 680] } } },
      { id: 'gaps', title: 'Now, before and a goal', text: 'The older year stays gray, so it reads as background.', options: { label: 'Orders this year and last year, with a goal of 600', labels: months, series: [{ name: 'This year', values: [310, 340, 360, 355, 390, 420, 445, 460, 520, 560, 640, 690] }, { name: 'Last year', color: 'muted', faint: true, values: [260, 275, 290, 310, 305, 330, 350, 340, 380, 410, 470, 500] }], target: { value: 600, text: 'Goal, 600' } } },
      { id: 'zoom', title: 'Long, with a strip to zoom', text: 'Drag the window or its ends to choose the part in view.', options: { label: 'Visits a day over four months', labels: dates, series: [{ name: 'Visits', values: daily }], area: true, zoom: [55, 100] } },
    ],
    access: [pointing, 'Escape hides the readout. Home and End jump to the first and last point.'],
  },
  {
    id: 'ranks', name: 'Ranking over time', group: 'Over time', summary: 'Who leads, and when places changed.', use: 'The order matters more than the amount. Up to eight names stay readable.',
    base: { label: 'Most played songs over six weeks', labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'], series: [{ name: 'Harbor', values: [1, 1, 2, 3, 3, 4] }, { name: 'Paper sun', values: [4, 3, 1, 1, 1, 1] }, { name: 'Slow tide', values: [2, 2, 3, 2, 2, 2] }, { name: 'Glass road', values: [3, 5, 5, 4, 5, 3] }, { name: 'Night bus', values: [5, 4, 4, 5, 4, 5] }], pick: ['Paper sun', 'Harbor'] },
    try: [['Bring forward', [['Two songs', {}], ['One song', { pick: ['Paper sun'] }], ['The first four', { pick: ['Harbor', 'Paper sun', 'Slow tide', 'Glass road'] }]]]],
    rows: [common.label, common.labels, ['series', '{ name, values, color }', 'values are places. 1 is the top.'], ['pick', 'list of names', 'These get a color. The others turn gray.'], common.height], examples: [], access: [pointing],
  },
  {
    id: 'river', name: 'River', group: 'Over time', summary: 'How a mix of things swells and shrinks.', use: 'You want the shape of the whole story. For exact amounts, use stacked columns.',
    base: { label: 'Listening by kind of music', labels: months, series: [{ name: 'Pop', values: [30, 34, 42, 51, 60, 66, 62, 50, 41, 36, 33, 40] }, { name: 'Jazz', values: [18, 20, 19, 17, 16, 18, 20, 24, 30, 34, 32, 26] }, { name: 'Folk', values: [12, 14, 20, 26, 24, 18, 15, 18, 25, 28, 22, 16] }, { name: 'Choir', values: [10, 8, 7, 6, 5, 5, 6, 8, 11, 17, 34, 52] }], unit: 'hours' },
    try: [], rows: [common.label, common.labels, ['series', '{ name, values, color }', 'One layer each, up to four.'], common.unit, common.height, common.key], examples: [], access: [pointing, 'There is no scale, so give the numbers in a table too if they matter.'],
  },
  {
    id: 'candles', name: 'Candles', group: 'Over time', summary: 'Open, high, low and close for each day.', use: 'Prices that move within a day. A hollow candle closed higher, a filled one lower.',
    base: { label: 'Share price over 60 days', days: market, zoom: [40, 100] },
    try: [['Shape', [['Candles', {}], ['Bars', { shape: 'bars' }]]], ['Averages', [['None', {}], ['5 days', { average: [5] }], ['5 and 20 days', { average: [5, 20] }]]]],
    rows: [common.label, ['days', '{ name, open, high, low, close, volume }', 'One candle each. volume is optional and shows as pale columns.'], ['shape', 'candles or bars', 'Bars have a tick on the left for open and on the right for close.'], ['average', 'list of numbers', 'Lines for the average of the last days, such as [5, 20].'], common.zoom, common.unit, common.height],
    examples: [{ id: 'bars', title: 'Bars', text: 'The same numbers with less ink.', options: { label: 'Share price over 30 days', days: market.slice(0, 30).map(({ volume, ...d }) => d), shape: 'bars' } }], access: [pointing, 'Rising and falling differ in fill as well as color.'],
  },
  {
    id: 'schedule', name: 'Schedule', group: 'Over time', summary: 'What happens when, and what overlaps.', use: 'Projects, rooms and shifts. Also called a Gantt chart.',
    base: { label: 'Plan for the new shop', now: '2027-02-10', rows: [{ name: 'Design', bars: [{ name: 'Sketches', from: '2027-01-04', to: '2027-01-22', done: 100 }, { name: 'Final', from: '2027-01-25', to: '2027-02-12', done: 80 }] }, { name: 'Build', bars: [{ name: 'Pages', from: '2027-02-01', to: '2027-03-12', done: 25, color: 2 }] }, { name: 'Photos', bars: [{ name: 'Shoot', from: '2027-02-08', to: '2027-02-19', done: 20, color: 3 }] }, { name: 'Launch', bars: [{ name: 'Test', from: '2027-03-08', to: '2027-03-19', color: 4 }, { name: 'Open', from: '2027-03-22', to: '2027-03-29', color: 4 }] }] },
    try: [], rows: [common.label, ['rows', '{ name, bars }', 'One line each.'], ['bars', '{ name, from, to, done, color }', 'from and to are dates such as 2027-01-15, or numbers. done is a percent.'], ['from, to', 'date or number', 'Where the chart starts and ends.'], ['now, nowText', 'date or number, text', 'A line for today, and what it says.'], ['unit', 'name or text', 'For numbers along the bottom.']],
    examples: [{ id: 'hours', title: 'Hours', text: 'Numbers work as well as dates.', options: { label: 'Rooms booked today', unit: 'h', from: 8, to: 18, rows: [{ name: 'Oak room', bars: [{ name: 'Team', from: 9, to: 10.5 }, { name: 'Interview', from: 13, to: 15, color: 2 }] }, { name: 'Elm room', bars: [{ name: 'Workshop', from: 10, to: 14, color: 3 }] }, { name: 'Ash room', bars: [{ name: 'Call', from: 8.5, to: 9.5 }, { name: 'Review', from: 15, to: 17, color: 2 }] }] } }], access: [pointing],
  },
  {
    id: 'columns', name: 'Columns', group: 'Compare', summary: 'Amounts side by side. Always from zero.', use: 'Up to about twelve things, or time in a few steps. For long names, use rows.',
    base: { label: 'Sales by month', labels: months.slice(0, 6), series: sales.map((s) => ({ ...s, values: s.values.slice(0, 6) })), unit: 'cash' },
    try: [['Layout', [['Stacked', {}], ['Side by side', { group: true }], ['Share of 100%', { share: true }]]], ['Numbers', { numbers: true }], ['Goal line', { target: { value: 100, text: 'Goal' } }]],
    rows: [common.label, common.labels, ['series', '{ name, values, color }', 'Piled up. Values below zero go down.'], ['group', 'true or false', 'Puts the series side by side.'], ['share', 'true or false', 'Every column adds up to 100%.'], ['pick', 'number', 'Colors one column and lets the others step back. 0 is the first.'], ['numbers', 'true or false', 'Writes the total on each column.'], ['lines', '{ name, values, dashed }', 'Lines over the columns, on the same scale.'], ['target', '{ value, text }', 'A dashed line across.'], ['tight', 'true or false', 'No space between columns.'], common.zoom, common.unit, common.height, common.key],
    examples: [
      { id: 'one', title: 'One that stands out', text: 'Color the column you talk about.', options: { label: 'Minutes read by weekday. Sunday is the highest with 41.', labels: week, series: [{ name: 'Minutes read', values: [21, 18, 24, 22, 15, 34, 41] }], pick: 6, numbers: true } },
      { id: 'average', title: 'With a line', text: 'The line shows the direction when single months jump around.', options: { label: 'Orders by month with an average of three months', labels: months, series: [{ name: 'Orders', values: [310, 280, 390, 340, 420, 360, 470, 430, 520, 480, 610, 640] }], lines: [{ name: 'Average of 3 months', values: [310, 295, 327, 337, 383, 373, 417, 420, 473, 477, 537, 577] }] } },
      { id: 'zero', title: 'Above and below zero', text: 'Two things that work against each other.', options: { label: 'People who joined and left', labels: months.slice(0, 8), series: [{ name: 'Joined', values: [120, 140, 135, 160, 190, 175, 210, 230] }, { name: 'Left', values: [-60, -72, -88, -70, -95, -110, -84, -90] }], lines: [{ name: 'Difference', values: [60, 68, 47, 90, 95, 65, 126, 140] }] } },
      { id: 'long', title: 'Many columns, with zoom', text: 'The strip keeps the whole period in sight.', options: { label: 'Visits a day', labels: dates, series: [{ name: 'Visits', values: daily }], zoom: [70, 100] } },
    ],
    access: [pointing],
  },
  {
    id: 'rows', name: 'Rows', group: 'Compare', summary: 'A ranking with room for long names.', use: 'More than six things, or names that do not fit under a column. Sort by size.',
    base: { label: 'Sales by country', rows: [{ name: 'United States', value: 48200 }, { name: 'India', value: 39500 }, { name: 'United Kingdom', value: 21400 }, { name: 'Germany', value: 18700 }, { name: 'Brazil', value: 15800 }], unit: 'dollars' },
    try: [['Unit', [['Dollars', {}], ['Euros', { unit: 'euros' }], ['Rupees', { unit: 'rupees' }], ['Short', { unit: 'short' }]]]],
    rows: [['rows', '{ name, value, note, target, color }', 'One bar each. target draws a line where the value should be.'], ['parts', 'list of numbers', 'In a row, instead of value: cuts the bar in pieces.'], ['names', 'list of text', 'The names of the parts.'], ['share', 'true or false', 'With parts: every bar is 100% wide.'], ['max', 'number', 'What a full bar means.'], common.unit, common.key],
    examples: [
      { id: 'goals', title: 'Results against a goal', text: 'The dark line is the goal. A second color marks what went past it.', options: { rows: [{ name: 'Rent', value: 1450, target: 1500 }, { name: 'Food', value: 760, target: 700, color: 2 }, { name: 'Travel', value: 540, target: 600 }], unit: 'dollars' } },
      { id: 'parts', title: 'In parts', text: 'How each total is made up.', options: { names: ['Happy', 'Fine', 'Unhappy'], rows: [{ name: 'Delivery', parts: [62, 27, 11] }, { name: 'Quality', parts: [74, 20, 6] }, { name: 'Price', parts: [38, 41, 21] }], share: true, unit: 'answers' } },
      { id: 'both-ways', title: 'Both ways from zero', text: 'Change, better and worse.', options: { rows: [{ name: 'Audiobooks', value: 34 }, { name: 'Novels', value: 12 }, { name: 'Magazines', value: -8 }, { name: 'Newspapers', value: -21 }], unit: 'percent' } },
    ],
    access: ['The names and numbers are real text, so nothing is hidden behind pointing.'],
  },
  {
    id: 'dots', name: 'Before and after', group: 'Compare', summary: 'Two values per row and the distance between them.', use: 'One change, many groups. The open dot is before.',
    base: { label: 'Share of people who finish, before and after', names: ['Before', 'After'], rows: [{ name: 'Sign up', a: 48, b: 71 }, { name: 'First order', a: 22, b: 35 }, { name: 'Invite', a: 14, b: 12 }, { name: 'Come back', a: 31, b: 52 }], unit: 'percent', to: 100 },
    try: [], rows: [common.label, ['rows', '{ name, a, b }', 'The two values.'], ['names', '[text, text]', 'What a and b are called.'], ['from, to', 'number', 'Where the scale starts and ends.'], common.unit], examples: [], access: [pointing],
  },
  {
    id: 'waterfall', name: 'Waterfall', group: 'Compare', summary: 'How one total became another, step by step.', use: 'Money in and out between two dates.',
    base: { label: 'Cash from January to March', steps: [{ name: 'January', value: 820, total: true }, { name: 'Sales', value: 460 }, { name: 'Refunds', value: -60 }, { name: 'Wages', value: -310 }, { name: 'Rent', value: -90 }, { name: 'Grant', value: 150 }, { name: 'March', total: true }], unit: 'dollars' },
    try: [], rows: [common.label, ['steps', '{ name, value, total }', 'Each change. total: true draws the sum so far from zero.'], common.unit, common.height], examples: [], access: [pointing],
  },
  {
    id: 'polar', name: 'Round columns', group: 'Compare', summary: 'Columns that go around a circle.', use: 'Things that repeat, such as months, hours or directions. For exact reading, straight columns are better.',
    base: { label: 'Rain by month', labels: months, series: [{ name: 'Rain', values: [82, 64, 58, 44, 38, 30, 26, 34, 52, 78, 91, 95] }], unit: 'mm' },
    try: [['Shape', [['Outward', {}], ['Bent rows', { shape: 'along', labels: months.slice(0, 6), series: [{ name: 'Rain', values: [82, 64, 58, 44, 38, 30] }] }]]]],
    rows: [common.label, common.labels, ['series', '{ name, values, color }', 'Piled up outward.'], ['shape', 'around or along', 'Columns that point outward, or rows bent round.'], ['max', 'number', 'What a full column means.'], common.unit],
    examples: [{ id: 'stacked', title: 'Stacked', text: 'Where the wind comes from, and how strong.', options: { label: 'Wind by direction', labels: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'], series: [{ name: 'Light', values: [12, 8, 6, 5, 9, 16, 21, 14] }, { name: 'Fresh', values: [6, 3, 2, 2, 5, 12, 17, 9] }, { name: 'Strong', values: [2, 1, 0, 0, 2, 6, 9, 4] }], unit: 'days' } }], access: [pointing],
  },
  {
    id: 'pictures', name: 'Pictures', group: 'Compare', summary: 'Icons to count, instead of bars.', use: 'Small numbers for a wide audience.',
    base: { label: 'Books read this year', icon: 'book', rows: [{ name: 'Ines', value: 9 }, { name: 'Tomas', value: 6 }, { name: 'Priya', value: 12 }], unit: 'books', each: 1 },
    try: [['Icon', [['Book', {}], ['Person', { icon: 'person' }], ['Star', { icon: 'star' }], ['Heart', { icon: 'heart' }], ['House', { icon: 'house' }], ['Leaf', { icon: 'leaf' }], ['Bolt', { icon: 'bolt' }]]]],
    rows: [common.label, ['rows', '{ name, value, icon, color }', 'One line each.'], ['icon', 'name or path', 'person, book, drop, leaf, star, heart, house, bolt, or the path of a 24 by 24 icon.'], ['each', 'number', 'What one picture stands for.'], ['shape', 'fill', 'One picture per row that fills up.'], ['max', 'number', 'With fill: what a full picture means.'], common.unit],
    examples: [{ id: 'fill', title: 'Filling up', text: 'How full something is.', options: { label: 'Water left in each tank', shape: 'fill', icon: 'drop', unit: 'percent', rows: [{ name: 'Garden', value: 72 }, { name: 'House', value: 45 }, { name: 'Pool', value: 18, color: 2 }] } }], access: [pointing],
  },
  {
    id: 'radar', name: 'Radar', group: 'Compare', summary: 'The shape of one or two things over several marks.', use: 'Five to eight marks on the same scale. With three or more shapes, use rows.',
    base: { label: 'How two phones score, out of 100', axes: ['Camera', 'Battery', 'Screen', 'Speed', 'Weight', 'Price'], series: [{ name: 'Phone A', values: [88, 62, 91, 84, 58, 45] }, { name: 'Phone B', values: [64, 90, 72, 66, 81, 86] }] },
    try: [['Web', [['Straight', {}], ['Round', { shape: 'circle' }]]]],
    rows: [common.label, ['axes', 'list of text', 'The marks.'], ['series', '{ name, values, color }', 'One shape each.'], ['max', 'number', 'The end of every axis. 100 by itself.'], ['shape', 'circle', 'A round web.'], common.unit, common.key], examples: [], access: ['Give the scores in a table too. The label should say the main finding.'],
  },
  {
    id: 'parallel', name: 'Many scales', group: 'Compare', summary: 'One line per thing, across several scales.', use: 'Choosing between many options with many numbers each.',
    base: { label: 'Cars compared', axes: [{ name: 'Price', unit: 'cash', flip: true }, { name: 'Range', unit: 'km' }, { name: 'Seats' }, { name: 'Boot', unit: 'l' }, { name: 'Charge time', unit: 'min', flip: true }], rows: [['Lark', 'Small', [24000, 310, 4, 260, 42]], ['Wren', 'Small', [27500, 390, 5, 310, 34]], ['Finch', 'Small', [21900, 260, 4, 210, 48]], ['Heron', 'Large', [46000, 520, 5, 540, 27]], ['Crane', 'Large', [52000, 480, 7, 620, 30]], ['Swan', 'Large', [61000, 610, 5, 580, 22]]].map(([name, group, values]) => ({ name, group, values })) },
    try: [], rows: [common.label, ['axes', '{ name, unit, from, to, flip }', 'One scale each. flip puts low values at the top.'], ['rows', '{ name, values, group, color }', 'One line each. group sets the color.'], common.height, common.key], examples: [], access: ['Point at a line, or use the arrow keys, to bring it forward and read all its values.'],
  },
  {
    id: 'ring', name: 'Ring and pie', group: 'Parts of a whole', summary: 'Two to four parts of one total.', use: 'The parts add up to 100% and differ clearly. With more parts, use rows.',
    base: { label: 'Visitors by device', parts: [{ name: 'Phone', value: 6100 }, { name: 'Laptop', value: 2900 }, { name: 'Tablet', value: 1000 }], big: '61%', small: 'on a phone', unit: 'short' },
    try: [['Shape', [['Ring', {}], ['Half ring', { shape: 'half' }], ['Pie', { shape: 'pie', big: null, small: null }]]]],
    rows: [common.label, ['parts', '{ name, value, color }', 'Up to four.'], ['shape', 'ring, half or pie', 'The outline.'], ['inner', '{ name, value, of }', 'A second ring inside. of is the name of a part.'], ['big, small', 'text', 'What stands in the middle.'], common.unit, common.key],
    examples: [{ id: 'inner', title: 'Two rings', text: 'The inner ring shows new and returning people for each device.', options: { label: 'Visitors by device, new and returning', parts: [{ name: 'Phone', value: 6100 }, { name: 'Laptop', value: 2900 }, { name: 'Tablet', value: 1000 }], inner: [{ name: 'Phone, new', value: 4300, of: 'Phone' }, { name: 'Phone, returning', value: 1800, of: 'Phone' }, { name: 'Laptop, new', value: 1100, of: 'Laptop' }, { name: 'Laptop, returning', value: 1800, of: 'Laptop' }, { name: 'Tablet, new', value: 700, of: 'Tablet' }, { name: 'Tablet, returning', value: 300, of: 'Tablet' }], unit: 'short' } }], access: [pointing],
  },
  {
    id: 'rose', name: 'Rose', group: 'Parts of a whole', summary: 'Slices with the same angle and a different reach.', use: 'Values around a cycle, when the look matters. Also called a Nightingale chart.',
    base: { label: 'Orders by weekday', parts: week.map((name, i) => ({ name, value: [120, 98, 134, 156, 210, 264, 188][i] })), unit: 'orders' },
    try: [], rows: [common.label, ['parts', '{ name, value, color }', 'One slice each. The area shows the value.'], common.unit], examples: [{ id: 'four', title: 'Four parts', text: 'Each part gets its own color.', options: { label: 'Sales by region', parts: short.map((name, i) => ({ name, value: [420, 310, 520, 180][i] })), unit: 'dollars' } }], access: [pointing],
  },
  {
    id: 'treemap', name: 'Boxes', group: 'Parts of a whole', summary: 'Many parts of one total, by area.', use: 'More than six parts, where the large ones matter most. Also called a treemap.',
    base: { label: 'Spending in a month', items: budget, unit: 'dollars' },
    try: [['Data', [['In groups', {}], ['One level', { items: budget.flatMap((g) => g.children).sort((a, b) => b.value - a.value) }]]]],
    rows: [common.label, ['items', '{ name, value, children, color }', 'Boxes. With children, boxes in boxes.'], common.unit, common.height], examples: [], access: [pointing, 'Small boxes hide their text. The readout still names them.'],
  },
  {
    id: 'sunburst', name: 'Sunburst', group: 'Parts of a whole', summary: 'Parts, and the parts of those parts, as rings.', use: 'Up to three levels that all add up. The middle is the start.',
    base: { label: 'Flavors by family', items: menu, unit: 'notes' },
    try: [], rows: [common.label, ['items', '{ name, value, children, color }', 'Give a value at the outer end. The inner rings add up by themselves.'], ['big, small', 'text', 'What stands in the middle.'], common.unit], examples: [{ id: 'middle', title: 'With a total', text: 'Two levels leave room in the middle.', options: { label: 'Spending in a month', items: budget, big: '$3,165', small: 'in March', unit: 'dollars' } }], access: [pointing],
  },
  {
    id: 'circles', name: 'Circles', group: 'Parts of a whole', summary: 'Parts as circles, packed close.', use: 'A friendly overview. Areas are hard to compare, so keep the exact numbers near.',
    base: { label: 'Words people use in reviews', items: [['Easy', 64], ['Fast', 48], ['Pretty', 36], ['Fair', 27], ['Clear', 25], ['Calm', 19], ['Slow', 14], ['Loud', 9], ['Small', 8], ['Odd', 5]].map(([name, value]) => ({ name, value })), unit: 'times' },
    try: [['Data', [['One level', {}], ['In groups', { items: budget, unit: 'dollars' }]]]], rows: [common.label, ['items', '{ name, value, children, color }', 'With children, circles in circles.'], common.unit, common.key], examples: [], access: [pointing],
  },
  {
    id: 'seats', name: 'Seats', group: 'Parts of a whole', summary: 'One dot per seat, in a half circle.', use: 'Votes and councils, where each seat counts.',
    base: { label: 'Seats in the town council', parts: [{ name: 'Green list', value: 18 }, { name: 'Town first', value: 27 }, { name: 'Free voters', value: 9 }, { name: 'New ideas', value: 13 }], big: '67', small: 'seats' },
    try: [['Rows', [['By itself', {}], ['Three', { lanes: 3 }], ['Five', { lanes: 5 }]]]], rows: [common.label, ['parts', '{ name, value, color }', 'value is the number of seats.'], ['lanes', 'number', 'How many rows of seats.'], ['big, small', 'text', 'What stands in the middle.']], examples: [], access: [pointing],
  },
  {
    id: 'rings', name: 'Progress rings', group: 'One number', summary: 'Two or three goals that each end at 100%.', use: 'Goals side by side. They are not parts of one total.',
    base: { label: 'Goals this week', rows: [{ name: 'Move', value: 82 }, { name: 'Read', value: 61 }, { name: 'Sleep', value: 94 }] },
    try: [], rows: [common.label, ['rows', '{ name, value, color }', 'value is a percent. Up to three.'], ['big, small', 'text', 'What stands in the middle.'], common.key], examples: [], access: [pointing],
  },
  {
    id: 'gauge', name: 'Gauge', group: 'One number', summary: 'One number between two ends.', use: 'A value with a known limit, that people check often.',
    base: { label: '72% of the storage is used', value: 72, small: 'of storage used' },
    try: [['Shape', [['Line', {}], ['Ticks', { shape: 'ticks' }], ['Needle', { shape: 'needle' }]]], ['Goal', { goal: 85 }], ['Zones', { zones: [{ to: 60, color: 'success' }, { to: 85, color: 'warning' }, { to: 100, color: 'danger' }] }]],
    rows: [common.label, ['value, max', 'number', 'The value, and what full means. 100 by itself.'], ['shape', 'line, ticks or needle', 'How the value is drawn.'], ['goal', 'number', 'A short dark line.'], ['zones', '{ to, color }', 'Colors along the way. The value takes the color of its zone.'], ['small', 'text', 'A line under the number.'], ['color', 'color', 'For a gauge without zones.'], common.unit],
    examples: [{ id: 'speed', title: 'Needle with zones', text: 'Like the dial in a car.', options: { label: '96 kilometers an hour', value: 96, max: 200, unit: 'km/h', shape: 'needle', zones: [{ to: 80, color: 'success' }, { to: 130, color: 'warning' }, { to: 200, color: 'danger' }] } }], access: ['The label should say the value and what it means.'],
  },
  {
    id: 'spark', name: 'Small charts', group: 'One number', summary: 'A chart the size of a word.', use: 'Inside a table, or beside a large number.',
    base: { label: 'Rising over twelve weeks', values: [12, 14, 13, 17, 16, 20, 19, 23, 22, 27, 26, 31] },
    try: [['Shape', [['Line', {}], ['Columns', { shape: 'columns' }], ['Streak', { shape: 'streak', values: [1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1] }]]], ['Fill', { area: true }]],
    rows: [common.label, ['values', 'list of numbers', 'For a streak: 1 for yes, 0 for no.'], ['shape', 'line, columns or streak', 'What it looks like.'], ['area', 'true or false', 'Fills the space under a line.'], ['live', 'true or false', 'With columns: the last one is strong, the others pale.'], ['color', 'color', '1 to 4, a word such as success, or any CSS color.']], examples: [], access: ['It is an image to a screen reader, so the label is all people get. Say the direction.'],
  },
  {
    id: 'scatter', name: 'Dots', group: 'Spread', summary: 'Whether two measures go together.', use: 'Two numbers per thing. A third can be the size.',
    base: { label: 'Homes by size and price', points: homes, x: { name: 'Size', unit: 'm²', from: 0 }, y: { name: 'Price', unit: 'cash' } },
    try: [['Trend', [['None', {}], ['Line', { trend: 'line' }], ['Curve', { trend: 'curve' }]]]],
    rows: [common.label, ['points', '{ name, x, y, size, group, color, tag }', 'size makes bubbles. group sets the color. tag: right or left writes the name beside the dot.'], ['x, y', '{ name, unit, from, to }', 'The two scales.'], ['trend', 'line or curve', 'The best fit through all points.'], ['split', '{ x, y, names }', 'Cuts the field in four and names each part.'], common.height, common.key],
    examples: [
      { id: 'bubbles', title: 'Bubbles', text: 'Size adds a third number. Name only the few you talk about.', options: { label: 'Countries by income and life span', points: [['Norland', 62, 82, 14, 'North', 'left'], ['Esterra', 41, 79, 46, 'North'], ['Vale', 28, 74, 30, 'South'], ['Marisol', 19, 71, 88, 'South', 'right'], ['Kesh', 11, 64, 120, 'East', 'right'], ['Orrin', 34, 77, 62, 'East'], ['Tamar', 7, 58, 40, 'South'], ['Lune', 53, 81, 9, 'North']].map(([name, x, y, size, group, tag]) => ({ name, x, y, size, group, ...(tag ? { tag } : {}) })), x: { name: 'Income', unit: 'cash', to: 80 }, y: { name: 'Years', from: 50, to: 90 } } },
      { id: 'four-fields', title: 'Four fields', text: 'Turns two measures into a decision.', options: { label: 'Ideas by work and by how much people want them', points: ideas, x: { name: 'Work', to: 100 }, y: { name: 'Wanted', to: 100 }, split: { x: 50, y: 50, names: ['Do first', 'Plan well', 'Maybe', 'Skip'] } } },
    ], access: [pointing],
  },
  {
    id: 'hexbin', name: 'Hexagons', group: 'Spread', summary: 'Where hundreds of dots pile up.', use: 'So many points that dots would hide each other.',
    base: { label: 'Customers by age and spending', points: swarm, x: { name: 'Age', to: 100 }, y: { name: 'Spending', unit: 'dollars', to: 100 }, size: 18 },
    try: [['Hexagons', [['Medium', {}], ['Large', { size: 11 }], ['Small', { size: 28 }]]]], rows: [common.label, ['points', '{ x, y }', 'As many as you like.'], ['x, y', '{ name, unit, from, to }', 'The two scales.'], ['size', 'number', 'How many hexagons fit across.'], common.height], examples: [], access: [pointing],
  },
  {
    id: 'histogram', name: 'Histogram', group: 'Spread', summary: 'How often each range of values comes up.', use: 'A list of raw numbers, to see what is normal.',
    base: { label: 'Heights of 90 people', name: 'People', values: heights, bins: 10, unit: 'cm' },
    try: [['Ranges', [['About 10', {}], ['About 5', { bins: 5 }], ['About 20', { bins: 20 }]]]], rows: [common.label, ['values', 'list of numbers', 'The raw numbers. The chart counts them.'], ['bins', 'number', 'About how many ranges.'], ['name', 'text', 'What is counted.'], common.unit, common.height], examples: [], access: [pointing],
  },
  {
    id: 'boxes', name: 'Box plot', group: 'Spread', summary: 'The middle, the usual range and the exceptions.', use: 'Comparing how values spread in a few groups. Half of all values are inside the box.',
    base: { label: 'Delivery time by shop', rows: [{ name: 'North', values: [...spread(3, 32, 26), 68] }, { name: 'South', values: spread(9, 41, 40) }, { name: 'East', values: [...spread(14, 27, 18), 55, 59] }, { name: 'West', values: spread(20, 36, 30) }], unit: 'minutes', scaleUnit: 'number', from: 0 },
    try: [], rows: [common.label, ['rows', '{ name, values, color }', 'Raw numbers. The chart works out the box, and dots for what lies far away.'], ['rows', '{ name, low, q1, middle, q3, high, far }', 'Or the finished numbers, if you have them.'], ['from', 'number', 'Where the scale starts.'], common.unit, common.height], examples: [], access: [pointing],
  },
  {
    id: 'errors', name: 'Ranges', group: 'Spread', summary: 'A value, and how sure you are of it.', use: 'Results of tests and surveys. Also called error bars.',
    base: { label: 'Rating by version, with the likely range', rows: [{ name: 'Version A', value: 62, low: 57, high: 67 }, { name: 'Version B', value: 71, low: 64, high: 78 }, { name: 'Version C', value: 66, low: 63, high: 69 }, { name: 'Version D', value: 79, low: 74, high: 84 }] },
    try: [['Columns', { bars: true }]], rows: [common.label, ['rows', '{ name, value, low, high, color }', 'One each.'], ['bars', 'true or false', 'Columns from zero instead of dots.'], ['from', 'number', 'With dots: where the scale starts.'], common.unit, common.height], examples: [], access: [pointing],
  },
  {
    id: 'wind', name: 'Arrows', group: 'Spread', summary: 'Direction and strength on a field.', use: 'Wind, water, and movement on a pitch.',
    base: { label: 'Wind over the bay', arrows: many(84, (i) => { const [x, y] = [(i % 12) + 0.5, Math.floor(i / 12) + 0.5]; return { x, y, angle: to(90 + Math.sin(x / 2.6) * 55 - (y - 3.5) * 14), value: to(6 + 9 * Math.abs(Math.cos((x - 3) / 3.6)) + y * 0.8, 1) } }), x: { name: 'East', unit: 'km', from: 0, to: 12 }, y: { name: 'North', unit: 'km', from: 0, to: 7 }, unit: 'knots' },
    try: [], rows: [common.label, ['arrows', '{ x, y, angle, value }', 'angle 0 points up, 90 to the right. value sets the length and color.'], ['x, y', '{ name, unit, from, to }', 'The two scales.'], common.unit, common.height], examples: [], access: [pointing],
  },
  {
    id: 'heat', name: 'Heat map', group: 'Grids', summary: 'A table where color shows the high numbers.', use: 'A large grid, when the pattern matters more than each value.',
    base: { label: 'Visitors by weekday and hour', rows: busy, columns: hours, every: 4, word: 'visitors' },
    try: [['Data', [['Week and hour', {}], ['With numbers', { rows: [['Novels', [38, 52, 66, 71]], ['Mystery', [41, 58, 63, 54]], ['True stories', [22, 35, 49, 60]], ['Comics', [74, 51, 28, 12]]].map(([name, cells]) => ({ name, cells })), columns: ['Under 25', '25 to 34', '35 to 49', '50 and up'], numbers: true, unit: 'percent', word: 'like them', first: '5.5rem', every: 1 }]]]],
    rows: [common.label, ['rows', '{ name, note, cells }', 'cells are numbers. null leaves an empty place.'], ['columns', 'list of text', 'The names of the columns.'], ['numbers', 'true or false', 'Writes the values in. Best up to eight columns.'], ['every', 'number', 'Shows every nth column name.'], ['word', 'text', 'What is counted, for the readout.'], ['first', 'CSS size', 'Width of the first column.'], common.unit], examples: [], access: [pointing],
  },
  {
    id: 'calendar', name: 'Calendar', group: 'Grids', summary: 'One square a day, for months or a year.', use: 'Habits, weekends and holidays at once.',
    base: { label: 'Steps per day in half a year', start: '2027-01-01', values: (() => { const next = random(77); return many(181, (i) => to(3 + next() * 8 + ((i + 4) % 7 > 4 ? 5 : 0) + i / 40)) })(), unit: 'thousand', word: 'steps' },
    try: [], rows: [common.label, ['start, values', 'date, list of numbers', 'The first day, and one value per day.'], ['days', '{ date, value }', 'Or each day with its date.'], ['word', 'text', 'What is counted, for the readout.'], common.unit], examples: [], access: [pointing],
  },
  {
    id: 'matrix', name: 'Matrix', group: 'Grids', summary: 'How strongly things go together, from -1 to 1.', use: 'Comparing every measure with every other one.',
    base: { label: 'What goes together in a café', names: ['Sun', 'Ice cream', 'Coffee', 'Soup', 'Tips'], values: [[1, 0.8, -0.3, -0.7, 0.4], [0.8, 1, -0.2, -0.6, 0.5], [-0.3, -0.2, 1, 0.4, 0.1], [-0.7, -0.6, 0.4, 1, -0.2], [0.4, 0.5, 0.1, -0.2, 1]] },
    try: [['Shape', [['Boxes', {}], ['Dots', { shape: 'dots' }]]], ['Half', { half: true }]], rows: [common.label, ['names', 'list of text', 'The measures.'], ['values', 'grid of numbers', 'From -1 to 1. values[row][column].'], ['shape', 'boxes or dots', 'With dots, the size shows the strength.'], ['half', 'true or false', 'Leaves out the repeated half.'], ['first', 'CSS size', 'Width of the first column.']], examples: [], access: [pointing, 'Boxes hold the number, so color is never the only sign.'],
  },
  {
    id: 'clock', name: 'Round heat map', group: 'Grids', summary: 'A heat map bent into a circle.', use: 'Hours of the day or months of the year, where the end meets the start.',
    base: { label: 'Visitors by hour, one ring per day', rows: busy, columns: hours, every: 3, word: 'visitors' },
    try: [], rows: [common.label, ['rows', '{ name, cells }', 'Rings, from the inside out.'], ['columns', 'list of text', 'Around the circle.'], ['every', 'number', 'Shows every nth name.'], ['big, small', 'text', 'What stands in the middle.'], common.unit], examples: [], access: [pointing],
  },
  {
    id: 'funnel', name: 'Funnel', group: 'Flows and links', summary: 'How many are left after each step.', use: 'Steps that people do in order. The largest drop is where to look first.',
    base: { label: 'Visitors at each step', steps, unit: 'short' },
    try: [['Shape', [['Across', {}], ['Down', { shape: 'down' }]]]], rows: [common.label, ['steps', '{ name, value }', 'Each smaller than the one before.'], ['shape', 'across or down', 'The direction.'], common.unit], examples: [], access: [pointing],
  },
  {
    id: 'flow', name: 'Flow', group: 'Flows and links', summary: 'Where things come from and where they end up.', use: 'Money, energy or people that split and join. Also called a Sankey chart.',
    base: { label: 'Where energy comes from and goes', links: [['Sun', 'Power', 42], ['Wind', 'Power', 36], ['Gas', 'Power', 18], ['Gas', 'Heat', 30], ['Power', 'Homes', 44], ['Power', 'Industry', 34], ['Power', 'Trains', 18], ['Heat', 'Homes', 22], ['Heat', 'Industry', 8]].map(([from, to, value]) => ({ from, to, value })), unit: 'GWh', height: '20rem' },
    try: [], rows: [common.label, ['links', '{ from, to, value }', 'One ribbon each. The columns follow from the links.'], ['colors', '{ name: color }', 'Colors for the first column.'], ['columns', '[[{ id, name, value, color }]]', 'Or set the columns and their order yourself.'], common.unit, common.height], examples: [], access: [pointing],
  },
  {
    id: 'chord', name: 'Chord', group: 'Flows and links', summary: 'Who gives how much to whom, both ways.', use: 'Three to six groups that trade with each other.',
    base: { label: 'Trips between four districts', names: ['Harbor', 'Old town', 'Hills', 'Campus'], values: [[20, 85, 32, 46], [92, 38, 54, 61], [28, 60, 12, 22], [40, 71, 18, 30]], unit: 'trips' },
    try: [], rows: [common.label, ['names', 'list of text', 'The groups.'], ['values', 'grid of numbers', 'values[from][to].'], ['colors', 'list of colors', 'One per group.'], common.unit], examples: [], access: [pointing],
  },
  {
    id: 'network', name: 'Network', group: 'Flows and links', summary: 'Things and the links between them.', use: 'Up to about 40 things. Drag one to pull it free.',
    base: { label: 'Who works with whom', ...friends },
    try: [['Shape', [['Free', {}], ['Circle', { shape: 'circle' }]]]], rows: [common.label, ['nodes', '{ id, name, group, size, note, color }', 'group sets the color, size the circle.'], ['links', '{ from, to, value }', 'By id. value sets the thickness.'], ['shape', 'free or circle', 'Finds its own shape, or a ring in the order of the groups.'], ['names', 'true or false', 'Shows the names.'], common.key], examples: [], access: ['The arrow keys go from one to the next, and show what it links to.', 'Dragging only changes the picture. Nothing depends on it.'],
  },
  {
    id: 'tree', name: 'Tree', group: 'Flows and links', summary: 'What belongs to what.', use: 'Teams, folders and family trees.',
    base: { label: 'Teams in the studio', root: company },
    try: [['Direction', [['To the right', {}], ['Down', { shape: 'down' }], ['Round', { shape: 'round' }]]], ['Square corners', { lines: 'corners' }]], rows: [common.label, ['root', '{ name, note, value, children }', 'The start of the tree.'], ['shape', 'right, down or round', 'The direction it grows.'], ['lines', 'curves or corners', 'How the branches bend. Not for round.'], common.unit], examples: [], access: [pointing, 'A wide tree scrolls sideways on a phone.'],
  },
  {
    id: 'flame', name: 'Flame', group: 'Flows and links', summary: 'What a total is spent on, layer under layer.', use: 'Time in a program, or in any task with parts. The width is the amount.',
    base: { label: 'Where the build time goes', root: files, unit: 'ms' },
    try: [], rows: [common.label, ['root', '{ name, value, children }', 'Each part needs its own value. The parts can add up to less than the whole.'], common.unit], examples: [], access: [pointing],
  },
  {
    id: 'map', name: 'Map', group: 'Maps', maps: true, summary: 'Countries by color, places as dots, routes as arcs.', use: 'The place itself matters. For a plain ranking, use rows.',
    base: { label: 'Visitors by country', values: visitors, unit: 'short' },
    try: [['Region', [['World', {}], ['Europe', { region: 'europe' }], ['Asia', { region: 'asia' }], ['Africa', { region: 'africa' }], ['South America', { region: 'south america' }]]]],
    rows: [common.label, ['values', '{ code: number }', 'By two-letter code such as IN, or by name.'], ['points', '{ name, lon, lat, value, tag, color }', 'Dots. value sets the size.'], ['routes', '{ from, to, value }', 'By the name of a point, or as [lon, lat].'], ['region', 'name or [west, south, east, north]', 'world, europe, asia, africa, north america, south america, oceania.'], common.unit],
    examples: [{ id: 'places', title: 'Places and routes', text: 'Arcs bend the way a plane flies.', options: { label: 'Flights between eight cities', points: cities, routes: places, unit: 'flights' } }], access: [pointing, 'Put the numbers in a table too. Small countries are hard to point at.'],
    note: 'Borders come from Natural Earth, which draws them as they are controlled on the ground. Some countries require another drawing by law, so check before you publish a map there.',
  },
  {
    id: 'globe', name: 'Globe', group: 'Maps', maps: true, summary: 'The same map on a ball you can turn.', use: 'A first impression. To compare countries, use the flat map.',
    base: { label: 'Flights between eight cities', points: cities, routes: places, turn: 5, tilt: 25, unit: 'flights' },
    try: [['Shows', [['Routes', {}], ['Columns', { bars: true, routes: null }], ['Countries', { values: visitors, points: null, routes: null, unit: 'short' }]]]],
    rows: [common.label, ['values, points, routes', 'as on the map', 'The same data as the flat map.'], ['bars', 'true or false', 'Points as columns that stand on the ground.'], ['turn, tilt', 'degrees', 'The longitude and latitude in the middle.'], common.unit], examples: [], access: [turning, 'Half of the world is always hidden, so give the data in a table too.'],
  },
  {
    id: 'blocks', name: '3D columns', group: 'With depth', summary: 'Columns on a floor, by two groups.', use: 'A show piece. Front columns hide the ones behind, so a heat map reads better.',
    base: { label: 'Orders by weekday and part of the day', across: week, back: ['Night', 'Evening', 'Noon', 'Morning'], values: [[8, 6, 9, 12, 34, 48, 30], [32, 28, 35, 41, 66, 82, 54], [44, 47, 42, 50, 58, 71, 76], [22, 25, 21, 24, 28, 38, 45]], unit: 'orders', scaleUnit: 'number' },
    try: [['Color', [['1', {}], ['2', { color: 2 }], ['3', { color: 3 }], ['4', { color: 4 }]]]], rows: [common.label, ['across, back', 'lists of text', 'Names along the two edges.'], ['values', 'grid of numbers', 'values[back][across].'], ['turn, tilt', 'degrees', 'Where you look from.'], ['color', 'color', '1 to 4, a word, or any CSS color.'], common.unit], examples: [], access: [turning],
  },
  {
    id: 'cloud', name: '3D dots', group: 'With depth', summary: 'Three measures at once, or a path in space.', use: 'Groups that only separate in three measures. Turn it to see them.',
    base: { label: 'Songs by tempo, voice and energy', points: stars, x: { name: 'Tempo' }, y: { name: 'Voice' }, z: { name: 'Energy' } },
    try: [['Data', [['Dots', {}], ['A path', { points: spiral, line: true, z: { name: 'Time', unit: 's' }, x: { name: 'East' }, y: { name: 'North' } }]]]], rows: [common.label, ['points', '{ name, x, y, z, group, color }', 'One dot each.'], ['x, y, z', '{ name, unit, from, to }', 'The three scales.'], ['line', 'true or false', 'Joins the points in order.'], ['turn, tilt', 'degrees', 'Where you look from.'], common.key], examples: [], access: [turning],
  },
  {
    id: 'surface', name: '3D surface', group: 'With depth', summary: 'A sheet that rises with the value.', use: 'Terrain, and formulas with two inputs.',
    base: { label: 'A wave in a pool', values: waves, x: { name: 'Across' }, y: { name: 'Back' } },
    try: [], rows: [common.label, ['values', 'grid of numbers', 'values[back][across]. 10 to 30 on each side works well.'], ['x, y', '{ name, names }', 'names writes text along the edge.'], ['turn, tilt', 'degrees', 'Where you look from.'], common.unit], examples: [], access: [turning],
  },
]
