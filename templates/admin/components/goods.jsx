/* The things you can see in the shop: goods, parcels, shelves, the van and the paper. */
import { places, shelf } from '@/lib/shelf'
import { store } from '@/data/store'

/* How tall each product is next to the canvas bag. */
const height = { 'canvas-bag': 1, 'market-tote': 1, 'linen-shirt': 0.92, 'work-shirt': 0.92, 'stoneware-mug': 0.5, 'espresso-cup': 0.38, 'wool-cap': 0.46, 'rust-cap': 0.46, 'soy-candle': 0.6, notebook: 0.66 }

/* `tall` is the height of the canvas bag in pixels. */
export function Good({ id, tall = 80, className = '' }) {
  return <img className={`good ${className}`} src={`/goods/${id}.svg`} alt="" style={{ height: `${Math.round(tall * height[id])}px` }} draggable="false" />
}

/* A few small pictures in a row: what is in an order. */
export function Contents({ order, tall = 34 }) {
  return <span className="contents-row" aria-hidden="true">{order.lines.map((line) => <Good id={line.product.id} tall={tall} key={line.product.id + line.variant} />)}</span>
}

const packed = ['Ready', 'Collected', 'Delivered']

/* A cardboard box. It is open, with the goods looking out, until the order is packed. */
export function Parcel({ order, scale = 1, closed = packed.includes(order.status) }) {
  const seen = order.lines.flatMap((line, i) => Array.from({ length: Math.min(line.count, i ? 1 : 2) }, () => line.product.id)).slice(0, 3)
  const width = order.pieces > 12 ? 124 : seen.length > 2 ? 112 : seen.length > 1 ? 92 : 78
  return (
    <span className={`parcel ${closed ? 'closed' : ''}`} style={{ '--w': `${width * scale}px` }} aria-hidden="true">
      <span className="parcel-goods">{seen.map((id, i) => <Good id={id} tall={78 * scale} key={i} />)}</span>
      <span className="flap" /><span className="flap" />
      <span className="parcel-front"><b>{order.number}</b>{order.express && <i>Express</i>}</span>
    </span>
  )
}

export function Van({ aboard }) {
  return (
    <div className="van">
      <svg viewBox="0 0 300 170" role="img" aria-label={`The courier's van. ${aboard} on board.`}>
        <path d="M4 22a10 10 0 0 1 10-10h182v126H4z" fill="#f3f1ec" /><path d="M196 34h42a16 16 0 0 1 14 8l26 42 12 8a10 10 0 0 1 4 8v38h-98z" fill="#f3f1ec" />
        <path d="M208 46h28a8 8 0 0 1 7 4l19 32h-54z" fill="#26343c" /><path d="M4 104h290v14H4z" fill="var(--ui-accent)" /><path d="M196 12v126M150 12v126" stroke="#cfcac0" strokeWidth="2" />
        <path d="M282 100h12v10h-12z" fill="#ffd98a" /><path d="M0 134h298v8H0z" fill="#3a3f43" />
        {[62, 240].map((x) => <g key={x}><circle cx={x} cy="142" r="24" fill="#1f2326" /><circle cx={x} cy="142" r="10" fill="#aab0b4" /></g>)}
        <text x="20" y="58" fontSize="30" fontWeight="800" fill="#26343c">Courier</text>
      </svg>
      <p><span data-aboard>{aboard}</span> on board</p>
    </div>
  )
}

/* The courier's clock. Drag the knob, or use the arrow keys, to see how fast you have to pack. lib/app.js moves it. */
export function Dial({ left }) {
  return (
    <div className="dial" role="slider" tabIndex={0} aria-label="When the courier comes" aria-valuemin={Math.ceil(store.now * 4) * 15} aria-valuemax={20 * 60} aria-valuenow={store.courier * 60} aria-valuetext="5:00 pm" data-dial data-now={store.now * 60} data-left-now={left}>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        {Array.from({ length: 60 }, (_, i) => <path className={i % 5 ? 'tick' : 'tick hour'} d={i % 5 ? 'M100 12v7' : 'M100 10v13'} transform={`rotate(${i * 6} 100 100)`} key={i} />)}
        <circle className="dial-track" cx="100" cy="100" r="68" pathLength="720" />
        <circle className="dial-left" cx="100" cy="100" r="68" pathLength="720" transform="rotate(-90 100 100)" data-dial-arc />
        <g data-dial-knob><circle cx="100" cy="32" r="13" /><path d="M96 28v8M100 28v8M104 28v8" /></g>
      </svg>
      <p><b data-dial-time>5:00</b><span data-dial-half>pm</span></p>
    </div>
  )
}

/* A real Code 39 barcode, so a scanner can read the order number. */
const bars = { 0: 'nnnwwnwnn', 1: 'wnnwnnnnw', 2: 'nnwwnnnnw', 3: 'wnwwnnnnn', 4: 'nnnwwnnnw', 5: 'wnnwwnnnn', 6: 'nnwwwnnnn', 7: 'nnnwnnwnw', 8: 'wnnwnnwnn', 9: 'nnwwnnwnn', '*': 'nwnnwnwnn' }
export function Barcode({ value }) {
  let x = 0
  const path = [...`*${value}*`].map((sign) => {
    const part = [...bars[sign]].map((size, i) => { const w = size === 'w' ? 3 : 1; const bar = i % 2 ? '' : `M${x} 0h${w}v24h-${w}z`; x += w; return bar }).join('')
    x += 1
    return part
  }).join('')
  return <svg className="barcode" viewBox={`0 0 ${x - 1} 24`} preserveAspectRatio="none" role="img" aria-label={`Barcode of order ${value}`}><path d={path} fill="currentColor" /></svg>
}

/* One shelf. lib/app.js fills and empties it when the stock changes. */
export function Shelf({ product, tall = 58 }) {
  const { here, coming } = shelf(product)
  return (
    <div className="shelf" aria-hidden="true">
      {Array.from({ length: places }, (_, i) => <span data-place={i < here ? 'here' : i < here + coming ? 'coming' : 'empty'} key={i}><Good id={product.id} tall={tall} /></span>)}
    </div>
  )
}

/* A strip of till paper. rows: [name, value], with the last one as the total. */
export function Receipt({ title, text, rows, total, foot }) {
  return (
    <div className="receipt" data-mode="light">
      <p className="text-lg font-bold">{title}</p>
      {text && <p className="text-sm">{text}</p>}
      <dl>{rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}<div className="receipt-total"><dt>{total[0]}</dt><dd>{total[1]}</dd></div></dl>
      {foot && <p className="text-sm">{foot}</p>}
    </div>
  )
}
