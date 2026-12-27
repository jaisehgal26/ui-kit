import Link from 'next/link'
import { Card, PageHead, Wrap } from '@/components/parts'
import { products } from '@/data/products'

export const metadata = { title: 'Saved things' }

export default function Saved() {
  return (
    <>
      <PageHead title="Saved for later" text="Kept in this browser, so nobody else sees it." />
      <Wrap className="pb-24">
        <h2 className="sr-only">Your list</h2>
        <ul className="products" data-saved-list>{products.map((product) => <Card product={product} group="saved" key={product.id} />)}</ul>
        <div className="empty" data-saved-empty hidden><h2 className="empty-title">Nothing saved yet</h2><p>Press the heart on anything you like.</p><Link className="btn primary" href="/shop">See everything</Link></div>
      </Wrap>
    </>
  )
}
