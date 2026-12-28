import Link from 'next/link'
import { AccountMenu } from '@/components/account-menu'
import { Brand } from '@/components/brand'
import { Theme } from '@/components/theme'

export default function Layout({ children }) {
  return (
    <div className="mx-auto max-w-[68rem] px-5 py-5 sm:px-8 sm:py-8">
      <header className="flex flex-wrap items-center gap-x-6 gap-y-3"><Brand /><div className="max-sm:order-1 max-sm:w-full"><AccountMenu /></div><div className="ms-auto flex items-center gap-1"><Theme /><Link className="btn" href="/ticket/sign-in">Sign out</Link></div></header>
      <main id="content" className="pt-12 pb-20 sm:pt-16">{children}</main>
    </div>
  )
}
