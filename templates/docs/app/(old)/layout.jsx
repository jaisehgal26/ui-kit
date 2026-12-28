import { Footer, Header, Panels, Sidebar } from '@/components/shared'

export default function OldLayout({ children }) {
  return (
    <>
      <Header />
      <div className="docframe">
        <nav className="sidenav side" aria-label="Pages" data-nav><Sidebar section="v2" /></nav>
        <main id="content">{children}</main>
      </div>
      <Footer />
      <Panels section="v2" />
    </>
  )
}
