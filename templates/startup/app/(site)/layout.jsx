import { Footer } from '@/components/footer'
import { Header } from '@/components/header'

export default function Layout({ children }) {
  return (
    <>
      <a className="btn primary sr-only z-50 focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#content">Skip to the page</a>
      <Header />
      <main id="content">{children}</main>
      <Footer />
    </>
  )
}
