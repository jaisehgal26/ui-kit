import { at, depot, roads, vans } from '@/data/fleet'

const line = (points) => points.map((p) => p.join(',')).join(' ')
const spread = (route, share) => {
  const total = 60
  return Array.from({ length: total + 1 }, (_, i) => at(route, (i / total) * share))
}

/* The city. For a real map, keep the van list and put your map library here. */
export function CityMap({ chosen = 2, still, className = '' }) {
  return (
    <svg className={`citymap ${className}`} viewBox="50 40 1180 720" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Map of the city with six vans on their routes" data-citymap={still ? undefined : ''}>
      <g transform="rotate(-7 600 400) scale(1.02)">
        <path className="park" d="M412 212h116v86H412zM872 442h126v106H872zM132 322h116v96H132z" />
        <path className="river" d="M-1400 760C-900 780 -400 700 -80 640C140 600 300 660 460 620S720 500 790 370 930 140 1300 150S1900 60 2600 20" />
        {[190, 330, 470, 620, 780, 935, 1065].map((x) => <path className="lane" d={`M${x} -900V1700`} key={x} />)}
        {[145, 255, 370, 495, 625].map((y) => <path className="lane" d={`M-1400 ${y}H2600`} key={y} />)}
        {roads.down.map((x) => <path className="road" d={`M${x} -900V1700`} key={x} />)}
        {roads.across.map((y) => <path className="road" d={`M-1400 ${y}H2600`} key={y} />)}
        {vans.map((van) => (
          <g className="route-group" data-route={van.id} data-on={van.id === chosen || undefined} key={van.id}>
            <polyline className="route-line" points={line(van.route)} />
            <polyline className="route-line route-done" points={line(spread(van.route, van.done / van.all).map((p) => p.map(Math.round)))} />
            {Array.from({ length: van.all }, (_, i) => { const [x, y] = at(van.route, (i + 1) / van.all); return <circle className="stop" cx={Math.round(x)} cy={Math.round(y)} r="6" data-done={i < van.done || undefined} key={i} /> })}
          </g>
        ))}
        <g transform={`translate(${depot})`}><rect x="-17" y="-17" width="34" height="34" rx="7" fill="var(--ui-ink)" /><path d="M-9 8V-3l9-6 9 6V8z" fill="var(--ui-page)" /></g>
        {vans.map((van) => {
          const [x, y] = at(van.route, van.done / van.all)
          return <g className="van" transform={`translate(${Math.round(x)} ${Math.round(y)})`} data-van={van.id} data-late={van.late > 0 || undefined} data-on={van.id === chosen || undefined} key={van.id}><circle className="halo" r="36" /><circle r="20" /><text transform="rotate(7)">{van.id}</text></g>
        })}
      </g>
    </svg>
  )
}
