import { base, costs, devices, made } from '../data/energy.js'
import { all, clock, on, one, say, toast } from './tools.js'

/* ---- The dial ---- */
on('input', '[data-dial]', (input) => {
  const i = Number(input.value)
  one('[data-hand]').setAttribute('transform', `rotate(${(i / 48) * 360 + 3.75} 300 300)`)
  say('[data-dial-time]', clock(i / 2))
  say('[data-dial-made]', made[i].toFixed(1))
  say('[data-dial-used]', base[i].toFixed(1))
  input.setAttribute('aria-valuetext', `${clock(i / 2)}, ${made[i].toFixed(1)} kilowatts made, ${base[i].toFixed(1)} used`)
})

/* ---- Devices ---- */
const inputs = () => all('[data-start]')
const money = (n) => `$${n.toFixed(2)}`
const draw = () => {
  const starts = inputs().map((input) => Number(input.value))
  const list = costs(starts)
  all('[data-device]').forEach((row, i) => {
    const time = `${clock(starts[i])} to ${clock(starts[i] + devices[i].long)}`
    say('[data-device-time]', time, row)
    say('[data-device-sun]', Math.round(list[i].sun * 100), row)
    say('[data-device-cost]', money(list[i].cost), row)
    one('[data-start]', row).setAttribute('aria-valuetext', `${time}, ${money(list[i].cost)}`)
  })
  say('[data-device-total]', money(list.reduce((sum, device) => sum + device.cost, 0)))
}
on('input', '[data-start]', draw)
on('click', '[data-cheapest]', () => {
  const before = inputs().map((input) => input.value)
  const starts = before.map(Number)
  const sum = (list) => costs(list).reduce((all, device) => all + device.cost, 0)
  const old = sum(starts)
  /* Try every start for one device at a time, until nothing gets cheaper. */
  for (let round = 0; round < 4; round++) {
    devices.forEach((device, d) => {
      for (let h = 0; h <= 24 - device.long; h += 0.5) {
        const next = starts.with(d, h)
        if (sum(next) < sum(starts) - 0.0001) starts[d] = h
      }
    })
  }
  const set = (values) => { inputs().forEach((input, i) => { input.value = values[i] }); draw() }
  set(starts)
  const saved = old - sum(starts)
  toast(saved > 0.004 ? `${money(saved)} saved` : 'These are already the cheapest times', { color: 'success', action: saved > 0.004 ? { label: 'Undo', onClick: () => set(before) } : undefined })
})
/* Your turn: send the times to your devices. */
on('click', '[data-save-times]', () => toast('Times saved for tomorrow', { color: 'success' }))
