import './globals.css'
import { Sprite } from '@/components/art'
import Behavior from '@/components/behavior'
import { Shell } from '@/components/shell'
import { colorOf, products } from '@/data/products'
import { shop } from '@/data/shop'

export const metadata = {
  title: { default: `${shop.name}: pack it before you buy it`, template: `%s | ${shop.name}` },
  description: shop.about,
  icons: { icon: '/icon.svg' },
}

/* Runs before the page is painted, so a saved theme never flashes. */
const early = `try{var r=document.documentElement,s=localStorage;if(s.theme)r.dataset.theme=s.theme;if(s.mode)r.dataset.mode=s.mode}catch(e){}`

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="peacock" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: early }} /></head>
      <body style={Object.fromEntries(products.map((p) => [`--art-${p.id}`, colorOf(p.colors[0])]))}>
        <Sprite />
        <Shell>{children}</Shell>
        <Behavior />
      </body>
    </html>
  )
}
