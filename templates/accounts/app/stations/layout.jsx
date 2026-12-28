import { Brand } from '@/components/brand'
import { Theme } from '@/components/theme'

/* Step by step: large questions, one at a time */
export default function Layout({ children }) {
  return (
    <div className="stations mx-auto grid min-h-dvh max-w-[60rem] grid-rows-[auto_1fr] gap-10 px-5 py-5 sm:px-10 sm:py-8">
      <header className="flex items-center justify-between"><Brand /><Theme /></header>
      <main id="content" className="pb-16 sm:pt-8">{children}</main>
    </div>
  )
}
