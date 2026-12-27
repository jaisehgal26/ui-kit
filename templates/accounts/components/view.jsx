/* The landscape. Colors come from the theme, and --morning turns night into day: see "The view" in app/globals.css. */
const spread = (i, n) => { const v = Math.sin(i * 127.1 + n * 311.7) * 43758.5; return v - Math.floor(v) }
const stars = Array.from({ length: 110 }, (_, i) => [Math.round(spread(i, 1) * 1600), Math.round(spread(i, 2) * 480), [1, 1.6, 1.2, 2.2][i % 4]]).filter(([x, y]) => x < 1090 || x > 1280 || y > 270)
const Sky = () => (
  <>
    <g className="stars">{stars.map(([x, y, r]) => <circle cx={x} cy={y} r={r} key={x} />)}</g>
    <circle className="sun" cx="1010" cy="430" r="74" />
    <path className="moon" d="M1190 120a62 62 0 1 0 40 104 72 72 0 0 1-40-104z" />
  </>
)
const Coach = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <rect className="train" width="146" height="38" rx="7" />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect className="lit" x={12 + i * 21.500} y="11" width="13" height="12" rx="2" opacity={(x / 152 + i) % 4 === 1 ? 0.25 : 1} key={i} />)}
    <circle className="train" cx="28" cy="41" r="6" /><circle className="train" cx="118" cy="41" r="6" />
  </g>
)

/* Full picture: mountains, a viaduct and the train */
export function Valley() {
  return (
    <div className="view h-full" data-mode="dark" aria-hidden="true">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice">
        <Sky />
        <path className="far" d="M0 560 130 450l90 60 170-190 120 130 90-70 180 190 130-90 150 80 170-230 140 170 90-60 140 130v500H0z" />
        <path className="mid" d="M0 660c140-90 260-60 380-10s240 60 380-20 280-80 420 0 280 60 420-30v400H0z" />
        <path className="bridge" d={`M0 690h1600v26H0z ${Array.from({ length: 10 }, (_, i) => `M${i * 170 + 6} 716h30v220h-30z M${i * 170 + 36} 716h140v50a70 62 0 0 0-140 0z`).join(' ')}`} />
        <g className="arrive"><g transform="translate(560 643)">{[0, 1, 2, 3, 4].map((i) => <Coach x={i * 152} key={i} />)}<path className="train" d="M760 0h86c34 0 54 20 58 38H760z" /><path className="lit" d="M852 11h12c10 0 17 5 21 12h-33z" /><circle className="train" cx="790" cy="41" r="6" /><circle className="train" cx="866" cy="41" r="6" /></g></g>
        <path className="near" d="M0 850c200-70 360-50 560 0s420 40 620-20 300-30 420 10v160H0z" />
      </svg>
    </div>
  )
}

/* From inside the train. Each layer is drawn twice, so it can run in a loop. */
const Twice = ({ time, children }) => <g className="pass" style={{ '--time': time }}>{children}<g transform="translate(1600 0)">{children}</g></g>
const firs = (n, y, size) => Array.from({ length: n }, (_, i) => { const x = (i * 1600) / n + ((i * 67) % 50); const h = size + ((i * 37) % 40); const w = h * 0.3; return `M${x} ${y}l${w * 0.7} ${-h * 0.45}h${-w * 0.25}l${w * 0.55} ${-h * 0.55} ${w * 0.55} ${h * 0.55}h${-w * 0.25}l${w * 0.7} ${h * 0.45}z` }).join('')
export function Passing() {
  return (
    <div className="view h-full" data-mode="dark" aria-hidden="true">
      <svg viewBox="500 100 800 900" preserveAspectRatio="xMidYMid slice">
        <Sky />
        <Twice time="160s"><path className="far" d="M0 600 140 470l90 70 170-200 120 150 90-80 180 190 130-100 150 90 170-240 140 180 90-60 130 130v500H0z" /></Twice>
        <Twice time="60s"><path className="mid" d="M0 720c140-90 260-60 380-10s240 60 380-20 280-80 420 0 280 60 420 30v400H0z" /><path className="lit" d="M610 712h7v7h-7zM628 716h7v7h-7zM652 708h7v7h-7zM1190 698h7v7h-7zM1212 704h7v7h-7z" /></Twice>
        <Twice time="22s"><path className="near" d={`M0 850h1600v200H0z${firs(22, 856, 90)}`} /></Twice>
      </svg>
    </div>
  )
}

/* The small train on the line between stations */
export function Engine() {
  return <svg className="engine" viewBox="0 0 72 32" aria-hidden="true"><path d="M4 4h42c14 0 21 8 22 20H4a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" fill="currentColor" /><path className="lit" d="M8 10h8v6H8zM20 10h8v6h-8zM32 10h8v6h-8zM46 10c7 0 11 2 13 6H46z" /><circle cx="14" cy="26" r="4" fill="currentColor" /><circle cx="56" cy="26" r="4" fill="currentColor" /></svg>
}
