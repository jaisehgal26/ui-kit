import { PageHead, Wrap } from '@/components/parts'
import { Goods } from '@/components/shelf'

export const metadata = { title: 'Search' }

export default function Search() {
  return <><PageHead title="Search" /><Wrap className="pb-24"><Goods search /></Wrap></>
}
