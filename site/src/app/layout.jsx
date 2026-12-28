import { themes } from '@jaisehgal26/ui-kit/docs'
import Behavior from '@/components/behavior'
import './globals.css'

export const metadata = {
  metadataBase: new URL('https://ui-kit.jaisehgal.com'),
  icons: { apple: '/icon-180.png' },
}

/* Runs before the first paint, so a saved theme never flashes. Also keeps open tabs and preview frames in step. */
const early = `(() => {
  const names = ${JSON.stringify(themes.map(([name]) => name))}
  const root = document.documentElement
  const applyChoices = () => {
    let saved = {}
    try { saved = localStorage } catch {}
    root.dataset.theme = names.includes(saved.theme) ? saved.theme : 'wine'
    root.dataset.mode = saved.mode || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  }
  // The tab icon has the cut and color of the theme. Made here, so React leaves it alone.
  const link = document.createElement('link')
  link.rel = 'icon'
  const applyIcon = () => { link.href = '/icons/' + root.dataset.theme + '.svg' }
  applyChoices()
  applyIcon()
  document.head.append(link)
  new MutationObserver(applyIcon).observe(root, { attributeFilter: ['data-theme'] })
  addEventListener('storage', applyChoices)
})()`

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="wine" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: early }} />
      </head>
      <body className="min-h-dvh">
        {children}
        <Behavior />
      </body>
    </html>
  )
}
