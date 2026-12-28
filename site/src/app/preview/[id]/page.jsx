import { templates } from '@jaisehgal26/ui-kit/docs'

export const dynamicParams = false
export const generateStaticParams = () => templates.map(({ id }) => ({ id }))
const find = async (params) => {
  const { id } = await params
  return templates.find((t) => t.id === id)
}
export async function generateMetadata({ params }) {
  const { name } = await find(params)
  return { title: `${name} preview | UI Kit`, robots: 'noindex' }
}

/* A single-page template on its own, for the preview frames */
export default async function Page({ params }) {
  const { html } = await find(params)
  return <div data-preview="" dangerouslySetInnerHTML={{ __html: html }} />
}
