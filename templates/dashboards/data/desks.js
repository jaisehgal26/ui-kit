/* The six dashboards. theme and mode are what each one starts with. */
export const desks = [
  { id: 'clinic', name: 'Larch Street Practice', kind: 'Clinic', theme: 'peacock', text: 'Who is waiting, which room is free, and the lab results that need a doctor.', pages: [['Today', '/clinic'], ['Results', '/clinic/results'], ['Record', '/clinic/patient']] },
  { id: 'hotel', name: 'Hotel Aurelio', kind: 'Hotel', theme: 'wine', text: 'Every window is a room. Check a guest in and the light goes on.', pages: [['Tonight', '/hotel'], ['Stays', '/hotel/stays'], ['Rooms', '/hotel/rooms']] },
  { id: 'fleet', name: 'Tern Couriers', kind: 'Delivery fleet', theme: 'onyx', mode: 'dark', text: 'Six vans on the map, how late they are, and what is still in the back.', pages: [['Map', '/fleet'], ['Routes', '/fleet/routes'], ['Van', '/fleet/van']] },
  { id: 'money', name: 'Payday', kind: 'Personal finance', theme: 'emerald', text: 'One number: what you can spend a day until the next pay.', pages: [['Month', '/money'], ['Spending', '/money/spending'], ['Goals', '/money/goals']] },
  { id: 'school', name: 'Fernhill School', kind: 'School', theme: 'amethyst', text: 'Take the register on the seating plan, then marks and the week.', pages: [['Register', '/school'], ['Marks', '/school/marks'], ['Week', '/school/week']] },
  { id: 'energy', name: 'Halden House', kind: 'Energy use', theme: 'royal', text: 'A day as a dial: what the roof makes, what the house takes.', pages: [['Today', '/energy'], ['Devices', '/energy/devices'], ['Year', '/energy/year']] },
]
export const deskOf = (id) => desks.find((desk) => desk.id === id)
