export const customers = [
  { id: 'ines-duarte', name: 'Ines Duarte', email: 'ines@example.com', city: 'Lisbon, Portugal', since: 'May 2024', orders: 14, spent: 1286, last: 'Today', groups: ['Regulars'], color: 'primary', note: 'Prefers paper packaging. Always orders two of everything.' },
  { id: 'tomas-novak', name: 'Tomas Novak', email: 'tomas@example.com', city: 'Prague, Czechia', since: 'January 2027', orders: 2, spent: 176, last: 'Today', groups: ['New'], color: 'info' },
  { id: 'priya-raman', name: 'Priya Raman', email: 'priya@example.com', city: 'Leeds, United Kingdom', since: 'August 2025', orders: 6, spent: 518, last: 'Today', groups: ['Regulars'], color: 'warning' },
  { id: 'oak-and-ash', name: 'Oak and Ash', email: 'orders@oakandash.example', city: 'Ghent, Belgium', since: 'March 2025', orders: 21, spent: 9840, last: 'Today', groups: ['Trade', 'Regulars'], color: 'success', note: 'Invoice at the end of the month. Delivery through the back door.' },
  { id: 'samuel-osei', name: 'Samuel Osei', email: 'samuel@example.com', city: 'Accra, Ghana', since: 'November 2025', orders: 4, spent: 352, last: 'Today', groups: [], color: 'accent' },
  { id: 'lena-fischer', name: 'Lena Fischer', email: 'lena@example.com', city: 'Hamburg, Germany', since: 'February 2024', orders: 18, spent: 1642, last: 'Today', groups: ['Regulars'], color: 'primary' },
  { id: 'marco-bianchi', name: 'Marco Bianchi', email: 'marco@example.com', city: 'Turin, Italy', since: 'March 2027', orders: 1, spent: 82, last: 'Today', groups: ['New'], color: 'info' },
  { id: 'the-corner-room', name: 'The Corner Room', email: 'hello@cornerroom.example', city: 'Porto, Portugal', since: 'June 2025', orders: 12, spent: 5210, last: 'Yesterday', groups: ['Trade'], color: 'success' },
  { id: 'hana-suzuki', name: 'Hana Suzuki', email: 'hana@example.com', city: 'Osaka, Japan', since: 'October 2025', orders: 5, spent: 468, last: 'Yesterday', groups: [], color: 'warning' },
  { id: 'ella-murphy', name: 'Ella Murphy', email: 'ella@example.com', city: 'Cork, Ireland', since: 'December 2024', orders: 9, spent: 801, last: 'Yesterday', groups: ['Regulars'], color: 'accent' },
]
export const customerOf = (id) => customers.find((customer) => customer.id === id)

export const groups = [
  { name: 'Regulars', rule: 'Five orders or more', offer: 'Free delivery', color: 'primary' },
  { name: 'New', rule: 'First order in the last 90 days', offer: '10% off the next order', color: 'info' },
  { name: 'Trade', rule: 'Added by hand', offer: 'Trade prices, pay in 30 days', color: 'success' },
]

export const conversations = [
  { id: 'tomas', customer: 'tomas-novak', time: '1:14 pm', unread: true, order: 4829, messages: [
    ['them', 'Hello! I ordered a canvas bag this morning. Could I still change the color to olive?', '1:09 pm'],
    ['them', 'If it is already packed, no problem at all.', '1:14 pm'],
  ] },
  { id: 'priya', customer: 'priya-raman', time: '12:50 pm', unread: true, order: 4811, messages: [
    ['them', 'The shirt is lovely but a size too big. What do I need to do to send it back?', '12:31 pm'],
    ['me', 'Sorry about that. I can send you a label, or swap it for an M. Which would you like?', '12:40 pm'],
    ['them', 'A refund, please. I will order the M once I have measured properly.', '12:50 pm'],
  ] },
  { id: 'oak', customer: 'oak-and-ash', time: 'Yesterday', order: 4826, messages: [
    ['them', 'Can we add six more mugs to this week\u2019s order?', 'Yesterday, 3:20 pm'],
    ['me', 'Done. They will be in the same box.', 'Yesterday, 3:42 pm'],
    ['them', 'Perfect, thank you.', 'Yesterday, 3:43 pm'],
  ] },
  { id: 'ella', customer: 'ella-murphy', time: 'Tuesday', order: 4813, messages: [
    ['them', 'My candle arrived, and the jar has already been promised to my sister.', 'Tuesday, 9:12 am'],
    ['me', 'We love to hear that. She has good taste.', 'Tuesday, 9:30 am'],
  ] },
]
