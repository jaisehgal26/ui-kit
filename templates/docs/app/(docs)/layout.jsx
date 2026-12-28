import { Footer, Header, Panels, Sidebar } from '@/components/shared'

export default function DocsLayout({ children }) {
  return (
    <>
      <Header />
      <div className="docframe">
        <nav className="sidenav side" aria-label="Pages" data-nav><Sidebar /></nav>
        <main id="content">{children}</main>
      </div>
      <Footer />
      <Panels />
    </>
  )
}
