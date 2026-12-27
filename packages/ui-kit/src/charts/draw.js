/*
  draw('line', { labels: ['Mon', 'Tue'], series: [{ name: 'Visits', values: [3, 5] }] })
  gives back the chart as HTML. No page needed, so it works on a server too.
*/
import * as links from './links.js'
import * as scaled from './scaled.js'
import * as shapes from './shapes.js'
import * as space from './space.js'
import { el } from './text.js'

export const charts = {
  line: scaled.lines, river: scaled.river, ranks: scaled.ranks, columns: scaled.columns, histogram: scaled.histogram, waterfall: scaled.waterfall, candles: scaled.candles,
  boxes: scaled.boxes, errors: scaled.errors, scatter: scaled.scatter, hexbin: scaled.hexbin, wind: scaled.wind, schedule: scaled.schedule,
  rows: shapes.rows, dots: shapes.dots, pictures: shapes.pictures, ring: shapes.ring, rings: shapes.rings, rose: shapes.rose, polar: shapes.polar,
  treemap: shapes.boxesIn, sunburst: shapes.sunburst, circles: shapes.circles, seats: shapes.seats, gauge: shapes.gauge, radar: shapes.radar, parallel: shapes.parallel,
  heat: shapes.heat, matrix: shapes.matrix, calendar: shapes.calendar, clock: shapes.clock, funnel: shapes.funnel, spark: shapes.spark,
  flow: links.flows, network: links.network, chord: links.chord, tree: links.tree, flame: links.flame,
  blocks: space.blocks, cloud: space.cloud, surface: space.surface,
}

export const draw = (type, options = {}) => {
  if (!Object.hasOwn(charts, type)) throw new Error(type === 'map' || type === 'globe' ? `Import '@jaisehgal26/ui-kit/maps.js' to draw a ${type}` : `There is no chart called ${type}`)
  return String(charts[type](options))
}
/* Charts that change while you use them keep their data on the page. */
export const keeps = (type, options) => ['globe', 'blocks', 'cloud', 'surface'].includes(type) || Boolean(options.zoom)

/* The whole element, ready to put in a page */
export const chart = (type, options = {}) => { const inside = draw(type, options); return `${String(el('div', { class: 'chart', 'data-chart': type, 'data-options': keeps(type, options) && JSON.stringify(options) })).slice(0, -6)}${inside}</div>` }
