export const shop = {
  name: 'Harbor Goods',
  about: 'Bags and things for the house, made on an island and sent by ferry.',
  email: 'hello@harborgoods.example',
  phone: '555 0142',
  address: ['Quay 4', 'Skerry Island'],
  /* Orders over this many dollars go out for free. */
  freeFrom: 100,
}

export const deliveries = [
  { id: 'ferry', name: 'Ferry and post', text: '3 to 5 days', price: 8, days: 4, free: true },
  { id: 'fast', name: 'First boat', text: 'Tomorrow before noon', price: 18, days: 1 },
  { id: 'pickup', name: 'Pick it up yourself', text: 'Quay 4, from 9 am tomorrow', price: 0, days: 1 },
]

/* Codes for the bag. Your turn: check them on your server too, because anyone can read this file. */
export const codes = { HARBOR10: 10 }

/* The bag on a first visit, so the pages have something to show. Make this [] before you open. */
export const firstBag = [
  { id: 'weekender', color: 'Harbor blue', size: '', count: 1 },
  { id: 'steel-flask', color: 'Rust', size: '', count: 1 },
  { id: 'tea-towel', color: 'Sun', size: 'One', count: 2 },
]
export const firstSaved = ['storm-lantern', 'rope-mat', 'stoneware-bowl']

/* What the bag on the front page can be filled with */
export const packable = ['wool-blanket', 'steel-flask', 'enamel-mug', 'log-book', 'storm-lantern', 'wash-bag', 'tea-towel', 'coffee-pot']
export const packed = ['log-book', 'steel-flask', 'tea-towel']
export const packableBags = ['dock-tote', 'weekender', 'rolltop-backpack', 'net-bag']

/* Pictures in the lookbook. Each thing: product, color, left and bottom in percent, width in percent. */
export const looks = [
  { id: 'ferry', title: 'Friday, the 4:30 ferry', text: 'Everything for two nights, and it still closes.', things: [['weekender', 'Rust', 34, 13, 27], ['harbor-umbrella', 'Sun', 64, 14, 23], ['steel-flask', 'Harbor blue', 21, 13, 15], ['log-book', 'Ink', 10, 13, 13]] },
  { id: 'cabin', title: 'Saturday, nobody gets up', text: 'One pot, two mugs, and the good bowl.', things: [['coffee-pot', 'Harbor blue', 13, 25, 19], ['enamel-mug', 'Rust', 33, 25, 11], ['enamel-mug', 'Chalk', 43, 25, 11], ['stoneware-bowl', 'Sun', 55, 25, 16], ['oak-board', 'Oak', 76, 25, 17]] },
  { id: 'beach', title: 'Sunday, until it gets dark', text: 'A blanket that likes damp sand and a light that likes wind.', things: [['wool-blanket', 'Harbor blue', 14, 9, 26], ['storm-lantern', 'Sun', 43, 14, 17], ['net-bag', 'Rust', 63, 8, 25]] },
]

export const orders = [
  { number: 20418, placed: 'March 15, 2027', state: 'On the ferry', step: 2, arrives: 'Friday, March 19', lines: [['dock-tote', 'Rust', '', 1], ['enamel-mug', 'Chalk', 'Set of four', 1]], delivery: 0 },
  { number: 19877, placed: 'January 9, 2027', state: 'Delivered', step: 4, arrives: 'January 13', lines: [['wool-blanket', 'Moss', 'Double', 1]], delivery: 0 },
  { number: 18202, placed: 'October 2, 2026', state: 'Delivered', step: 4, arrives: 'October 6', lines: [['tin-candle', 'Rust', '', 2], ['log-book', 'Ink', '', 1]], delivery: 8 },
]
export const stages = ['Order received', 'Packed on the quay', 'On the ferry', 'With the courier', 'At your door']

export const me = { name: 'Alma Reyes', email: 'alma@example.com', phone: '555 0188', since: 'October 2026' }
export const addresses = [
  { name: 'Home', lines: ['Alma Reyes', '18 Linden Street', 'Portland, 04101'], first: true },
  { name: 'The cabin', lines: ['Alma Reyes', '3 Pine Track', 'Bar Harbor, 04609'] },
]

export const questions = [
  ['delivery', 'When will my order arrive?', 'Orders placed before 4 pm go on the 4:30 ferry the same day. From the mainland it takes 3 to 5 days, or one day with First boat.'],
  ['cost', 'What does delivery cost?', '8 dollars, and nothing from 100 dollars up. First boat costs 18 dollars. Picking up on the quay is free.'],
  ['returns', 'Can I send something back?', 'Yes, for 60 days, used or not. Print the label from your order, and we refund you when the box is back on the island.'],
  ['mending', 'Something broke. What now?', 'Send it to us. We mend what we sold, for the cost of the parts, for as long as you own it.'],
  ['change', 'Can I change my order?', 'Until it is packed, yes. Write to us with your order number.'],
  ['gift', 'Can you send it as a gift?', 'Yes. Add a note at checkout. We leave out the price and write your note by hand.'],
]
