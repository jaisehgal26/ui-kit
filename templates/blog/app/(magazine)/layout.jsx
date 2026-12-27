import { Footer, Header } from '@/components/shared'

export default function MagazineLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}
