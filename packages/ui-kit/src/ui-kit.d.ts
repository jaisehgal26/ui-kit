export type Color = 'primary' | 'secondary' | 'accent' | 'neutral' | 'info' | 'success' | 'warning' | 'danger'

/** Shows a message in the corner. Returns a function that closes it. */
export function toast(message: string, options?: {
  color?: Color | ''
  action?: { label: string; onClick?: () => void }
  /** Milliseconds, or 0 to stay until closed. */
  duration?: number
}): () => void

/** Throws confetti from an element, or from the middle of the window. */
export function confetti(from?: Element | null, options?: { count?: number }): void

/** Spins every wheel in a .wheels element, to random words or to the values you give, one for each wheel. */
export function spin(wheels: Element | null, values?: (string | number)[]): void
