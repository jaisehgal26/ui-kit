/* Adds the map and globe charts. Kept apart, because the outlines of the world are 56 KB. */
import { charts } from './charts/draw.js'
import { globe, map } from './charts/maps.js'

Object.assign(charts, { map, globe })
export { regions } from './charts/maps.js'
