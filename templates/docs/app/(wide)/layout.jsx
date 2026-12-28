import { Footer, Header, Panels } from '@/components/shared'

export default function WideLayout({ children }) {
  return (
    <>
      <Header />
      <main id="content">{children}</main>
      <Footer />
      <Panels />
    </>
  )
}
