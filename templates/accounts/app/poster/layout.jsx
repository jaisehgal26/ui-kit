import { Brand } from '@/components/brand'
import { Theme } from '@/components/theme'
import { Valley } from '@/components/view'

/* Full picture: the valley behind, the form in front */
export default function Layout({ children }) {
  return (
    <div className="relative isolate grid min-h-dvh grid-rows-[auto_1fr]">
      <div className="fixed inset-0 -z-10"><Valley /></div>
      <header className="flex items-center justify-between px-5 py-5 text-white sm:px-10 sm:py-8"><Brand /><Theme className="text-white" /></header>
      <main id="content" className="grid items-end px-3 pt-40 pb-3 sm:px-10 sm:pt-6 sm:pb-10 lg:items-center">
        <div className="card w-full p-6 shadow-[0_40px_80px_-20px_#000a] sm:w-fit sm:min-w-[29rem] sm:p-9 lg:ms-[4vw]">{children}</div>
      </main>
    </div>
  )
}
