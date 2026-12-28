import { Brand } from './brand'
import { Valley } from './view'

/* A full page for one short message */
export function Notice({ title, text, children }) {
  return (
    <div className="relative isolate grid min-h-dvh grid-rows-[auto_1fr] text-white">
      <div className="fixed inset-0 -z-10"><Valley /></div>
      <header className="px-5 py-5 sm:px-10 sm:py-8"><Brand /></header>
      <main id="content" className="mx-auto w-full max-w-3xl px-5 pt-[10vh] text-center"><h1 className="mx-auto max-w-xl text-5xl text-balance sm:text-7xl">{title}</h1><p className="mx-auto mt-5 max-w-[46ch] text-lg">{text}</p><div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div></main>
    </div>
  )
}
