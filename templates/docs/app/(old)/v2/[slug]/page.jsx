import { notFound } from 'next/navigation'
import { Doc } from '@/components/doc'
import { pageOf, pagesIn } from '@/lib/pages'

export const dynamicParams = false
export const generateStaticParams = () => pagesIn('v2').map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }) {
  const { slug } = await params
  const page = pageOf('v2', slug)
  return { title: page && `${page.title} (version 2)`, description: page?.summary }
}

export default async function OldPage({ params }) {
  const { slug } = await params
  const page = pageOf('v2', slug)
  if (!page) notFound()
  return <Doc page={page} />
}
