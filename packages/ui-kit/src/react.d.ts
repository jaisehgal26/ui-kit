import type { CSSProperties, ReactElement } from 'react'

export interface ChartProps {
  /** The kind of chart, such as 'line' or 'donut'. */
  type: string
  className?: string
  style?: CSSProperties
  id?: string
  /** Options for this kind, listed on its page under Charts. */
  [option: string]: unknown
}
export function Chart(props: ChartProps): ReactElement
