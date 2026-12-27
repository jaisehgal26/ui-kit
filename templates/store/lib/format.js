const whole = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const exact = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
export const money = (value) => (Number.isInteger(value) ? whole : exact).format(value)
export const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`
export const priceOf = (product, size) => product.sizes?.find(([name]) => name === size)?.[1] ?? product.price
export const liters = (n) => `${Math.round(n * 10) / 10} ${n === 1 ? 'liter' : 'liters'}`
