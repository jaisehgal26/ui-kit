import { Nav } from '@/components/nav'
import { Wrap } from '@/components/parts'
import { me } from '@/data/shop'

export default function AccountLayout({ children }) {
  return (
    <Wrap className="pt-10 pb-24 sm:pt-14">
      <h1 className="title">Hello, {me.name.split(' ')[0]}</h1>
      <nav className="tabs mt-7 mb-10" aria-label="Your account"><Nav exact className="tab" links={[['/account', 'Orders'], ['/account/addresses', 'Addresses'], ['/account/details', 'Details']]} /></nav>
      {children}
    </Wrap>
  )
}
