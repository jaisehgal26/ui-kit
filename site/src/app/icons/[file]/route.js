import { gems, icon } from '@/lib/carat'

export const dynamic = 'force-static'
export const dynamicParams = false
export const generateStaticParams = () => gems.map(({ theme }) => ({ file: `${theme}.svg` }))
export async function GET(_, { params }) {
  const { file } = await params
  return new Response(icon(file.replace('.svg', '')), { headers: { 'Content-Type': 'image/svg+xml' } })
}
