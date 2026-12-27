import './globals.css'
import Behavior from '@/components/behavior'
import { site } from '@/data/site'

export const metadata = {
  title: { default: `${site.name}: sign in, four ways`, template: `%s | ${site.name}` },
  description: site.about,
  icons: { icon: '/icon.svg' },
}

/* Runs before the page is painted, so a saved theme never flashes. The train drives in once per visit. */
const early = `try{var r=document.documentElement,s=localStorage;if(s.theme)r.dataset.theme=s.theme;if(s.mode)r.dataset.mode=s.mode;if(sessionStorage.seen)r.dataset.seen=''}catch(e){}`

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="royal" suppressHydrationWarning>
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
