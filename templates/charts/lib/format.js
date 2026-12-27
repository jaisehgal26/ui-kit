/* Charts take the name of a unit, such as "dollars". The list is in ui-kit/charts/text.js. */
import { show, sum, units } from '../ui-kit/charts/text.js'

export { show, sum, units }
export const { number, dollars, cash, short } = units
export const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const change = (now, before) => { const p = (now / before - 1) * 100; return `${Math.abs(p).toFixed(1)}% ${p >= 0 ? 'more' : 'less'}` }
export const day = (date) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
