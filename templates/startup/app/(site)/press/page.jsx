import { Icon, Logo } from '@/components/icons'
import { Cast, PageHead, Wrap } from '@/components/parts'
import { coverage, facts } from '@/data/company'
import { site } from '@/data/site'

export const metadata = { title: 'Press' }

export default function Press() {
  return (
    <>
      <PageHead title="For people on a deadline" text="Facts, logos and someone who picks up the phone."><a className="btn primary lg" href={`mailto:${site.press}`}>{site.press}</a><a className="btn lg" href={`tel:${site.phone.replaceAll(' ', '')}`}>{site.phone}</a></PageHead>
      <Wrap className="grid gap-x-20 gap-y-20 pb-28">
        <section className="grid gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]"><h2 className="text-4xl sm:text-5xl">The facts</h2><Cast items={facts} className="text-lg" /></section>
        <section className="grid gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <h2 className="text-4xl sm:text-5xl">In one sentence</h2>
          <div><p className="text-xl">{site.about}</p><button className="btn mt-5" type="button" data-copy={site.about}>Copy the sentence</button></div>
        </section>
        <section>
          <h2 className="mb-8 text-4xl sm:text-5xl">The logo</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {[['paper !rounded-card', 'light'], ['stage rounded-card', 'dark'], ['rounded-card bg-accent text-accent-content', 'light']].map(([look, mode]) => <div className={`grid h-52 place-items-center ${look}`} data-mode={mode} key={look}><span style={look.includes('accent') ? { '--ui-accent': 'currentColor' } : undefined} className="flex items-center gap-3 font-display text-3xl font-semibold tracking-tight"><Logo className="size-11" />{site.name}</span></div>)}
          </div>
          <p className="mt-6 max-w-[60ch] text-muted">Two circles: one on stage, one ready to step in. Please leave some room around them, and do not turn or squeeze them. The name is written with one capital letter.</p>
          <a className="btn mt-5" href="/icon.svg" download="understudy-logo.svg"><Icon name="down" />Download the mark</a>
        </section>
        <section><h2 className="mb-8 text-4xl sm:text-5xl">Others about us</h2><ul className="border-b border-line">{coverage.map(([where, title, when]) => <li className="grid items-baseline gap-x-8 gap-y-1 border-t border-line py-5 sm:grid-cols-[1fr_2fr_9rem]" key={title}><span className="text-muted">{where}</span><span className="font-display text-xl font-medium">{title}</span><span className="text-sm text-muted sm:text-end">{when}</span></li>)}</ul></section>
      </Wrap>
    </>
  )
}
