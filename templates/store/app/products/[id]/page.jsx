import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Art } from '@/components/art'
import { Packer } from '@/components/packer'
import { Bag, Card, Save, Stars, Swatches, Wrap } from '@/components/parts'
import { categories, colorOf, productOf, products } from '@/data/products'
import { packable, shop } from '@/data/shop'
import { liters, money } from '@/lib/format'

export const generateStaticParams = () => products.map(({ id }) => ({ id }))
export const generateMetadata = async ({ params }) => { const product = productOf((await params).id); return { title: product?.name, description: product?.about } }

/* What usually goes in each bag */
const fits = { 'pocket-sling': ['log-book', 'enamel-mug', 'tin-candle', 'tea-towel', 'steel-flask', 'wash-bag'], 'wash-bag': ['tin-candle', 'tea-towel', 'enamel-mug', 'log-book', 'steel-flask', 'stoneware-bowl'] }

export default async function Product({ params }) {
  const product = productOf((await params).id)
  if (!product) notFound()
  const { id, name, price, sizes, colors, size: [w, h, d], drawing, holds } = product
  const category = categories.find((c) => c.id === product.category)
  const others = [...products.filter((p) => p.category === product.category && p.id !== id), ...products.filter((p) => p.category !== product.category)].slice(0, 4)
  const stars = [5, 4, 3, 2, 1].map((n) => [n, Math.round({ 5: product.rating * 34 - 82, 4: 98 - product.rating * 17 - (product.rating * 17 - 74), 3: 4, 2: 1, 1: 1 }[n])])
  const views = [['front', 'Front'], ['close', 'Close up'], ['size', 'Size'], ['room', holds ? 'Packed' : 'In a bag']]
  return (
    <div data-product={id} data-color={colors[0]} data-size={sizes?.[0][0]} data-name={name} style={{ '--c': colorOf(colors[0]) }}>
      <div className="product-top">
        <div className="look-at">
          <div className="gallery-stage">
            <div data-view="front"><Art id={id} label={`${name}, from the front`} /></div>
            <div data-view="close" hidden><Art id={id} view={drawing.close} label={`${name}, close up`} /></div>
            <div data-view="size" hidden>
              <div className="measured" style={{ '--top': `${drawing.top / 2}%` }}><Art id={id} label={`${name}: ${w} by ${h} by ${d} centimeters`} /><b className="tall">{h} cm</b><b className="broad">{w} cm</b></div>
            </div>
            <div data-view="room" hidden>{holds ? <Bag bag={id} live="sample" /> : <Bag bag="dock-tote" live="this" />}</div>
          </div>
          <div className="views" role="radiogroup" aria-label="View">{views.map(([value, text], i) => <label key={value}><input className="sr-only" type="radio" name="view" value={value} defaultChecked={i === 0} />{text}</label>)}</div>
        </div>
        <div className="product-buy">
          <nav aria-label="Where you are"><ol className="breadcrumbs"><li><Link href="/shop">Shop</Link></li><li><Link href={`/shop/${category.id}`}>{category.name}</Link></li></ol></nav>
          <h1 className="title mt-4">{name}</h1>
          <p className="mt-4 text-lg">{product.about}</p>
          <p className="mt-4"><a className="hover:underline" href="#reviews"><Stars product={product} /></a></p>
          <p className="mt-7 text-4xl font-semibold tracking-tight tabular-nums" data-price>{money(price)}</p>
          <div className="mt-6"><p className="mb-2.5 font-medium">Color: <span className="font-normal" data-color-name>{colors[0]}</span></p><div className="dots-big"><Swatches product={product} name="color" /></div></div>
          {sizes && <fieldset className="chips mt-6" data-sizes><legend className="mb-2.5 font-medium">How many</legend>{sizes.map(([text, cost], i) => <label key={text}><input type="radio" name="size" value={text} data-cost={cost} defaultChecked={i === 0} />{text}</label>)}</fieldset>}
          <div className="mt-8 flex gap-2">
            {product.soldOut ? <button className="btn primary xl flex-1" type="button" data-tell>Tell me when it is back</button> : <button className="btn primary xl flex-1" type="button" data-add>Put it in my bag</button>}
            <Save product={product} className="xl" />
          </div>
          <p className="mt-4 text-muted">{product.soldOut ? 'Sold out. The next boat brings more in April.' : `Order before 4 pm and it is on today’s ferry. Free delivery from ${money(shop.freeFrom)}.`}</p>
          <div className="accordion mt-8">
            <details open><summary>What to know</summary><ul className="grid list-disc gap-1.5 ps-5">{product.points.map((point) => <li key={point}>{point}</li>)}</ul></details>
            <details><summary>Size and material</summary><p>{product.made}. {w} by {h} by {d} centimeters, {product.weight} grams.{holds ? ` It holds ${liters(holds)}.` : ` It takes ${liters(product.liters)} of room in a bag.`}</p></details>
            <details><summary>Care and mending</summary><p>{product.care} If something breaks, <Link className="link" href="/workshop">we mend it</Link>.</p></details>
          </div>
        </div>
      </div>

      {holds && (
        <section className="mt-16 px-2 sm:px-4">
          <Packer bags={[id]} color={colors[0]} things={fits[id] ?? packable} inside={fits[id] ? fits[id].slice(0, 2) : undefined} heading={<div><h2 className="text-4xl font-semibold sm:text-5xl">Will your things fit?</h2><p className="mt-3 text-lg">It holds {liters(holds)}. Press or drag to try.</p></div>} />
        </section>
      )}

      <Wrap className="grid gap-x-20 gap-y-10 py-16 sm:py-24 lg:grid-cols-[20rem_1fr]">
        <div className="scroll-mt-28" id="reviews">
          <h2 className="text-4xl font-semibold">{product.rating} out of 5</h2>
          <p className="mt-2 text-muted">From {product.count} people who bought it</p>
          <ul className="mt-6 grid gap-2">{stars.map(([n, share]) => <li className="grid grid-cols-[4.5rem_1fr_2.5rem] items-center gap-3 text-sm" key={n}><span>{n} {n === 1 ? 'star' : 'stars'}</span><progress className="progress sm" max="100" value={share} aria-label={`${n} stars`} /><span className="text-end text-muted tabular-nums">{share}%</span></li>)}</ul>
        </div>
        <ul className="grid content-start divide-y divide-line">{product.reviews.map(([who, n, text]) => <li className="grid gap-2 py-6 first:pt-0" key={who}><p className="text-2xl leading-snug font-medium text-balance">{text}</p><p className="flex items-center gap-3 text-muted"><span className="rating xs" role="img" aria-label={`${n} out of 5`} style={{ '--value': n }} />{who}</p></li>)}</ul>
      </Wrap>

      <Wrap className="pb-20"><h2 className="mb-8 text-4xl font-semibold">Goes well with it</h2><ul className="products">{others.map((other) => <Card product={other} group="more" key={other.id} />)}</ul></Wrap>
    </div>
  )
}
