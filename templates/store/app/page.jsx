import Link from 'next/link'
import { Packer } from '@/components/packer'
import { Bag, Card, Wrap } from '@/components/parts'
import { Scene } from '@/components/scene'
import { categories, products } from '@/data/products'
import { looks } from '@/data/shop'
import { Art } from '@/components/art'
import { colorOf, productOf } from '@/data/products'

const aisle = { bags: [['weekender', 'Harbor blue'], ['net-bag', 'Rust'], ['rolltop-backpack', 'Moss']], table: [['coffee-pot', 'Rust'], ['enamel-mug', 'Chalk'], ['stoneware-bowl', 'Harbor blue']], home: [['storm-lantern', 'Sun'], ['wool-blanket', 'Moss'], ['tin-candle', 'Rust']] }

export default function Home() {
  const fresh = ['stoneware-bowl', 'rolltop-backpack', 'coffee-pot', 'rope-mat'].map(productOf)
  const loved = products.filter((p) => p.best)
  return (
    <>
      <div className="px-2 sm:px-4">
        <Packer heading={<div><h1 className="title">Pack it before you buy it</h1><p className="mt-3 max-w-[38ch] text-lg">Put things in the bag. When it is full, you know which one you need.</p></div>} />
      </div>

      <Wrap className="py-16 sm:py-24">
        <nav className="aisles" aria-label="Departments">
          {categories.map(({ id, name }) => (
            <Link href={`/shop/${id}`} key={id}>
              <span>{name}</span><small>{products.filter((p) => p.category === id).length} things</small>
              <i aria-hidden="true">{aisle[id].map(([thing, color]) => <Art id={thing} color={colorOf(color)} key={thing} />)}</i>
            </Link>
          ))}
        </nav>
      </Wrap>

      <Wrap className="pb-16 sm:pb-24">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4"><h2 className="text-4xl font-semibold sm:text-5xl">Just off the boat</h2><Link className="link text-lg" href="/shop">See everything</Link></div>
        <ul className="products">{fresh.map((product, i) => <Card product={product} group="new" color={product.colors[i % product.colors.length]} key={product.id} />)}</ul>
      </Wrap>

      <Wrap className="pb-16 sm:pb-24"><Scene look={looks[0]} /></Wrap>

      <section className="px-2 sm:px-4">
        <div className="mend">
          <div className="max-w-xl">
            <h2 className="text-4xl font-semibold sm:text-6xl">Break it. We mend it.</h2>
            <p className="mt-5 text-lg">Straps, zips, seals, wicks. If we sold it, we mend it for the price of the parts, for as long as you own it. Last year 1,140 bags came back to the island, and 1,131 left again.</p>
            <Link className="btn neutral xl mt-8" href="/workshop">See the workshop</Link>
          </div>
          <Bag bag="dock-tote" color="Rust" className="mend-bag" />
        </div>
      </section>

      <Wrap className="py-16 sm:py-24">
        <h2 className="mb-8 text-4xl font-semibold sm:text-5xl">What people come back for</h2>
        <ul className="products">{loved.map((product) => <Card product={product} group="best" wide={product.wide} key={product.id} />)}</ul>
      </Wrap>
    </>
  )
}
