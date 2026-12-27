import { notFound } from 'next/navigation'
import { ProductForm } from '@/components/product-form'
import { productOf, products } from '@/data/products'

export const generateStaticParams = () => products.map(({ id }) => ({ id }))
export const generateMetadata = async ({ params }) => ({ title: `Edit ${productOf((await params).id)?.name}` })

export default async function EditProduct({ params }) {
  const product = productOf((await params).id)
  if (!product) notFound()
  return <ProductForm product={product} />
}
