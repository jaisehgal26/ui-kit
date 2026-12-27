import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LineChart, Numbers, RowChart } from '@/components/charts'
import { Icon } from '@/components/icons'
import { Badge, Facts, Figure, PageHead, Photo, Section } from '@/components/parts'
import { orders, statusColor } from '@/data/orders'
import { productOf, products, stockState } from '@/data/products'
import { days, shortDate } from '@/data/sales'
import { shops } from '@/data/store'
import { dollars, money, number, percent, sum } from '@/lib/format'

export const generateStaticParams = () => products.map(({ id }) => ({ id }))
export const generateMetadata = async ({ params }) => ({ title: productOf((await params).id)?.name })

/* Sample: spreads the pieces sold over 4 weeks, busier on weekends. The total stays exact. */
const spread = (total, seed) => {
  const last = days.slice(-28)
  const weights = last.map((day, i) => (day.market ? 1.7 : 1) + Math.sin(i * 1.3 + seed) * 0.45)
  const all = sum(weights)
  let used = 0
  let seen = 0
  return weights.map((w) => {
    seen += w
    const n = Math.round((seen / all) * total) - used
    used += n
    return n
  })
}

export default async function ProductPage({ params }) {
  const product = productOf((await params).id)
  if (!product) notFound()
  const [text, color] = stockState(product)
  const sold = spread(product.sold, product.price)
  const labels = days.slice(-28).map((day) => shortDate(day.date))
  const share = [0.52, 0.24, 0.16].map((part) => Math.round(product.sold * part))
  const recent = orders.filter((order) => order.lines.some((line) => line.product === product)).slice(0, 4)
  const lasts = Math.floor(product.stock / (product.sold / 28))

  return (
    <>
      <PageHead back={['/products', 'Products']} title={<span className="inline-flex flex-wrap items-center gap-3">{product.name}<Badge color={color}>{text}</Badge></span>} text={product.about}>
        <Link className="btn" href={`/products/${product.id}/edit`}><Icon name="edit" />Edit</Link>
      </PageHead>
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <div>
          <Section>
            <Photo product={product} className="aspect-[4/3] w-full rounded-box" />
            <div className="mt-6">
              <Facts items={[['Price', money(product.price)], ['Costs you', money(product.cost)], ['You keep', `${money(product.price - product.cost)}, ${percent(1 - product.cost / product.price)}`], ['Category', product.category], ['Code', product.sku], ['Options', product.variants.join(', ')]]} />
            </div>
          </Section>
        </div>
        <div className="xl:border-s xl:border-line">
          {product.stock < product.low && (
            <div className="border-t border-line px-5 py-5 sm:px-8">
              <div className={`alert ${color}`}>
                <div><strong>{product.stock ? `${product.stock} left, enough for ${lasts || 'less than one'} ${lasts > 1 ? 'days' : 'day'}.` : 'Sold out.'}</strong> {product.coming ? `${product.coming} more are on their way.` : 'Nothing is on its way yet.'}</div>
                {!product.coming && <Link className="btn sm" href="/stock">Order more</Link>}
              </div>
            </div>
          )}
          <Section title={`${number(product.sold)} sold in 4 weeks`} text={`${dollars(product.sold * product.price)} taken`} action={<Numbers title={`${product.name} sold by day`} head={['Day', 'Sold']} rows={labels.map((day, i) => [day, sold[i]])} />}>
            <LineChart label={`${product.sold} pieces sold in 4 weeks`} labels={labels} series={[{ name: 'Sold', color: 'var(--chart-1)', values: sold }]} height="13rem" />
          </Section>
          <Section>
            <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3">
              <Figure name="In stock" value={number(product.stock)} note={`Order more below ${product.low}`} />
              <Figure name="On the way" value={number(product.coming)} />
              <Figure name="Stock lasts" value={product.stock ? (lasts > 60 ? '2 months or more' : lasts ? `${lasts} ${lasts === 1 ? 'day' : 'days'}` : 'Under a day') : 'Sold out'} />
            </dl>
          </Section>
          <Section title="Where it sells">
            <RowChart rows={shops.map((shop, i) => [shop.name, share[i] ?? product.sold - sum(share), shop.color])} />
          </Section>
          <Section title="Latest orders">
            {recent.length ? (
              <ul className="list plain">
                {recent.map((order) => (
                  <li key={order.number}>
                    <Link className="font-medium tabular-nums hover:underline" href={`/orders/${order.number}`}>{order.number}</Link>
                    <span className="flex-1 truncate">{order.customer.name}</span>
                    <span className="text-sm text-muted max-sm:hidden">{order.day}</span>
                    <Badge color={statusColor[order.status]}>{order.status}</Badge>
                  </li>
                ))}
              </ul>
            ) : <p className="text-muted">No orders this week.</p>}
          </Section>
        </div>
      </div>
    </>
  )
}
