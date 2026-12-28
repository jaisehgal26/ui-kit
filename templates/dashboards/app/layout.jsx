import './globals.css'
import Behavior from '@/components/behavior'
import { desks } from '@/data/desks'

export const metadata = {
  title: { default: 'Six dashboards', template: '%s | Six dashboards' },
  description: 'Six small dashboards for a clinic, a hotel, a delivery fleet, a household budget, a school and a house with solar panels.',
  icons: { icon: '/icon.svg' },
}

/* Runs before the page is painted, so the right theme never flashes. Each dashboard remembers its own. */
const first = Object.fromEntries(desks.map(({ id, theme, mode }) => [id, [theme, mode]]))
const early = `try{var r=document.documentElement,s=localStorage,f=${JSON.stringify(first)},d=(location.pathname.match(/\\b(${desks.map((desk) => desk.id).join('|')})\\b/)||['start'])[0],g=f[d]||['royal'],m=s['mode-'+d]||g[1]||s.mode;r.dataset.theme=s['theme-'+d]||g[0];if(m)r.dataset.mode=m}catch(e){}`

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="royal" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: early }} />
      </head>
      <body>
        <a className="btn primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#content">Skip to the page</a>
        {children}
        <Behavior />
      </body>
    </html>
  )
}
