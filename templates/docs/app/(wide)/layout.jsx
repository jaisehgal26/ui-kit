import { Footer, Header, Panels } from '@/components/shared'

export default function WideLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <Panels />
    </>
  )
}
