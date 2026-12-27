import { PageHead, Wrap } from '@/components/parts'
import { Goods } from '@/components/shelf'

export const metadata = { title: 'Everything' }

export default function Shop() {
  return <><PageHead title="Everything we sell" text="Eighteen things. We would rather make one more color than one more thing." /><Wrap className="pb-24"><Goods /></Wrap></>
}
