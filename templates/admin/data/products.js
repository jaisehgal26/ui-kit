/* sold = pieces sold in the last 4 weeks, low = when to order more, coming = pieces on their way */
export const products = [
  { id: 'canvas-bag', name: 'Canvas bag', category: 'Bags', price: 48, cost: 17, stock: 6, low: 20, coming: 120, sold: 214, sku: 'BAG-01', variants: ['Sand', 'Olive', 'Ink'], about: 'A heavy canvas bag with an inside pocket and handles long enough for a shoulder.' },
  { id: 'linen-shirt', name: 'Linen shirt', category: 'Clothing', price: 64, cost: 24, stock: 88, low: 30, coming: 0, sold: 186, sku: 'SHI-01', variants: ['S', 'M', 'L', 'XL'], about: 'Washed linen from a mill near Lisbon. Loose, and better after a year.' },
  { id: 'stoneware-mug', name: 'Stoneware mug', category: 'Home', price: 22, cost: 7, stock: 143, low: 40, coming: 0, sold: 171, sku: 'MUG-01', variants: ['Plum', 'Moss'], about: 'Thrown by hand and glazed twice. Holds a proper amount of coffee.' },
  { id: 'wool-cap', name: 'Wool cap', category: 'Clothing', price: 28, cost: 9, stock: 52, low: 25, coming: 0, sold: 97, sku: 'CAP-01', variants: ['Moss', 'Coal'], about: 'Soft ribbed wool that keeps its shape in a pocket.' },
  { id: 'market-tote', name: 'Market tote', category: 'Bags', price: 36, cost: 12, stock: 74, low: 30, coming: 0, sold: 88, sku: 'BAG-02', variants: ['Harbor blue'], about: 'Lighter than the canvas bag. Folds flat.' },
  { id: 'soy-candle', name: 'Soy candle', category: 'Home', price: 26, cost: 8, stock: 14, low: 20, coming: 60, sold: 81, sku: 'CAN-01', variants: ['Cedar', 'Fig'], about: 'Burns for about 40 hours. The jar is worth keeping.' },
  { id: 'work-shirt', name: 'Work shirt', category: 'Clothing', price: 78, cost: 31, stock: 41, low: 15, coming: 0, sold: 63, sku: 'SHI-02', variants: ['S', 'M', 'L'], about: 'Dense cotton twill with two chest pockets.' },
  { id: 'notebook', name: 'Cloth notebook', category: 'Paper', price: 18, cost: 5, stock: 206, low: 50, coming: 0, sold: 59, sku: 'NOT-01', variants: ['Lined', 'Plain'], about: '160 pages that lie flat, with a gold elastic.' },
  { id: 'espresso-cup', name: 'Espresso cup', category: 'Home', price: 16, cost: 5, stock: 9, low: 24, coming: 0, sold: 44, sku: 'MUG-02', variants: ['Moss'], about: 'The small brother of the stoneware mug.' },
  { id: 'rust-cap', name: 'Rain cap', category: 'Clothing', price: 34, cost: 12, stock: 0, low: 15, coming: 40, sold: 31, sku: 'CAP-02', variants: ['Rust'], about: 'Waxed on the outside, wool on the inside.' },
]
export const productOf = (id) => products.find((product) => product.id === id)

export const stockState = ({ stock, low }) => (stock === 0 ? ['Sold out', 'danger'] : stock < low ? ['Low', 'warning'] : ['In stock', 'success'])

export const categories = [
  { name: 'Bags', text: 'For the shop, the market and the train.', live: true },
  { name: 'Clothing', text: 'Shirts and caps in natural fabrics.', live: true },
  { name: 'Home', text: 'Things for the table and the shelf.', live: true },
  { name: 'Paper', text: 'Notebooks and cards.', live: true },
  { name: 'Gifts', text: 'Sets that are ready to give.', live: false },
]
