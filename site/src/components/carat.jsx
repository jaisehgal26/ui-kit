import { cx } from '@/lib/react'
import { gems } from '@/lib/carat'

const arms = { wave: 'M36 122c-14 5-18 16-15 30M164 116c14-4 21-15 21-34', point: 'M36 122c-14 5-18 16-15 30M164 116c8 7 16 8 27 3', lost: 'M36 116C14 112 14 86 42 77M164 116c16 6 20 20 14 36' }

/* Carat, the UI Kit character: a cut gem with a tilted crown. Takes the colors and the cut of the page's theme.
   pose: wave, point, lost, or head (the logo). sticker: a pale edge, for a panel in the same color. Moves are in behavior.jsx, looks in globals.css. */
export default function Carat({ pose = 'wave', className = '', label, sticker = false }) {
  const head = pose === 'head'
  const mitts = { wave: [[21, 152], [185, 82]], point: [[21, 152], [191, 119]], lost: [[42, 77], [178, 152]] }[pose] ?? []
  return (
    <svg className={cx('carat', `carat-${pose}`, className)} data-carat={head ? undefined : ''} viewBox={head ? '8 12 184 180' : '0 0 200 214'} fill="none" strokeLinecap="round" strokeLinejoin="round" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}>
      {sticker && <g className="carat-edge">{gems.map((gem) => <path key={gem.theme} className={`cut-${gem.theme}`} d={gem.outline} strokeWidth="19" />)}<path fill="none" strokeWidth="26" d="M81 199H66M119 199h15" /><path fill="none" strokeWidth="21" d={`M80 150v42M120 150v42${arms[pose] ?? ''}`} />{mitts.map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="15.5" />)}<path className="carat-hat" strokeWidth="18" d="m76 55-7-25 17 10 14-19 14 19 17-10-7 25z" /></g>}
      {!head && (
        <g>
          <path className="carat-limb" d="M80 150v42M120 150v42" />
          <path className="carat-shoe" d="M81 199H66M119 199h15" />
          {pose === 'lost'
            ? <g><path className="carat-limb" d="M36 116C14 112 14 86 38 78" /><path className="carat-limb" d="M164 116c16 6 20 20 14 34" /><circle className="carat-mitt" cx="178" cy="152" r="9" /></g>
            : <g><path className="carat-limb" d="M36 122c-14 5-18 16-15 28" /><circle className="carat-mitt" cx="21" cy="152" r="9" /></g>}
          {pose === 'wave' && <g className="carat-hand"><path className="carat-limb" d="M164 116c14-4 21-15 21-30" /><circle className="carat-mitt" cx="185" cy="82" r="9.500" /></g>}
          {pose === 'point' && <g><path className="carat-limb" d="M164 116c8 7 16 8 24 5" /><circle className="carat-mitt" cx="191" cy="119" r="9" /></g>}
        </g>
      )}
      <g className="carat-top">
        <g>
          {gems.map((gem) => <g key={gem.theme} className={`cut-${gem.theme}`}><path className="carat-base" d={gem.outline} />{gem.facets.map((facet) => <path key={facet.path} fill={facet.fill} fillOpacity={facet.opacity} d={facet.path} />)}</g>)}
          {pose === 'lost' && <circle className="carat-mitt" cx="42" cy="77" r="9" />}
        </g>
        <g transform={head ? 'translate(100 112) scale(1.24) translate(-100 -108)' : undefined}>
          <g className="carat-eyes">
            <ellipse className="carat-eye" cx="80" cy="106" rx="15.500" ry="17" /><ellipse className="carat-eye" cx="120" cy="106" rx="15.500" ry="17" />
            <g className="carat-look"><circle cx="82" cy="109" r="9" fill="#1b1320" /><circle cx="118" cy="109" r="9" fill="#1b1320" /><circle cx="85.500" cy="105.500" r="3" fill="#fff" /><circle cx="121.500" cy="105.500" r="3" fill="#fff" /></g>
            {pose !== 'lost' && !head && <path className="carat-lid" d="M65.300 100A15.500 17 0 0 1 94.700 100zM105.300 100A15.500 17 0 0 1 134.700 100z" />}
          </g>
          {!head && <path className="carat-brow" d={pose === 'lost' ? 'M68 88l18-7M132 88l-18-7' : 'M69 86c5-3 12-3 17-1M112 82c6-5 14-5 20 0'} />}
          {!head && <path className="carat-mouth" d={pose === 'lost' ? 'M91 138c4-6 14-6 18 0' : 'M89 131c5 9 18 9 24-2'} />}
          {!head && <ellipse className="carat-open" cx="101" cy="135" rx="9" ry="7" />}
        </g>
        <g className="carat-hat">
          <path className="carat-crown" d="m76 55-7-25 17 10 14-19 14 19 17-10-7 25z" />
          <path stroke="#fff" strokeOpacity=".55" strokeWidth="4" d="M80 53h40" />
          <circle className="carat-stone" cx="100" cy="42" r="4.500" />
        </g>
      </g>
    </svg>
  )
}
