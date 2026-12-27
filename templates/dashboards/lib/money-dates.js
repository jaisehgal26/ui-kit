/* When a goal is reached, counted from March 2027. */
export const arrival = (have, want, month) => {
  if (have >= want) return 'You made it'
  if (!month) return 'Not moving'
  const months = Math.ceil((want - have) / month)
  if (months > 120) return 'More than ten years'
  return `Full in ${new Date(Date.UTC(2027, 2 + months, 1)).toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })}`
}
