import { PageHead, Wrap } from '@/components/parts'
import { Scene } from '@/components/scene'
import { looks } from '@/data/shop'

export const metadata = { title: 'Lookbook', description: 'One weekend, three pictures, and everything in them.' }

export default function Lookbook() {
  return <><PageHead title="One weekend" text="Three pictures. Everything in them comes from the shop, so press what you like." /><Wrap className="grid gap-20 pb-24 sm:gap-28">{looks.map((look) => <Scene look={look} key={look.id} />)}</Wrap></>
}
