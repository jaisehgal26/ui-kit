/* Tern Couriers, 13:20 on a Tuesday. The map is 1200 by 800, and a route is a list of corners on it. */
export const now = 13.33
export const depot = [540, 430]
export const roads = { down: [120, 260, 400, 540, 700, 860, 1010, 1120], across: [90, 200, 310, 430, 560, 690] }
export const at = (points, share) => {
  const parts = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]))
  let left = Math.max(0, Math.min(1, share)) * parts.reduce((a, b) => a + b, 0)
  for (const [i, long] of parts.entries()) {
    if (left <= long) { const s = left / long; return [points[i][0] + (points[i + 1][0] - points[i][0]) * s, points[i][1] + (points[i + 1][1] - points[i][1]) * s] }
    left -= long
  }
  return points.at(-1)
}
/* done of all stops. late is in minutes, back is when the van should return. */
export const vans = [
  { id: 1, driver: 'Maya Orr', area: 'Old Harbor', done: 14, all: 22, late: 0, start: 7.5, back: 16.25, next: '18 Quay Street', eta: '13:26', route: [[540, 430], [400, 430], [400, 560], [260, 560], [260, 690], [120, 690], [120, 560], [120, 430], [260, 430], [260, 310], [400, 310], [540, 310]] },
  { id: 2, driver: 'Teo Lund', area: 'North Hill', done: 11, all: 24, late: 25, start: 7.75, back: 17.1, next: '4 Beacon Rise', eta: '13:48', route: [[540, 430], [540, 200], [400, 200], [400, 90], [260, 90], [120, 90], [120, 200], [260, 200], [260, 310], [120, 310]] },
  { id: 3, driver: 'Ana Pires', area: 'Market Quarter', done: 19, all: 26, late: 0, start: 7.25, back: 15.5, next: 'Rowe and Sons, 71 High Street', eta: '13:22', route: [[540, 430], [700, 430], [700, 310], [860, 310], [860, 200], [700, 200], [700, 90], [860, 90], [1010, 90], [1010, 200]] },
  { id: 4, driver: 'Jonah Pell', area: 'Eastfield', done: 13, all: 21, late: 8, start: 8, back: 16.5, next: '205 Mill Lane', eta: '13:35', route: [[540, 430], [700, 430], [860, 430], [1010, 430], [1010, 310], [1120, 310], [1120, 430], [1120, 560], [1010, 560], [860, 560], [860, 430]] },
  { id: 5, driver: 'Ruby Cho', area: 'South Bank', done: 16, all: 20, late: 0, start: 7.5, back: 15, next: 'Fern Dental, 9 Weir Road', eta: '13:31', route: [[540, 430], [540, 560], [540, 690], [700, 690], [700, 560], [860, 560], [860, 690], [1010, 690], [1120, 690]] },
  { id: 6, driver: 'Nils Aker', area: 'Airport', done: 5, all: 9, late: 0, start: 9, back: 15.75, next: 'Cargo gate B', eta: '13:52', route: [[540, 430], [540, 310], [700, 310], [860, 310], [1010, 310], [1010, 200], [1120, 200], [1120, 90]] },
]
export const parcels = { done: vans.reduce((n, v) => n + v.done, 0), all: vans.reduce((n, v) => n + v.all, 0) }

/* What is left in van 4, from the doors to the front. size is how much of the load bay a parcel takes. */
export const load = [
  { stop: 14, name: '205 Mill Lane', who: 'H. Barlow', size: 2, window: '13:00 to 14:00' },
  { stop: 15, name: '211 Mill Lane', who: 'Eastfield Nursery', size: 3, window: '13:00 to 15:00' },
  { stop: 16, name: '6 Tanner Court', who: 'S. Okafor', size: 1, window: '13:00 to 15:00' },
  { stop: 17, name: '40 Station Road', who: 'Bright Bikes', size: 4, window: 'before 15:00', note: 'Needs two people' },
  { stop: 18, name: '52 Station Road', who: 'L. Marin', size: 1, window: '14:00 to 16:00' },
  { stop: 19, name: '3 Orchard Way', who: 'P. Dunne', size: 2, window: '14:00 to 16:00', note: 'Leave with neighbor at 5' },
  { stop: 20, name: '19 Orchard Way', who: 'Kite Studio', size: 3, window: 'before 16:00' },
  { stop: 21, name: '88 Ring Road', who: 'M. Haas', size: 2, window: '15:00 to 17:00' },
]
export const hours = { labels: ['8', '9', '10', '11', '12', '13'], values: [1, 3, 3, 2, 3, 1] }
