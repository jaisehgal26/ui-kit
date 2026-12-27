/* The company, the menu and the chart families. */
export const store = { name: 'Nightstand', about: 'The numbers behind a reading app.' }
export const me = { name: 'Noor Haddad', email: 'noor@nightstand.example' }

export const dashboards = [['/', 'Sales', 'coin'], ['/traffic', 'Traffic', 'globe'], ['/reading', 'Reading', 'book'], ['/finance', 'Finance', 'bank']]
export const tools = [['/charts', 'All charts', 'chart'], ['/make', 'Make a chart', 'plus']]

export const families = [
  ['line', 'Lines', 'Use a line for something that changes over time. The eye follows the slope.'],
  ['area', 'Areas', 'Use an area when the amount matters as much as the change, or to show what a total is made of.'],
  ['bar', 'Columns and rows', 'Use columns to compare amounts. Start them at zero, always.'],
  ['combined', 'Results and goals', 'Use these to set a result against a plan, an average or a limit.'],
  ['round', 'Parts of a whole', 'Use a ring for two to four parts of one total. With more parts, use rows.'],
  ['gauge', 'Gauges and radars', 'Use a gauge for one number with a known end. Use a radar to compare the shape of two things.'],
  ['scatter', 'Dots', 'Use dots to see whether two measures go together, and what stands apart.'],
  ['heat', 'Heat maps', 'Use color for a large grid of numbers, when the pattern matters more than each value.'],
  ['flow', 'Flows', 'Use a flow to show where people or money go, step by step.'],
  ['small', 'Small charts', 'Use these inside a table, beside a number, or many at once.'],
]
