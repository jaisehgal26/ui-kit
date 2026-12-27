import Link from 'next/link'
import { Cast, Curtain, PageHead, Wrap } from '@/components/parts'

export const metadata = { title: 'One evening' }

const Text = ({ children, mine, note }) => <div className={`chat ${mine ? 'mine primary' : ''}`}><p>{children}</p><small>{note}</small></div>
const day = [
  ['4:52', 'Tomas has a fever', 'He is on the grill at five. He texts one word to the restaurant’s number: SICK. He does not have to call anyone, and he goes back to bed.', <><Text note="Tomas Lund, 4:52 pm">SICK</Text><Text mine note="To Tomas, 4:52 pm">Get well soon, Tomas. We will find someone for the grill.</Text></>],
  ['4:53', 'Rafa is asked, and says no', 'Rafa has the fewest hours this week, so he comes first. He is at his sister’s wedding. No is a fine answer.', <><Text mine note="To Rafa, 4:53 pm">Hi Rafa, can you work the grill tonight, 5 pm to 11 pm? It pays $124.</Text><Text note="Rafa Ortiz, 4:55 pm">Sorry, away this weekend</Text></>],
  ['4:59', 'Ines is on her way', 'She lives four minutes from the kitchen. The shift has been open for seven minutes.', <><Text mine note="To Ines, 4:55 pm">Hi Ines, can you work the grill tonight, 5 pm to 11 pm? It pays $124.</Text><Text note="Ines Duarte, 4:59 pm">Yes, on my way</Text></>],
]
const night = [
  ['5:00', 'Dana finds out', 'She owns Marrow, and she has been checking the fish. One line on her phone tells her that the grill was open and is covered.', <Cast items={[['Grill, until 5 pm', 'Tomas Lund'], ['Grill, from 5 pm', 'Ines Duarte']]} />],
  ['8:30', 'Sixty seats, sixty plates', 'Six names on the sheet, six people in the room. Nobody at the tables knows that anything happened.', <Cast items={[['Shifts tonight', '6'], ['Covered', '6'], ['Calls Dana made', 'None']]} />],
  ['11:10', 'Ines gets paid', 'Her six hours are already in the payroll file, with the right rate and the right day.', <Cast items={[['Ines Duarte, grill', '6 hours'], ['Rate', '$19.00'], ['Late start, extra', '$10.00'], ['Pay', '$124.00']]} />],
]

const Hour = ({ time, title, text, children }) => (
  <article className="grid gap-x-16 gap-y-8 border-t border-line py-14 sm:py-20 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
    <div className="grid items-start gap-x-12 gap-y-4 sm:grid-cols-[14rem_minmax(0,1fr)]">
      <p className="font-display text-6xl leading-none font-medium tracking-tighter tabular-nums sm:text-7xl">{time}</p>
      <div><h2 className="text-3xl sm:text-4xl">{title}</h2><p className="mt-4 max-w-[46ch] text-lg text-muted">{text}</p></div>
    </div>
    <div className="grid content-start gap-3">{children}</div>
  </article>
)

export default function Evening() {
  return (
    <>
      <PageHead title="One Friday at Marrow, by the clock" text="A restaurant with sixty seats, six people on the sheet, and a cook with a fever eight minutes before his shift."><Link className="btn primary lg" href="/start">Start free</Link><Link className="btn lg" href="/product">How it works</Link></PageHead>
      <Wrap className="pb-8">{day.map(([time, title, text, look]) => <Hour {...{ time, title, text }} key={time}>{look}</Hour>)}</Wrap>
      <section className="stage" data-mode="dark"><Wrap className="py-8">{night.map(([time, title, text, look]) => <Hour {...{ time, title, text }} key={time}>{look}</Hour>)}</Wrap></section>
      <Wrap className="py-20 sm:py-28"><p className="max-w-[24ch] font-display text-4xl leading-tight font-medium tracking-tight text-balance sm:text-5xl">Marrow is one of 1,840 places. The evening was made up, but only just.</p><Link className="link mt-6 inline-block" href="/customers/marrow">Read what Dana says</Link></Wrap>
      <Curtain title="What does your Friday look like?" />
    </>
  )
}
