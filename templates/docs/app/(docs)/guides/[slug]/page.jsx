import { notFound } from 'next/navigation'
import { Doc } from '@/components/doc'
import { pageOf, pagesIn } from '@/lib/pages'

export const dynamicParams = false
export const generateStaticParams = () => pagesIn('guides').map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }) {
  const { slug } = await params
  const page = pageOf('guides', slug)
  return { title: page && `${page.title}`, description: page?.summary }
}

export default async function Guide({ params }) {
  const { slug } = await params
  const page = pageOf('guides', slug)
  if (!page) notFound()
  return <Doc page={page} />
}
