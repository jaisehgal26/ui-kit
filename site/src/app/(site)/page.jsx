import { charts, colors, components, sizes, styles, themes } from '@jaisehgal26/ui-kit/docs'
import '@jaisehgal26/ui-kit/maps.js'
import { chart } from '@jaisehgal26/ui-kit/charts.js'
import Carat from '@/components/carat'
import HomeBehavior from '@/components/home-behavior'
import Link from '@/components/link'
import Projects from '@/components/projects'
import projects from '@/generated/templates.json'
import { css, meta } from '@/lib/react'

/* What the word wheels in the opening can make. Each word is a class. */
const radios = (name, words, on, className = '') => words.map((word, i) => `<label${className}><input type="radio" name="${name}"${i === on ? ' checked' : ''}>${word}</label>`).join('')
const makes = {
  avatar: '<span class="{class}" role="img" aria-label="Jai Sehgal">JS</span>',
  badge: '<span class="{class}">Paid</span>',
  btn: '<button type="button" class="{class}">Save changes</button>',
  alert: '<div class="{class}"><div><strong>On its way.</strong> Your order left today.</div></div>',
  card: '<div class="{class}"><h3 class="card-title">Closing at six</h3><p>Two orders left to pack.</p></div>',
  toggle: '<input type="checkbox" role="switch" class="{class}" aria-label="Gift wrap" checked>',
  checkbox: '<input type="checkbox" class="{class}" aria-label="Gift wrap" checked>',
  radio: '<input type="radio" class="{class}" aria-label="Gift wrap" checked>',
  rating: `<fieldset class="{class}"><legend class="sr-only">Rate the mug</legend>${[1, 2, 3, 4, 5].map((n) => `<input type="radio" name="make-rating" value="${n}" aria-label="${n === 1 ? '1 star' : `${n} stars`}"${n === 4 ? ' checked' : ''}>`).join('')}</fieldset>`,
  range: '<input type="range" class="{class} w-52" min="0" max="100" value="60" aria-label="Candle brightness">',
  progress: '<progress class="{class} w-52" value="60" max="100" aria-label="Orders packed">60%</progress>',
  radial: '<div class="{class}" role="progressbar" aria-label="Orders packed" aria-valuenow="72" style="--value:72">72%</div>',
  loading: '<span class="{class}" role="status" aria-label="Loading"></span>',
  status: '<span class="{class}" role="img" aria-label="Online"></span>',
  input: '<input class="{class} w-52" placeholder="Your name" aria-label="Your name">',
  select: '<select class="{class} w-52" aria-label="Roast"><option>Dark roast</option><option>Light roast</option></select>',
  tabs: `<div class="{class}" role="radiogroup" aria-label="Range">${radios('make-tabs', ['Day', 'Week', 'Month'], 0, ' class="tab"')}</div>`,
  chips: `<form class="{class}">${radios('make-chips', ['All', 'New', 'Packed'], 1)}</form>`,
  steps: '<ol class="{class} w-60"><li>Cart</li><li aria-current="step">Shipping</li><li>Payment</li></ol>',
  pagination: '<nav class="{class}" aria-label="Pages"><button type="button">1</button><button type="button" aria-current="page">2</button><button type="button">3</button></nav>',
}
const styled = components.filter((c) => c.uses.includes('style')).map((c) => c.base)
const wheels = [
  ['Component', Object.keys(makes), 'btn'],
  ['Color', ['success', 'accent', 'primary', ...colors.map(([word]) => word).filter((word) => !['success', 'accent', 'primary'].includes(word))], 'primary'],
  ['Style', ['ghost', 'soft', ...styles.map(([word]) => word).filter((word) => !['ghost', 'soft'].includes(word))], 'solid'],
  ['Size', sizes.map(([word]) => word), 'lg'],
]
const of = (id, extra) => chart(id, { ...charts.find((c) => c.id === id).base, ...extra })
const h2 = 'max-w-[20ch] text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:text-5xl'

export const metadata = meta('UI Kit', 'Tailwind CSS 4 components with plain class names, six themes, and light and dark modes.')

export default function Page() {
  return (
    <main id="main" className="mx-auto grid max-w-[1392px] grid-cols-1 gap-24 px-4 pt-4 pb-10 sm:gap-32">
      <HomeBehavior />

      <section className="cut card primary relative isolate grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[2rem] p-5 pt-12 sm:p-10 lg:min-h-[44rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12 lg:p-14">
        <div className="grid gap-6 max-sm:px-1">
          <h1 className="max-w-[12ch] text-5xl leading-[1.02] font-semibold tracking-[-0.045em] sm:text-7xl xl:text-[5.25rem]">Components you can read out loud</h1>
          <p className="max-w-[42ch] text-lg">Every class in this Tailwind CSS kit is a plain word. Roll the wheels to put words together, and press Carat to hear them.</p>
          <div className="flex flex-wrap gap-3">
            <Link className="btn lg bg-primary-content text-primary shadow-none" href="/components/">See the components</Link>
            <Link className="btn lg bg-transparent text-primary-content shadow-[inset_0_0_0_1.5px_currentColor]" href="/docs/">Install</Link>
          </div>
        </div>

        <div className="min-w-0" data-words="">
          <div className="flex items-end gap-4 pe-1 ps-3 sm:ps-6">
            <button type="button" className="relative z-1 -mb-1.5 w-28 shrink-0 cursor-pointer rounded-3xl focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-primary-content sm:w-36" data-say="" aria-label="Read the class out loud"><Carat sticker className="w-full" /></button>
            <div className="bubble mb-9 flex min-w-0 flex-1 items-center justify-between gap-3 bg-primary-content p-2 ps-4 text-primary sm:mb-12"><p className="min-w-0 text-lg leading-tight font-semibold tracking-tight sm:text-xl"><span className="sr-only">Class: </span><span data-sentence="">btn primary solid lg</span></p><button type="button" className="btn primary" data-spin="home-wheels">Spin</button></div>
          </div>
        <div className="grid min-w-0 rounded-[1.75rem] bg-surface p-3 text-ink shadow-[0_40px_80px_-30px_#000a] sm:p-4">
          {Object.entries(makes).map(([word, html]) => <template key={word} data-make={word} data-styled={styled.includes(word) ? '' : undefined} dangerouslySetInnerHTML={{ __html: html }} />)}
          <div className="grid h-44 grid-cols-1 place-items-center overflow-hidden rounded-[1.25rem] bg-page px-3 *:max-w-full sm:*:[zoom:1.3]" data-result="" aria-live="off"><button type="button" className="btn primary solid lg">Save changes</button></div>
          <div className="wheels mt-3 max-sm:[&_label]:px-0 grid-cols-[1.35fr_1.35fr_1.2fr_0.5fr] sm:grid-cols-[1.1fr_1.25fr_1.15fr_0.7fr] [--u-fs:clamp(0.6875rem,3vw,1.0625rem)] [--u-row:3rem]" id="home-wheels">
            {wheels.map(([name, words, chosen]) => (
              <div key={name} className="transition-opacity data-resting:opacity-40" role="radiogroup" aria-label={name}>
                {words.map((word) => (
                  <label key={word}><input type="radio" name={`word-${name}`} value={word} defaultChecked={word === chosen} />{name === 'Color' && <span className="size-2.5 shrink-0 rounded-full max-sm:hidden" style={css(`background:var(--ui-${word})`)}></span>}{word}</label>
                ))}
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      <section aria-labelledby="themes">
        <h2 className={h2} id="themes">Six royal themes, by day and by night</h2>
        <p className="mt-4 max-w-[52ch] text-lg text-muted">Press one. The whole page changes with it, and so will your app.</p>
        <fieldset className="panels mt-10 lg:h-[30rem]" data-theme-picker="" data-reveal="">
          <legend className="sr-only">Theme</legend>
          {themes.map(([name, text]) => (
            <label key={name} data-theme={name}>
              <input type="radio" name="home-theme" value={name} defaultChecked={name === 'wine'} />
              <span className="mt-6" inert aria-hidden="true">
                <span className="grid w-72 max-w-full gap-4 rounded-card bg-surface p-5 text-ink">
                  <span className="flex items-center justify-between"><span className="badge primary">New order</span><span className="btn accent sm">Gift wrap</span></span>
                  <progress className="progress accent" value="64" max="100" aria-label="Sample"></progress>
                  <span className="flex gap-2"><span className="btn primary sm">Pack it</span><span className="btn sm">Later</span></span>
                </span>
              </span>
              <strong className="capitalize">{name}</strong>
              <span>{text}</span>
            </label>
          ))}
        </fieldset>
      </section>

      <section aria-labelledby="parts">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><h2 className={h2} id="parts">{components.length} components, all working</h2><p className="mt-4 max-w-[52ch] text-lg text-muted">Drag an order, pick a day, scratch the ticket. These are the real parts.</p></div>
          <Link className="btn lg" href="/components/">See all {components.length}</Link>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)]" data-preview="">
          <div className="grid grid-cols-1 grid-rows-[1fr_auto] gap-5 md:max-xl:col-span-2">
            <div className="kanban">
              <section>
                <h3 className="kanban-title">To pack <span data-count="">2</span></h3>
                <ul data-empty="All packed">
                  <li tabIndex="0"><span className="badge info sm">Express</span><p className="mt-2 font-medium">Two stone mugs</p><div className="mt-3 flex items-center justify-between text-sm text-muted">Mei Tanaka<span className="avatar xs primary" aria-hidden="true">MT</span></div></li>
                  <li tabIndex="0"><span className="badge accent sm">Gift</span><p className="mt-2 font-medium">Canvas bag, wrapped</p><div className="mt-3 flex items-center justify-between text-sm text-muted">Aisha Bello<span className="avatar xs success" aria-hidden="true">AB</span></div></li>
                </ul>
              </section>
              <section>
                <h3 className="kanban-title">Packing <span data-count="">1</span></h3>
                <ul data-empty="Drop an order here">
                  <li tabIndex="0"><span className="badge warning sm">Large box</span><p className="mt-2 font-medium">Linen shirts for the café</p><progress className="progress primary xs mt-3" value="60" max="100" aria-label="Packed">60%</progress></li>
                </ul>
              </section>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="scratch primary w-full" data-label="Scratch here"><div className="card h-52 place-content-center text-center"><p className="text-5xl font-semibold tracking-tight">10% off</p><p className="mt-1 text-muted">Use HARBOR10 today</p></div></div>
              <div className="card secondary h-52 justify-between">
                <h3 className="card-title">The courier comes in</h3>
                <div className="countdown sm flex-nowrap" role="timer" data-seconds="8040"><div><span data-unit="hours">02</span>hours</div><div><span data-unit="minutes">14</span>minutes</div><div><span data-unit="seconds">00</span>seconds</div></div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5">
            <div className="calendar primary lg w-full max-w-none" data-calendar="" data-value="2027-01-14"></div>
            <div className="card">
              <div className="chat"><span className="avatar" role="img" aria-label="Mei Tanaka">MT</span><p>Has my order shipped yet?</p><small>9:12 am</small></div>
              <div className="chat primary mine"><p>It left ten minutes ago.</p><small>9:14 am</small></div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-5">
            <div className="card">
              <div className="tilt"><img className="w-full rounded-card" src="/photos/mug.svg" alt="Stone mug" width="400" height="400" /></div>
              <div className="flex items-baseline justify-between gap-3"><h3 className="card-title">Stone mug</h3><p className="font-medium">$24</p></div>
              <fieldset className="rating accent"><legend className="sr-only">Rate the mug</legend>{[1, 2, 3, 4, 5].map((n) => <input key={n} type="radio" name="home-rating" value={n} aria-label={n === 1 ? '1 star' : `${n} stars`} defaultChecked={n === 4} />)}</fieldset>
            </div>
            <div className="card gap-5">
              <label className="flex items-center justify-between gap-4 font-medium">Gift wrap<input type="checkbox" role="switch" className="toggle primary" defaultChecked /></label>
              <label className="grid gap-3 font-medium">Candle brightness<input type="range" className="range accent" min="0" max="100" defaultValue="64" /></label>
              <div className="flex items-center gap-4"><div className="radial success" role="progressbar" aria-label="Orders packed" aria-valuenow="72" style={css("--value:72")}>72%</div><p className="text-muted">of today's orders are packed</p></div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="charts">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><h2 className={h2} id="charts">{charts.length} kinds of charts in your colors</h2><p className="mt-4 max-w-[52ch] text-lg text-muted">Turn the globe. There is no chart library to add.</p></div>
          <Link className="btn lg" href="/charts/">See all {charts.length}</Link>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2" data-charts="">
          <div className="card grid grid-cols-1 content-center rounded-[1.75rem] p-5 sm:p-8 lg:row-span-2" dangerouslySetInnerHTML={{ __html: of('globe') }} />
          <div className="card grid grid-cols-1 rounded-[1.75rem] p-5 sm:p-8" dangerouslySetInnerHTML={{ __html: of('river', { height: '16rem' }) }} />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="card grid grid-cols-1 content-center rounded-[1.75rem] p-5" dangerouslySetInnerHTML={{ __html: of('rose', { legend: false }) }} />
            <div className="card grid grid-cols-1 content-center rounded-[1.75rem] p-5" dangerouslySetInnerHTML={{ __html: of('sunburst', { legend: false }) }} />
          </div>
        </div>
      </section>

      <section aria-labelledby="templates">
        <h2 className={h2} id="templates">{projects.length} full projects to start from</h2>
        <p className="mt-4 max-w-[52ch] text-lg text-muted">Download each one as a Next.js or an HTML project.</p>
        <Projects projects={projects.map(({ id, name, summary, groups }) => ({ id, name, summary, url: groups[0].pages[0].url }))} />
      </section>

      <section className="cut card primary relative isolate grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:grid-cols-2 lg:p-14" aria-labelledby="start">
        <div className="grid gap-6">
          <h2 className={h2} id="start">Two lines of CSS, then just words</h2>
          <p className="max-w-[46ch] text-lg">Works with React, Vue, Svelte, Astro and plain HTML. Your AI coding tool can read the kit too.</p>
          <div className="flex flex-wrap gap-3">
            <Link className="btn lg bg-primary-content text-primary shadow-none" href="/docs/">Read the install steps</Link>
            <Link className="btn lg bg-transparent text-primary-content shadow-[inset_0_0_0_1.5px_currentColor]" href="/mcp/">Set up your AI tool</Link>
          </div>
        </div>
        <div className="mockup terminal min-w-0">
          <pre data-prefix="1"><code>@import "tailwindcss";</code></pre>
          <pre data-prefix="2"><code>@import "@jaisehgal26/ui-kit";</code></pre>
          <pre data-prefix="3"><code> </code></pre>
          <pre data-prefix="4"><code>&lt;button class="btn primary lg"&gt;Save&lt;/button&gt;</code></pre>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
        <p>UI Kit is made by Jai Sehgal. MIT license.</p>
        <nav className="flex flex-wrap gap-5" aria-label="Footer">
          <Link className="hover:text-ink" href="/docs/">Docs</Link><Link className="hover:text-ink" href="/components/">Components</Link><Link className="hover:text-ink" href="/charts/">Charts</Link><Link className="hover:text-ink" href="/templates/">Templates</Link><Link className="hover:text-ink" href="/mcp/">MCP</Link>
        </nav>
      </footer>
    </main>
  )
}
