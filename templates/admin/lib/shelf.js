/* How full a shelf looks. One picture stands for two days of selling, so a product that runs out looks empty. */
export const places = 12
export const shelf = ({ stock, sold, coming }) => {
  const perDay = sold / 28
  const here = stock > 0 ? Math.min(places, Math.max(1, Math.round(stock / perDay / 2))) : 0
  return { here, coming: Math.min(places - here, Math.round(coming / perDay / 2)) }
}
export const lasts = ({ stock, sold }) => {
  const days = Math.floor(stock / (sold / 28))
  return stock <= 0 ? 'None left' : days < 1 ? 'Under a day' : days > 60 ? '2 months or more' : `${days} ${days === 1 ? 'day' : 'days'}`
}
