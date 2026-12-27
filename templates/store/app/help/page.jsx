import Link from 'next/link'
import { PageHead, Wrap } from '@/components/parts'
import { questions, shop } from '@/data/shop'

export const metadata = { title: 'Delivery and returns' }

export default function Help() {
  return (
    <>
      <PageHead title="Delivery, returns and the rest" text="The short answers. If yours is missing, ask us." />
      <Wrap className="grid gap-x-16 gap-y-12 pb-24 lg:grid-cols-[1.4fr_1fr]">
        <div className="accordion lg self-start">{questions.map(([id, question, answer], i) => <details id={id} open={i === 0} key={id}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        <div>
          <h2 className="text-3xl font-semibold">Ask us</h2><p className="mt-2 text-muted">We answer between two ferries, usually within a few hours.</p>
          <form className="mt-6 grid gap-4" data-done="Sent. We answer by email.">
            <label className="validate">Email<input className="input" type="email" name="email" autoComplete="email" required /><small>Enter an email address, like name@example.com</small></label>
            <label className="field">Order number, if you have one<input className="input" name="number" inputMode="numeric" /></label>
            <label className="validate">Question<textarea className="textarea" name="question" rows={4} required /><small>Tell us what happened</small></label>
            <button className="btn primary justify-self-start">Send</button>
          </form>
          <p className="mt-8"><a className="link" href={`mailto:${shop.email}`}>{shop.email}</a><span className="block text-muted">{shop.phone}, 9 am to 4 pm</span></p>
          <p className="mt-3"><Link className="link" href="/track">Follow an order</Link></p>
        </div>
      </Wrap>
    </>
  )
}
