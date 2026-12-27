const money2 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const money0 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const whole = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 })

export const money = (n) => money2.format(n)
export const dollars = (n) => money0.format(n)
export const number = (n) => whole.format(n)
export const percent = (n) => `${Math.abs(n * 100).toFixed(1)}%`
export const sum = (list) => list.reduce((total, n) => total + n, 0)
export const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const initials = (name) => name.split(' ').filter((word) => /^[A-Z]/.test(word)).map((word) => word[0]).slice(0, 2).join('')
export const plural = (n, one, many = `${one}s`) => `${number(n)} ${n === 1 ? one : many}`
