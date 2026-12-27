import './globals.css'
import Behavior from '@/components/behavior'
import { site } from '@/data/site'

export const metadata = {
  title: { default: `${site.name}, a magazine about sound`, template: `%s | ${site.name}` },
  description: site.about,
  icons: { icon: '/icon.svg' },
  alternates: { types: { 'application/rss+xml': '/feed.xml' } },
}

/* Runs before the page is painted, so a saved theme never flashes. */
const early = `try{var r=document.documentElement,s=localStorage;if(s.theme)r.dataset.theme=s.theme;if(s.mode)r.dataset.mode=s.mode;if(s.text)r.dataset.text=s.text}catch(e){}`

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="amethyst" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: early }} />
      </head>
      <body>
        {children}
        <Behavior />
      </body>
    </html>
  )
}
