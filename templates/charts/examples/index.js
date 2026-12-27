/*
  Every chart on the Charts pages.
  { id, name, use, wide, items, table, chart }
  use:   when to pick this one
  items: the key, if there is more than one series
  chart: draws it. bare leaves out the scale, for the small previews.
*/
import { area } from './area'
import { bar } from './bar'
import { combined } from './combined'
import { flow } from './flow'
import { gauge } from './gauge'
import { heat } from './heat'
import { line } from './line'
import { round } from './round'
import { scatter } from './scatter'
import { small } from './small'

export const examples = { line, area, bar, combined, round, gauge, scatter, heat, flow, small }
