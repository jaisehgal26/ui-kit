/*
  <Chart type="line" labels={['Mon', 'Tue']} series={[{ name: 'Visits', values: [3, 5] }]} />
  Draws on the server and in the browser. Import charts.js once in the browser for the readouts.
*/
import { createElement } from 'react'
import { draw, keeps } from './charts/draw.js'

export function Chart({ type, className, style, id, ...options }) {
  return createElement('div', { id, style, className: `chart${className ? ` ${className}` : ''}`, 'data-chart': type, 'data-options': keeps(type, options) ? JSON.stringify(options) : undefined, dangerouslySetInnerHTML: { __html: draw(type, options) } })
}
