import { sum } from '@/lib/format'
import { customerOf } from './people'
import { productOf } from './products'

/* number, customer, shop, day, time in hours, status, lines, extras */
const rows = [
  [4833, 'marco-bianchi', 'web', 'Today', 14.1, 'To pack', [['wool-cap', 'Moss', 1], ['canvas-bag', 'Sand', 1]]],
  [4832, 'lena-fischer', 'web', 'Today', 13.7, 'To pack', [['linen-shirt', 'M', 1], ['soy-candle', 'Fig', 2]], { express: true }],
  [4831, 'samuel-osei', 'web', 'Today', 13.2, 'To pack', [['work-shirt', 'L', 1]]],
  [4830, 'ines-duarte', 'web', 'Today', 12.6, 'To pack', [['stoneware-mug', 'Plum', 2], ['notebook', 'Plain', 2]], { note: 'No plastic, please. A handwritten card would be lovely: \u201CFor the new kitchen\u201D.' }],
  [4829, 'tomas-novak', 'web', 'Today', 11.8, 'To pack', [['canvas-bag', 'Ink', 1]]],
  [4828, 'priya-raman', 'harbor', 'Today', 11.4, 'To pack', [['notebook', 'Lined', 3], ['espresso-cup', 'Moss', 2]]],
  [4827, 'lena-fischer', 'harbor', 'Today', 10.9, 'Packing', [['market-tote', 'Harbor blue', 1], ['wool-cap', 'Coal', 1]], { packer: 'aisha' }],
  [4826, 'oak-and-ash', 'trade', 'Today', 10.2, 'Packing', [['stoneware-mug', 'Moss', 18], ['soy-candle', 'Cedar', 6]], { packer: 'carlos' }],
  [4825, 'samuel-osei', 'web', 'Today', 9.8, 'Packing', [['linen-shirt', 'L', 2]], { packer: 'aisha', express: true }],
  [4824, 'ines-duarte', 'web', 'Today', 9.4, 'Ready', [['linen-shirt', 'S', 2]], { packer: 'jonas' }],
  [4823, 'marco-bianchi', 'harbor', 'Today', 9.1, 'Ready', [['espresso-cup', 'Moss', 2]], { packer: 'aisha' }],
  [4822, 'priya-raman', 'web', 'Today', 8.6, 'Ready', [['market-tote', 'Harbor blue', 1], ['notebook', 'Lined', 1]], { packer: 'aisha' }],
  [4821, 'tomas-novak', 'web', 'Today', 8.3, 'Collected', [['linen-shirt', 'M', 1], ['wool-cap', 'Moss', 1]], { packer: 'jonas' }],
  [4820, 'lena-fischer', 'harbor', 'Today', 8.1, 'Collected', [['stoneware-mug', 'Plum', 4]], { packer: 'jonas' }],
  [4819, 'the-corner-room', 'trade', 'Yesterday', 16.4, 'Collected', [['canvas-bag', 'Olive', 12], ['notebook', 'Plain', 20]], { packer: 'carlos' }],
  [4818, 'hana-suzuki', 'web', 'Yesterday', 15.1, 'Collected', [['work-shirt', 'M', 1], ['wool-cap', 'Coal', 1]], { packer: 'aisha' }],
  [4817, 'ella-murphy', 'web', 'Yesterday', 13.5, 'Collected', [['soy-candle', 'Cedar', 1], ['notebook', 'Lined', 1]], { packer: 'aisha' }],
  [4816, 'ines-duarte', 'harbor', 'Yesterday', 11.2, 'Collected', [['market-tote', 'Harbor blue', 2]], { packer: 'jonas' }],
  [4813, 'ella-murphy', 'web', 'March 15', 10.5, 'Delivered', [['soy-candle', 'Fig', 1]], { packer: 'aisha' }],
  [4811, 'priya-raman', 'web', 'March 12', 14.4, 'Delivered', [['linen-shirt', 'L', 1]], { packer: 'carlos' }],
  [4806, 'hana-suzuki', 'web', 'March 10', 9.9, 'Refunded', [['espresso-cup', 'Moss', 4]], { packer: 'aisha' }],
  [4798, 'samuel-osei', 'market', 'March 7', 11.6, 'Delivered', [['canvas-bag', 'Sand', 1], ['stoneware-mug', 'Moss', 2]], { packer: 'jonas' }],
]

export const clock = (hours) => {
  const h = Math.floor(hours)
  const m = Math.round((hours - h) * 60)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`
}

export const orders = rows.map(([number, customer, shop, day, hour, status, items, extra = {}]) => {
  const lines = items.map(([id, variant, count]) => ({ product: productOf(id), variant, count, total: productOf(id).price * count }))
  const goods = sum(lines.map((line) => line.total))
  const delivery = shop === 'web' && goods < 100 ? 6 : 0
  return { number, customer: customerOf(customer), shop, day, hour, time: clock(hour), status, lines, pieces: sum(lines.map((line) => line.count)), goods, delivery, total: goods + delivery, ...extra }
})
export const orderOf = (number) => orders.find((order) => order.number === Number(number))
export const today = orders.filter((order) => order.day === 'Today')

export const statusColor = { 'To pack': 'warning', Packing: 'info', Ready: 'primary', Collected: 'success', Delivered: 'success', Refunded: 'neutral' }

export const returns = [
  { id: 'R-118', order: 4811, product: 'linen-shirt', reason: 'Too big', state: 'Waiting', asked: '10 min ago', refund: 64 },
  { id: 'R-117', order: 4818, product: 'wool-cap', reason: 'Changed my mind', state: 'Waiting', asked: '3 hr ago', refund: 28 },
  { id: 'R-116', order: 4798, product: 'canvas-bag', reason: 'Arrived damaged', state: 'On its way back', asked: 'Tuesday', refund: 48 },
  { id: 'R-114', order: 4806, product: 'espresso-cup', reason: 'Arrived damaged', state: 'Refunded', asked: 'March 11', refund: 64 },
]
export const returnReasons = [['Too big', 14], ['Too small', 9], ['Changed my mind', 7], ['Arrived damaged', 4], ['Not as shown', 2]]
