import { notFound } from 'next/navigation'
import { PageHead, Wrap } from '@/components/parts'
import { Goods } from '@/components/shelf'
import { categories } from '@/data/products'

export const generateStaticParams = () => categories.map(({ id }) => ({ category: id }))
const find = async (params) => { const { category } = await params; return categories.find(({ id }) => id === category) }
export const generateMetadata = async ({ params }) => { const category = await find(params); return { title: category?.name, description: category?.text } }

export default async function Category({ params }) {
  const category = await find(params)
  if (!category) notFound()
  return <><PageHead title={category.title} text={category.text} /><Wrap className="pb-24"><Goods category={category.name && category.id} /></Wrap></>
}
