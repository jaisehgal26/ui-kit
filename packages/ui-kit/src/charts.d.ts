/** What each chart takes is listed on its page under Charts. */
export type ChartOptions = Record<string, unknown>

/** The HTML inside the chart element. */
export function draw(type: string, options?: ChartOptions): string
/** The HTML with the chart element around it. */
export function chart(type: string, options?: ChartOptions): string
/** Draws a chart again with other options. */
export function setChart(element: HTMLElement, options: ChartOptions): void
export const units: Record<string, (value: number) => string>
