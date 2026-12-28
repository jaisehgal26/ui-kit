import { Brand } from '@/components/brand'
import { Theme } from '@/components/theme'
import { trip } from '@/data/account'

const Row = ({ name, children, ...rest }) => <div><dt className="text-sm text-muted">{name}</dt><dd className="mt-0.5 font-display text-2xl leading-tight break-words" {...rest}>{children}</dd></div>

/* Centered: the form on a ticket. The stub prints what you type: see data-print in lib/app.js. */
export default function Layout({ children }) {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr] gap-6 px-4 py-5 sm:px-8">
      <header className="flex items-center justify-between"><Brand /><Theme /></header>
      <main id="content" className="mx-auto grid w-full max-w-[56rem] content-center pb-10">
        <div className="ticket">
          <div className="grid place-items-center">{children}</div>
          <aside className="stub deep grid content-between gap-8" aria-hidden="true">
            <dl className="grid gap-5 max-lg:grid-cols-2">
              <div className="max-lg:col-span-2"><Row name="Passenger" data-print>You</Row></div>
              <Row name="From">{trip.from}<span className="block font-sans text-sm text-muted">{trip.leaves}</span></Row>
              <Row name="To">{trip.to}<span className="block font-sans text-sm text-muted">{trip.arrives}</span></Row>
              <Row name="Coach">{trip.coach}</Row>
              <Row name="Berth">{trip.berth}</Row>
            </dl>
            <div className="bars" />
          </aside>
        </div>
      </main>
    </div>
  )
}
