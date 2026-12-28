import { gems, icon } from '../../carat.js'

export const getStaticPaths = () => gems.map(({ theme }) => ({ params: { theme } }))
export const GET = ({ params }) => new Response(icon(params.theme), { headers: { 'Content-Type': 'image/svg+xml' } })
