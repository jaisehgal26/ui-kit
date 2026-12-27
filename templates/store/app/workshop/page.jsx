import Link from 'next/link'
import { Art } from '@/components/art'
import { Wrap } from '@/components/parts'
import { colorOf } from '@/data/products'

export const metadata = { title: 'Workshop', description: 'Where the goods are made and mended.' }

/* left and top in percent of the drawing, and which side the words sit on */
const parts = [
  ['Handles', 'Webbing goes all the way under. New pair: 9 dollars.', 40, 22, 'left'],
  ['Stitching', 'Eight stitches to the inch, in bonded thread. Mended for free.', 84, 46, 'right'],
  ['Pocket', 'The part keys wear through. New one: 6 dollars.', 36, 64, 'left'],
  ['Base', 'Two layers of canvas. A new base costs 18 dollars.', 80, 86, 'right'],
]
const steps = [['Write to us', 'Send a photo of what broke. We tell you the price the same day.'], ['Send it over', 'Print our label. The ferry is on us, both ways.'], ['We mend it', 'It takes about a week. Every mend gets a small stamp inside.'], ['It comes home', 'With its old scratches. We leave those alone.']]

export default function Workshop() {
  return (
    <>
      <Wrap className="pt-10 sm:pt-14"><h1 className="title max-w-[14ch]">Every part can be replaced</h1><p className="mt-5 max-w-[50ch] text-lg text-muted">Eleven people work on Quay 4. Four of them only mend. This is a dock tote, and what each part costs when it wears out.</p></Wrap>
      <div className="px-2 pt-10 sm:px-4">
        <div className="parts-stage" style={{ '--c': colorOf('Harbor blue') }}>
          <div className="parts-drawing"><Art id="dock-tote" label="A dock tote" />{parts.map(([name, text, x, y, side]) => <div className={`callout ${side}`} style={{ '--x': `${x}%`, '--y': `${y}%` }} key={name}><i /><p><b>{name}</b>{text}</p></div>)}</div>
        </div>
      </div>
      <Wrap className="py-16 sm:py-24">
        <h2 className="text-4xl font-semibold sm:text-5xl">How mending works</h2>
        <ol className="mending">{steps.map(([name, text], i) => <li key={name}><b>{i + 1}</b><h3 className="text-xl font-semibold">{name}</h3><p className="mt-1 text-muted">{text}</p></li>)}</ol>
        <Link className="btn primary xl mt-12" href="/help">Ask about a mend</Link>
      </Wrap>
    </>
  )
}
