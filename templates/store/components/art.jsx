/*
  Every product, drawn once. The main color is --c, so one drawing serves every color you sell.
  <Sprite /> sits in the layout, and <Art id="dock-tote" color="#c9a36a" /> shows a drawing from it.
  To use photos instead, change Art so that it returns an <img>.
*/
const S = (props) => <path fill="#000" opacity="0.14" {...props} />
const L = (props) => <path fill="#fff" opacity="0.2" {...props} />
const Stitch = ({ d, color = '#fff' }) => <path d={d} fill="none" stroke={color} strokeWidth="1.4" strokeDasharray="4 3" opacity="0.65" />
const c = 'var(--c)'
const web = '#eadfc8'
const steel = '#b9c1c6'
const brass = '#d9a441'
const Tag = ({ x, y, w = 24, h = 15 }) => <g><rect x={x} y={y} width={w} height={h} rx="1.5" fill="#fbf8f1" /><path d={`M${x + 5} ${y + h * 0.42}h${w - 10}M${x + 5} ${y + h * 0.68}h${w - 14}`} stroke="#3b3b3b" strokeWidth="1.3" /></g>

const drawings = {
  'dock-tote': (
    <>
      <path d="M66 82C66 14 134 14 134 82" fill="none" stroke={c} strokeWidth="9" />
      <path d="M32 78h136l7 104a8 8 0 0 1-8 8H33a8 8 0 0 1-8-8z" fill="#f1e7d1" />
      <path d="M27.300 152h145.400l2.300 30a8 8 0 0 1-8 8H33a8 8 0 0 1-8-8zM61.500 78h9v76h-9zM129.500 78h9v76h-9z" fill={c} />
      <S d="M150 78h18l7 104a8 8 0 0 1-8 8h-9z" /><S d="M70.500 108h59v44h-59z" opacity="0.06" /><path d="M31.500 86h137" stroke="#000" opacity="0.13" strokeWidth="1.500" />
      <Stitch d="M73 112h54v40M73 112v40" color="#8f7a55" /><Stitch d="M28 158h144" /><Tag x={88} y={121} />
    </>
  ),
  weekender: (
    <>
      <path d="M58 92C58 26 142 26 142 92" fill="none" stroke="#6b4426" strokeWidth="8" />
      <rect x="84" y="36" width="32" height="13" rx="6.500" fill="#4d2f19" />
      <path d="M38 82h124c18 0 28 12 28 30v58c0 12-8 20-20 20H30c-12 0-20-8-20-20v-58c0-18 10-30 28-30z" fill={c} />
      <S d="M162 82c18 0 28 12 28 30v58c0 12-8 20-20 20h-10V82z" />
      <L d="M38 82h124c10 0 18 4 23 11H15c5-7 13-11 23-11z" />
      <path d="M53 82h10v108H53zM137 82h10v108h-10z" fill="#6b4426" />
      <path d="M10 156h34v34H30c-12 0-20-8-20-20zM190 156h-34v34h14c12 0 20-8 20-20z" fill="#6b4426" />
      <path d="M30 98h140" stroke="#2b2b2b" strokeWidth="3" /><path d="M30 98h140" stroke={brass} strokeWidth="1.500" strokeDasharray="2 2" />
      <rect x="112" y="95" width="15" height="6" rx="2" fill={brass} />
      <rect x="78" y="120" width="44" height="46" rx="4" fill={c} /><S d="M78 124a4 4 0 0 1 4-4h36a4 4 0 0 1 4 4v42H78z" opacity="0.1" />
      <Stitch d="M81 163v-40h38v40" /><Tag x={88} y={132} />
    </>
  ),
  'rolltop-backpack': (
    <>
      <path d="M84 24c0-20 32-20 32 0" fill="none" stroke="#2f2f2f" strokeWidth="6" />
      <path d="M46 60C30 90 28 140 36 178M154 60c16 30 18 80 10 118" fill="none" stroke="#2f2f2f" strokeWidth="9" />
      <path d="M50 48h100l8 126c0 10-6 16-16 16H58c-10 0-16-6-16-16z" fill={c} />
      <S d="M134 48h16l8 126c0 10-6 16-16 16h-8z" />
      <rect x="42" y="22" width="116" height="32" rx="14" fill={c} /><S d="M42 40h116a14 14 0 0 1-14 14H56a14 14 0 0 1-14-14z" /><L d="M56 25h88a11 11 0 0 1 9 6H47a11 11 0 0 1 9-6z" opacity="0.32" />
      <path d="M94 22h12v84H94z" fill="#2f2f2f" /><rect x="88" y="78" width="24" height="16" rx="3" fill={brass} /><rect x="93" y="82" width="14" height="8" rx="1" fill="#2f2f2f" />
      <path d="M58 116h84l3 56a8 8 0 0 1-8 8H63a8 8 0 0 1-8-8z" fill={c} /><S d="M58 116h84l3 56a8 8 0 0 1-8 8H63a8 8 0 0 1-8-8z" opacity="0.13" /><S d="M57 116h86l.8 15H56.200z" />
      <Stitch d="M61 136h78" /><Tag x={88} y={144} />
    </>
  ),
  'pocket-sling': (
    <>
      <path d="M36 116C24 8 176 8 164 116" fill="none" stroke="#2f2f2f" strokeWidth="8" /><rect x="128" y="34" width="20" height="13" rx="3" fill={brass} transform="rotate(38 138 40)" />
      <rect x="20" y="96" width="160" height="94" rx="28" fill={c} /><S d="M152 96a28 28 0 0 1 28 28v38a28 28 0 0 1-28 28h-8V96z" /><L d="M48 96h104c10 0 19 5 24 13H24c5-8 14-13 24-13z" />
      <path d="M36 116h128" stroke="#2b2b2b" strokeWidth="3.500" /><path d="M36 116h128" stroke={brass} strokeWidth="1.500" strokeDasharray="2 2" /><path d="M146 113h15l5 14h-10z" fill={brass} />
      <path d="M38 134h124v26a18 18 0 0 1-18 18H56a18 18 0 0 1-18-18z" fill="#000" opacity="0.12" /><Stitch d="M42 138h116" /><Tag x={56} y={148} />
    </>
  ),
  'net-bag': (
    <>
      <defs><clipPath id="net"><path d="M46 84h108c26 38 30 74 12 98-6 8-14 8-22 8H56c-8 0-16 0-22-8-18-24-14-60 12-98z" /></clipPath></defs>
      <path d="M58 88C62 8 84 6 88 86M112 86c4-80 26-78 30 2" fill="none" stroke={c} strokeWidth="7" strokeLinecap="round" />
      <path d="M46 84h108c26 38 30 74 12 98-6 8-14 8-22 8H56c-8 0-16 0-22-8-18-24-14-60 12-98z" fill={c} opacity="0.2" />
      <g clipPath="url(#net)" fill="none" stroke={c} strokeWidth="3">{Array.from({ length: 15 }, (_, i) => <path d={`M${-90 + i * 18} 76C${-60 + i * 18} 120 ${-20 + i * 18} 150 ${40 + i * 18} 196M${290 - i * 18} 76C${260 - i * 18} 120 ${220 - i * 18} 150 ${160 - i * 18} 196`} key={i} />)}</g>
      <rect x="40" y="78" width="120" height="11" rx="5.500" fill={c} /><S d="M40 84h120a5.500 5.500 0 0 1-5.500 5h-109a5.500 5.500 0 0 1-5.500-5z" opacity="0.2" />
    </>
  ),
  'wash-bag': (
    <>
      <path d="M176 116c22 0 22 30 0 30" fill="none" stroke="#6b4426" strokeWidth="7" />
      <path d="M40 92h120c8 0 14 5 15 13l7 71c1 8-5 14-13 14H31c-8 0-14-6-13-14l7-71c1-8 7-13 15-13z" fill={c} /><S d="M160 92c8 0 14 5 15 13l7 71c1 8-5 14-13 14h-13l-8-98z" /><L d="M40 92h120c5 0 10 2 12.500 6h-145c2.500-4 7.500-6 12.500-6z" opacity="0.3" />
      <path d="M32 106h136" stroke="#2b2b2b" strokeWidth="3.500" /><path d="M32 106h136" stroke={brass} strokeWidth="1.500" strokeDasharray="2 2" /><path d="M40 103h14v14l-7 12-7-12z" fill="#6b4426" />
      <Stitch d="M24 172h152" /><Tag x={126} y={140} />
    </>
  ),
  'enamel-mug': (
    <>
      <path d="M140 96c40-6 40 62-4 60" fill="none" stroke={c} strokeWidth="12" /><path d="M140 96c40-6 40 62-4 60" fill="none" stroke="#000" strokeWidth="12" opacity="0.16" />
      <path d="M40 72h108l-6 108a10 10 0 0 1-10 10H56a10 10 0 0 1-10-10z" fill={c} /><S d="M124 72h24l-6 108a10 10 0 0 1-10 10h-16z" /><L d="M52 84h10l4 92h-8z" opacity="0.34" />
      <ellipse cx="94" cy="72" rx="54" ry="9" fill="#23303a" /><ellipse cx="94" cy="73" rx="48" ry="6" fill="#f3efe6" /><path d="M48 75c14 5 78 5 92 0-8 5-84 5-92 0z" fill="#5b3a22" />
      <g fill="#fff" opacity="0.5"><circle cx="80" cy="110" r="1.600" /><circle cx="104" cy="124" r="1.300" /><circle cx="88" cy="148" r="1.600" /><circle cx="116" cy="158" r="1.400" /><circle cx="72" cy="166" r="1.200" /><circle cx="122" cy="102" r="1.400" /></g>
    </>
  ),
  'stoneware-bowl': (
    <>
      <path d="M74 176h52l6 14H68z" fill="#c8b8a0" /><path d="M16 104h168c-2 46-34 76-66 76H82c-32 0-64-30-66-76z" fill="#d8c8b0" />
      <path d="M16 104h168c-.5 12-3 22-7 31-14 10-22-4-36 4s-20 10-34 0-26 8-40 2-32 6-44-6c-4-9-6.500-19-7-31z" fill={c} /><S d="M158 104h26c-2 46-34 76-66 76h-10c30-6 48-34 50-76z" /><L d="M30 114c3 18 10 32 20 42l5-3c-9-10-14-22-16-39z" opacity="0.4" />
      <ellipse cx="100" cy="104" rx="84" ry="12" fill={c} /><ellipse cx="100" cy="105" rx="76" ry="8.500" fill="#000" opacity="0.28" />
    </>
  ),
  'steel-flask': (
    <>
      <path d="M86 20c0-14 28-14 28 0" fill="none" stroke="#2f2f2f" strokeWidth="6" /><rect x="80" y="18" width="40" height="24" rx="5" fill="#2f2f2f" /><path d="M84 24v13M90 24v13M96 24v13M102 24v13M108 24v13M114 24v13" stroke="#fff" opacity="0.18" strokeWidth="2" />
      <rect x="84" y="41" width="32" height="10" fill={steel} /><path d="M84 50h32c0 12 14 14 14 32v98a10 10 0 0 1-10 10H80a10 10 0 0 1-10-10V82c0-18 14-20 14-32z" fill={c} /><S d="M108 50h8c0 12 14 14 14 32v98a10 10 0 0 1-10 10h-10z" /><L d="M78 84h8v96h-8z" opacity="0.36" /><path d="M70 172h60v8a10 10 0 0 1-10 10H80a10 10 0 0 1-10-10z" fill={steel} />
      <path d="M92 116c5-5 9 5 16 0M92 124c5-5 9 5 16 0" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" />
    </>
  ),
  'tea-towel': (
    <>
      <path d="M94 26c-2-14 14-14 12 0" fill="none" stroke={web} strokeWidth="4" />
      <path d="M50 26h100v160l-10 4-10-4-10 4-10-4-10 4-10-4-10 4-10-4-10 4-10-4z" fill="#f3ede0" /><path d="M50 44h100v9H50zM50 60h100v4H50zM50 146h100v14H50zM50 136h100v4H50z" fill={c} /><path d="M64 26h7v160h-7zM76 26h3v160h-3zM130 26h7v160h-7z" fill={c} opacity="0.45" />
      <S d="M120 26h30v160l-10 4-10-4-10 4z" opacity="0.09" /><S d="M96 26h5v161h-5z" opacity="0.07" />
    </>
  ),
  'oak-board': (
    <>
      <path d="M86 12h28a10 10 0 0 1 10 10c0 22 34 14 34 40v112a16 16 0 0 1-16 16H58a16 16 0 0 1-16-16V62c0-26 34-18 34-40a10 10 0 0 1 10-10z" fill={c} /><circle cx="100" cy="28" r="7" fill="#000" opacity="0.38" />
      <g fill="none" stroke="#000" opacity="0.16" strokeWidth="2"><path d="M62 70c4 30-6 70 2 108M80 58c2 24 14 40 8 72s2 40 0 52M112 56c4 30-10 44-2 80 4 18 2 34 2 46M134 64c-4 30 8 60 0 116" /><path d="M96 104c-7 14-4 34 3 36 8-4 8-26-3-36z" /></g>
      <S d="M146 44c7 4 12 9 12 18v112a16 16 0 0 1-16 16h-6c8-40 12-100 10-146z" opacity="0.12" /><L d="M48 60h6v114h-6z" />
    </>
  ),
  'coffee-pot': (
    <>
      <path d="M150 84c44-8 44 78-4 76" fill="none" stroke="#2f2f2f" strokeWidth="11" /><path d="M62 108L18 70l-10 6 44 72z" fill={c} /><S d="M62 108L18 70l-3 2 38 62z" />
      <path d="M62 62h76l18 116a10 10 0 0 1-10 12H54a10 10 0 0 1-10-12z" fill={c} /><S d="M116 62h22l18 116a10 10 0 0 1-10 12h-18z" /><L d="M70 74h9l-10 104h-11z" opacity="0.34" />
      <path d="M60 62c4-22 76-22 80 0z" fill={c} /><path d="M60 62c4-22 76-22 80 0z" fill="#fff" opacity="0.12" /><rect x="56" y="59" width="88" height="7" rx="3.500" fill="#23303a" /><path d="M94 32h12v14H94z" fill="#23303a" /><circle cx="100" cy="29" r="8" fill="#23303a" /><path d="M43 184h114" stroke="#23303a" strokeWidth="5" />
    </>
  ),
  'wool-blanket': (
    <>
      <path d="M70 104c0-44 60-44 60 0" fill="none" stroke="#6b4426" strokeWidth="7" /><rect x="10" y="98" width="180" height="92" rx="44" fill={c} /><L d="M50 98h100c18 0 32 9 39 24H11c7-15 21-24 39-24z" opacity="0.17" /><S d="M10 156h180c-5 20-21 34-44 34H54c-23 0-39-14-44-34z" />
      <path d="M46 98h9v92h-9zM145 98h9v92h-9z" fill="#fff" opacity="0.7" /><path d="M59 98h4v92h-4zM137 98h4v92h-4z" fill="#fff" opacity="0.4" />
      <circle cx="146" cy="144" r="44" fill={c} /><circle cx="146" cy="144" r="44" fill="#fff" opacity="0.13" /><path d="M146 144c0-7 11-6 11 3 0 12-22 13-23-3-1-20 34-22 35 1 0 26-46 28-47-1 0-34 58-38 60 1" fill="none" stroke="#000" opacity="0.32" strokeWidth="3.500" /><circle cx="146" cy="144" r="42" fill="none" stroke="#fff" opacity="0.5" strokeWidth="3" />
      <path d="M72 97h9v94h-9zM88 97h9v94h-9z" fill="#6b4426" /><rect x="69" y="132" width="15" height="13" rx="2" fill="none" stroke={brass} strokeWidth="3" /><rect x="85" y="132" width="15" height="13" rx="2" fill="none" stroke={brass} strokeWidth="3" />
    </>
  ),
  'tin-candle': (
    <>
      <path d="M100 48c15 18 15 34 0 36-15-2-15-18 0-36z" fill="#f2a93b" /><path d="M100 64c7 9 7 17 0 18-7-1-7-9 0-18z" fill="#fff0c2" /><path d="M99 80h3v18h-3z" fill="#333" />
      <path d="M40 100h120v80a10 10 0 0 1-10 10H50a10 10 0 0 1-10-10z" fill={c} /><S d="M134 100h26v80a10 10 0 0 1-10 10h-22z" /><L d="M50 112h8v68h-8z" opacity="0.38" /><ellipse cx="100" cy="100" rx="60" ry="10" fill={steel} /><ellipse cx="100" cy="101" rx="53" ry="7" fill="#fbf3df" />
      <rect x="70" y="124" width="60" height="46" rx="2" fill="#fbf8f1" /><path d="M79 136h42M79 144h30" stroke="#3b3b3b" strokeWidth="2.500" /><path d="M80 158c5-5 9 5 14 0s9 5 14 0 9 5 13 0" fill="none" stroke={c} strokeWidth="3" />
    </>
  ),
  'storm-lantern': (
    <>
      <path d="M52 120C30 40 60 14 100 14s70 26 48 106" fill="none" stroke="#3a3f43" strokeWidth="5" /><path d="M80 34h40l6 14H74z" fill={c} /><rect x="88" y="22" width="24" height="13" rx="3" fill={c} /><rect x="68" y="47" width="64" height="12" rx="4" fill={c} /><S d="M112 22l14 26h6v11h-20z" />
      <path d="M72 59h56c18 26 18 52 0 78H72c-18-26-18-52 0-78z" fill="#ffe3a0" opacity="0.6" /><path d="M100 82c14 18 13 38 0 42-13-4-14-24 0-42z" fill="#f2a93b" /><path d="M100 100c7 9 6 20 0 22-6-2-7-13 0-22z" fill="#fff4d6" /><path d="M78 66c-10 20-10 42 0 62" fill="none" stroke="#fff" strokeWidth="5" opacity="0.7" strokeLinecap="round" /><path d="M58 98h84" stroke="#3a3f43" strokeWidth="2.500" />
      <rect x="66" y="137" width="68" height="14" rx="4" fill={c} /><path d="M52 151h96l8 31a7 7 0 0 1-7 8H51a7 7 0 0 1-7-8z" fill={c} /><S d="M126 137h8v14h14l8 31a7 7 0 0 1-7 8h-17z" /><L d="M58 158h10l-5 24H52z" opacity="0.32" /><path d="M134 144h16" stroke={brass} strokeWidth="5" /><circle cx="153" cy="144" r="6" fill={brass} />
    </>
  ),
  'harbor-umbrella': (
    <>
      <path d="M100 60V26c0-22 32-22 32 0v6" fill="none" stroke="#8a5a32" strokeWidth="9" strokeLinecap="round" /><path d="M97 180h6v13h-6z" fill={steel} />
      <path d="M82 58h36c10 40 6 90-15 126h-6C76 148 72 98 82 58z" fill={c} /><S d="M104 58h14c10 40 6 90-15 126h-4c10-40 12-86 5-126z" /><S d="M88 58h7c-4 42-2 84 3 124-13-40-18-82-10-124z" opacity="0.2" /><L d="M82 58h6c-7 34-4 70 5 104-14-32-19-70-11-104z" opacity="0.26" />
      <path d="M75 108c16 7 34 7 50-1v10c-16 8-34 8-50 1z" fill="#000" opacity="0.32" /><circle cx="112" cy="116" r="4" fill={brass} /><path d="M80 52h40v10H80z" fill="#2f2f2f" />
    </>
  ),
  'log-book': (
    <>
      <path d="M118 182h10v18l-5-5-5 5z" fill="#d1603d" transform="translate(0 -4)" /><rect x="48" y="38" width="108" height="150" rx="5" fill="#f7f1e2" /><path d="M150 44h4v140h-4z" fill="#000" opacity="0.1" /><rect x="42" y="36" width="108" height="154" rx="6" fill={c} /><S d="M42 42a6 6 0 0 1 6-6h12v154H48a6 6 0 0 1-6-6z" opacity="0.26" /><path d="M132 36h7v154h-7z" fill="#000" opacity="0.45" />
      <rect x="74" y="62" width="46" height="34" rx="2" fill="#fbf8f1" /><path d="M81 73h32M81 81h32M81 89h20" stroke="#3b3b3b" strokeWidth="1.600" /><Stitch d="M64 40v146" />
    </>
  ),
  'rope-mat': (
    <>
      <ellipse cx="100" cy="112" rx="92" ry="78" fill="#000" opacity="0.16" /><ellipse cx="100" cy="106" rx="92" ry="78" fill={c} />
      {[84, 72, 60, 48, 36, 24, 12].map((r, i) => <g fill="none" key={r}><ellipse cx="100" cy="106" rx={r} ry={r * 0.85} stroke={i === 1 || i === 2 ? '#fff' : '#000'} strokeWidth="11" opacity={i === 1 || i === 2 ? 0.62 : 0.05} /><ellipse cx="100" cy="106" rx={r} ry={r * 0.85} stroke="#000" strokeWidth="10" strokeDasharray="2 6" opacity="0.2" /><ellipse cx="100" cy="106" rx={r + 6} ry={(r + 6) * 0.85} stroke="#000" strokeWidth="1.500" opacity="0.34" /></g>)}
    </>
  ),
}

export function Sprite() {
  return <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">{Object.entries(drawings).map(([id, drawing]) => <symbol id={`art-${id}`} viewBox="0 0 200 200" key={id}>{drawing}</symbol>)}</svg>
}

/* `view` shows a part of the drawing: "x y width height" of the 200 by 200 square. */
export function Art({ id, color, view = '0 0 200 200', className = '', label, style }) {
  return <svg className={`art ${className}`} viewBox={view} style={{ '--c': color, ...style }} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : 'true'}><use href={`#art-${id}`} width="200" height="200" /></svg>
}
