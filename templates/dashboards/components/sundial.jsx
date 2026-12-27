import { at, base, made, now, slots } from '@/data/energy'

const middle = 300
const spot = (hour, r) => { const a = ((hour / 24) * 360 - 180) * (Math.PI / 180); return [middle + Math.sin(a) * r, middle - Math.cos(a) * r].map((n) => Math.round(n * 10) / 10) }
/* A bar around the circle, from one radius to another */
const bar = (hour, from, to) => {
  const [a, b, c, d] = [spot(hour + 0.06, from), spot(hour + 0.06, to), spot(hour + 0.44, to), spot(hour + 0.44, from)]
  return `M${a}L${b}A${to} ${to} 0 0 1 ${c}L${d}A${from} ${from} 0 0 0 ${a}Z`
}

/* Noon is at the top, midnight at the bottom. Gold goes out: made. Blue goes in: used. */
export function Sundial({ still }) {
  return (
    <svg className="sundial" viewBox="0 0 600 600" role="img" aria-label="Power by half hour. The roof makes the most between eleven and two, the house uses the most in the evening." data-sundial={still ? undefined : ''}>
      <circle className="ring" cx={middle} cy={middle} r="184" />
      {slots.map((h, i) => made[i] > 0.05 && <path className="made" d={bar(h, 187, 187 + made[i] * 17)} data-later={h > now || undefined} key={h} />)}
      {slots.map((h, i) => <path className="used" d={bar(h, 181 - base[i] * 17, 181)} data-later={h > now || undefined} key={h} />)}
      {[0, 3, 6, 9, 12, 15, 18, 21].map((h) => { const [x, y] = spot(h, 287); return <text className="hourname" x={x} y={y} key={h}>{h}:00</text> })}
      <g data-hand transform={`rotate(${(at(now) / 48) * 360 + 3.75} 300 300)`}><path className="hand" d="M300 418V566" /><circle className="handdot" cx="300" cy="418" r="6" /></g>
    </svg>
  )
}
