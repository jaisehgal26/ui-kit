/* Turns the events of a sound into shapes: time to the right, pitch upward. 100 units are one second. */
import { seeded } from '../data/sounds.js'

const low = 45, high = 12000, tall = 400
const heightOf = (hertz) => tall - (Math.log(hertz / low) / Math.log(high / low)) * tall
const pitchAt = (pitch, x) => {
  const i = Math.max(1, pitch.findIndex(([at]) => at >= x))
  const [[a, from], [b, to]] = [pitch[i - 1], pitch[i]]
  return from * (to / from) ** ((x - a) / (b - a || 1))
}
export const loudAt = ({ long, attack = Math.min(0.02, long * 0.15), ring }, x) => Math.min(1, (x * long + 0.004) / attack) * (ring ? Math.exp(-4.5 * x) : Math.min(1, ((1 - x) * long) / 0.05))
const n = (value) => Math.round(value * 10) / 10

/* A tone is a ribbon that is as thick as it is loud. */
const ribbon = (event, times = 1, part = 1) => {
  const steps = event.pitch.length > 2 || event.ring || event.attack > 0.2 ? 22 : 6
  const most = event.ring ? 14 : Math.max(2.5, event.long * 20) /* a short note stays longer than it is thick */
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const x = i / steps
    return [(event.at + x * event.long) * 100, heightOf(Math.min(high, pitchAt(event.pitch, x) * times)), 1 + Math.min(most, 13) * event.loud * part * loudAt(event, x)]
  })
  const side = (sign) => points.map(([x, y, half], i) => {
    const [a, b] = [points[Math.max(0, i - 1)], points[Math.min(steps, i + 1)]]
    const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return `${n(x - (sign * half * (b[1] - a[1])) / long)} ${n(y + (sign * half * (b[0] - a[0])) / long)}`
  })
  return `M${side(-1).join('L')}L${side(1).reverse().join('L')}Z`
}
/* Noise is a cloud of short dashes. */
const cloud = (event, seed) => {
  const next = seeded(seed * 97 + 5)
  const many = Math.max(4, Math.min(620, Math.round(event.long ** 0.65 * event.loud * Math.log2(event.high / event.low) * 100)))
  let path = ''
  for (let i = 0; i < many; i++) {
    const x = next(), y = next(), keep = next()
    if (keep > loudAt(event, x) + 0.05) continue
    path += `M${n((event.at + x * event.long) * 100)} ${n(heightOf(event.low * (event.high / event.low) ** y))}h${n(2 + 5 * keep)}`
  }
  return path
}
export const drawingOf = ({ events, length }) => {
  const paths = { tone: '', noise: '', toneMark: '', noiseMark: '' }
  events.forEach((event, i) => {
    const mark = event.mark ? 'Mark' : ''
    if (event.noise) paths[`noise${mark}`] += cloud(event, i + 1)
    else {
      paths[`tone${mark}`] += ribbon(event)
      if (event.wave === 'sawtooth') for (let k = 2; k <= 6; k++) paths[`tone${mark}`] += ribbon(event, k, 0.75 / k)
    }
  })
  return { ...paths, width: length * 100, height: tall }
}
