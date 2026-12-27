import './globals.css'
import Behavior from '@/components/behavior'
import { store } from '@/data/store'

export const metadata = {
  title: { default: store.name, template: `%s | ${store.name}` },
  description: 'The back office for a small company with several shops.',
  icons: { icon: '/icon.svg' },
}

/* Runs before the page is painted, so a saved theme never flashes. */
const early = `try{var r=document.documentElement,s=localStorage;if(s.theme)r.dataset.theme=s.theme;if(s.mode)r.dataset.mode=s.mode;if(s.nav)r.dataset.nav=s.nav}catch(e){}`

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="wine" suppressHydrationWarning>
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
