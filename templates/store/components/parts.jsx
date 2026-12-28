import Link from 'next/link'
import { colorOf } from '@/data/products'
import { shop } from '@/data/shop'
import { liters, money, plural } from '@/lib/format'
import { Art } from './art'
import { Icon } from './icons'

export const Wrap = ({ className = '', ...rest }) => <div className={`mx-auto max-w-[92rem] px-4 sm:px-8 ${className}`} {...rest} />

export function PageHead({ title, text, children }) {
  return (
    <Wrap className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5 pt-10 pb-8 sm:pt-14">
      <div><h1 className="title">{title}</h1>{text && <p className="mt-4 max-w-[52ch] text-lg text-muted">{text}</p>}</div>
      {children}
    </Wrap>
  )
}

export const Save = ({ product, className = '' }) => <button className={`btn icon ghost save ${className}`} type="button" aria-pressed="false" data-save={product.id} aria-label={`Save ${product.name}`}><Icon name="heart" className="size-5" /></button>

export function Swatches({ product, name, size = 'xs', chosen = product.colors[0] }) {
  return (
    <fieldset className={`shades ${size}`} data-colors>
      <legend className="sr-only">Color of the {product.name.toLowerCase()}</legend>
      {product.colors.map((color) => <label style={{ '--shade': colorOf(color) }} title={color} key={color}><input className="sr-only" type="radio" name={name} value={color} data-hex={colorOf(color)} defaultChecked={color === chosen} /><span className="sr-only">{color}</span></label>)}
    </fieldset>
  )
}

/* One product in a list. It stands on a ground in its own color. */
export function Card({ product, color = product.colors[0], group = 'list', wide = false }) {
  const { id, name, price, sizes, category, isNew, soldOut } = product
  return (
    <li
      className={`product ${wide ? 'wide' : ''}`} style={{ '--c': colorOf(color) }}
      data-product={id} data-color={color} data-size={sizes?.[0][0]} data-name={name} data-category={category} data-price={price} data-colors-all={product.colors.join('|')} data-new={isNew || undefined} data-sold-out={soldOut || undefined} data-rating={product.rating * product.count}
    >
      <div className="ground">
        <Link href={`/products/${id}`} tabIndex={-1} aria-hidden="true"><Art id={id} /></Link>
        {(isNew || soldOut) && <span className="note">{soldOut ? 'Back in April' : 'New'}</span>}
        <Save product={product} />
        {!soldOut && <button className="btn icon neutral quick" type="button" data-add aria-label={`Put ${name} in your bag`}><Icon name="plus" className="size-5" /></button>}
      </div>
      <div className="flex items-start justify-between gap-3 pt-3.5">
        <div><h3 className="text-lg leading-tight font-medium"><Link className="hover:underline hover:underline-offset-4" href={`/products/${id}`}>{name}</Link></h3><p className="mt-0.5 text-muted">{sizes ? 'From ' : ''}{money(price)}</p></div>
        <Swatches product={product} name={`color-${group}-${id}`} chosen={color} />
      </div>
    </li>
  )
}

/* Goods sticking out of a bag. The script fills it with what you chose. */
export function Bag({ bag = 'dock-tote', color = 'Harbor blue', className = '', live, goods = [] }) {
  return (
    <div className={`holder ${className}`} data-holder={bag} data-live-bag={live} aria-hidden="true">
      <div className="holder-goods">{goods}</div>
      <Art id={bag} color={colorOf(color)} />
    </div>
  )
}

export const Stars = ({ product }) => <span className="inline-flex items-center gap-2"><span className="rating sm" role="img" aria-label={`${product.rating} out of 5`} style={{ '--value': product.rating }} /><span className="text-muted">{plural(product.count, 'review')}</span></span>

export const Free = () => <><progress className="progress" max={shop.freeFrom} value="0" data-free-bar aria-label="Toward free delivery" /><p className="text-sm text-muted" data-free-text>Free delivery from {money(shop.freeFrom)}</p></>

/* What the bag costs. The script fills in the numbers. */
export function Sums({ delivery }) {
  return (
    <dl className="sums" data-live="sums">
      <div><dt>Goods</dt><dd data-sum="goods" /></div>
      <div data-sum-row="less" hidden><dt>Code <span data-sum="code" /></dt><dd data-sum="less" /></div>
      <div><dt>Delivery{delivery && <span data-sum="delivery-name" />}</dt><dd data-sum="delivery" /></div>
      <div className="sums-total"><dt>Total</dt><dd data-sum="total" /></div>
    </dl>
  )
}

export { liters, money }
