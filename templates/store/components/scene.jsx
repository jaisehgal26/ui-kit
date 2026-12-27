import Link from 'next/link'
import { colorOf, productOf } from '@/data/products'
import { money, priceOf } from '@/lib/format'
import { Art } from './art'
import { Icon } from './icons'

/* The places. Drawn in the theme colors, so they follow the theme and the time of day. */
const places = {
  ferry: (
    <>
      <rect width="1200" height="620" fill="var(--sky)" /><circle cx="930" cy="170" r="70" fill="var(--sun)" />
      <path d="M0 330h1200v290H0z" fill="var(--sea)" /><path d="M0 330c90-60 170-20 240-70 80-50 140 10 220 0 60-8 90 40 160 70z" fill="var(--land)" />
      <g stroke="var(--foam)" strokeWidth="4" strokeLinecap="round" opacity="0.7"><path d="M700 380h120M860 410h180M640 440h80M980 370h90M1080 450h70" /></g>
      <g stroke="var(--rail)" strokeWidth="13" fill="none"><path d="M0 300h1200M0 400h1200" /><path d="M120 290v260M420 290v260M720 290v260M1020 290v260" strokeWidth="17" /></g>
      <path d="M0 500h1200v120H0z" fill="var(--floor)" /><path d="M0 540h1200M0 582h1200" stroke="#000" opacity="0.13" strokeWidth="4" />
    </>
  ),
  cabin: (
    <>
      <rect width="1200" height="620" fill="var(--wood)" /><path d="M0 78h1200M0 156h1200M0 234h1200M0 312h1200M0 390h1200" stroke="#000" opacity="0.09" strokeWidth="4" />
      <rect x="380" y="46" width="440" height="280" rx="6" fill="var(--rail)" /><path d="M396 62h200v248H396zM604 62h200v248H604z" fill="var(--sky)" /><circle cx="700" cy="130" r="34" fill="var(--sun)" />
      <path d="M396 240c60-40 110-10 200-50v120H396zM604 190c70-20 130 30 200 0v120H604z" fill="var(--land)" /><path d="M396 278h200v32H396zM604 278h200v32H604z" fill="var(--sea)" />
      <path d="M0 440h1200v36H0z" fill="var(--floor)" /><path d="M0 476h1200v144H0z" fill="var(--floor)" /><path d="M0 476h1200v144H0z" fill="#000" opacity="0.2" />
    </>
  ),
  beach: (
    <>
      <rect width="1200" height="620" fill="var(--sky)" /><path d="M770 330a110 110 0 0 1 220 0z" fill="var(--sun)" /><rect y="330" width="1200" height="110" fill="var(--sea)" />
      <path d="M800 345h160M826 366h108M850 388h60" stroke="var(--sun)" strokeWidth="8" strokeLinecap="round" /><path d="M1200 330c-70-90-160-60-230 0z" fill="var(--land)" />
      <path d="M0 440c200-46 380 26 620-6s420-24 580 6v180H0z" fill="var(--foam)" /><path d="M0 456c200-46 380 26 620-6s420-24 580 6v164H0z" fill="var(--sand)" /><g fill="#000" opacity="0.1"><ellipse cx="250" cy="566" rx="180" ry="12" /><ellipse cx="620" cy="536" rx="110" ry="9" /><ellipse cx="910" cy="572" rx="160" ry="11" /></g>
    </>
  ),
}

/* A picture where every thing can be bought */
export function Scene({ look, level = 'h2' }) {
  const Title = level
  const unique = look.things.filter(([id, color], i) => look.things.findIndex((other) => other[0] === id && other[1] === color) === i)
  const total = look.things.reduce((sum, [id]) => sum + priceOf(productOf(id)), 0)
  return (
    <figure className="scene" data-things={JSON.stringify(look.things.map(([id, color]) => [id, color]))}>
      <div className="scene-picture">
        <svg viewBox="0 0 1200 620" preserveAspectRatio="xMidYMax slice" aria-hidden="true">{places[look.id]}</svg>
        {look.things.map(([id, color, left, bottom, width], i) => <Art id={id} color={colorOf(color)} style={{ left: `${left}%`, bottom: `${bottom}%`, width: `${width}%` }} key={i} />)}
        {unique.map(([id, color, left, bottom, width]) => {
          const thing = productOf(id)
          return (
            <Link className="spot" href={`/products/${id}`} style={{ left: `${left + width / 2}%`, bottom: `${bottom + width * 0.42}%` }} key={id + color}>
              <i><Icon name="plus" /></i><span>{thing.name}<small>{color}, {money(thing.price)}</small></span>
            </Link>
          )
        })}
      </div>
      <figcaption>
        <div><Title className="text-2xl font-semibold sm:text-3xl">{look.title}</Title><p className="mt-1 text-lg text-muted">{look.text}</p></div>
        <button className="btn lg" type="button" data-add-scene>Add all {look.things.length}, {money(total)}</button>
      </figcaption>
    </figure>
  )
}
