import { Fragment } from 'react'
import { colors, components, styles, themes } from '@jaisehgal26/ui-kit/docs'
import Article from '@/components/article'
import Code from '@/components/code'
import Example from '@/components/example'
import Link from '@/components/link'
import Rows from '@/components/rows'
import { css, cx, meta } from '@/lib/react'
import { docs } from '@/lib/links'

const h2 = 'mt-20 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl'
const lead = 'mt-3 max-w-[68ch] text-muted'
const h3 = 'mt-10 text-xl font-semibold tracking-tight'
const toc = [['fits', 'How it fits together'], ['color', 'Color'], ['themes', 'Themes and brightness'], ['words', 'Shared words'], ['size', 'Size and spacing'], ['type', 'Type'], ['corners', 'Corners'], ['depth', 'Depth'], ['motion', 'Motion'], ['access', 'Accessibility'], ['choose', 'Choosing well'], ['settings', 'All settings'], ['change', 'Change the system']]

const measure = [['xs', 26, 10, 12], ['sm', 32, 13, 13], ['md', 38, 16, 14], ['lg', 46, 22, 16], ['xl', 56, 28, 18]]
const jobs = {
  primary: 'The one main action on a screen, and what is selected',
  secondary: 'A calmer companion for large areas and second choices',
  accent: 'A small highlight, such as a gift or a new item',
  neutral: 'Strong, but without the brand color',
  info: 'Something useful to know',
  success: 'It worked, paid, packed',
  warning: 'Look at this soon',
  danger: 'An error, or an action that deletes something',
}
const type = [
  ['text-6xl', 'Page title', 'One on each page', 'text-4xl sm:text-6xl font-semibold tracking-[-0.045em] leading-none'],
  ['text-3xl', 'Section heading', 'Starts a new part of the page', 'text-3xl font-semibold tracking-[-0.03em]'],
  ['card-title', 'Card heading', 'Names a card or a panel', 'card-title'],
  ['text-base', 'Body text', 'Everything people read. Keep lines under about 70 letters', 'text-base'],
  ['text-sm', 'Small text', 'Hints and details, usually with text-muted', 'text-sm text-muted'],
]

export const metadata = meta('Design system', 'The rules behind every component: color, size, type, shape, depth and motion, and how to change them.')

export default function Page() {
  return (
    <Article path="/docs/design-system/" title="Design system" description="The rules behind every component: color, size, type, shape, depth and motion, and how to change them." links={docs} label="Docs" toc={toc}>
      <h2 className={h2} id="fits">How it fits together</h2>
      <p className={lead}>There are three layers. A theme holds the settings, a word picks from them, and a component draws with what the word picked. So you change a color once and all {components.length} components follow.</p>
      <ol className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
        <li className="card content-start gap-4">
          <h3 className="card-title">The theme sets the values</h3>
          <div className="flex h-20 gap-2">{['primary', 'secondary', 'accent'].map((c) => <span key={c} className="flex-1 rounded-box" style={css(`background:var(--ui-${c})`)}></span>)}</div>
          <p className="text-sm text-muted">Settings start with <code className="inline-code">--ui-</code>. This one is <code className="inline-code">--ui-primary</code>.</p>
        </li>
        <li className="card content-start gap-4">
          <h3 className="card-title">The word picks one</h3>
          <div className="grid h-20 place-items-center rounded-box bg-hover text-2xl font-semibold text-primary-text">primary</div>
          <p className="text-sm text-muted">The word draws nothing itself. It points <code className="inline-code">--u-tone</code> at the theme's color.</p>
        </li>
        <li className="card content-start gap-4">
          <h3 className="card-title">The component uses it</h3>
          <div className="grid h-20 place-items-center rounded-box bg-hover"><button type="button" className="btn primary lg">Save changes</button></div>
          <p className="text-sm text-muted">A button, a badge and a switch all read the same value, so they always match.</p>
        </li>
      </ol>

      <h2 className={h2} id="color">Color</h2>
      <p className={lead}>There are eight colors, each with a job. Choose by meaning, not by looks, and the page still makes sense when someone changes the theme.</p>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {colors.map(([c]) => (
          <div key={c} className="card flex-row items-center gap-4 p-3">
            <span className="grid h-16 w-28 shrink-0 place-items-center rounded-box font-medium" style={css(`background:var(--ui-${c});color:var(--ui-${c}-content)`)}>{c}</span>
            <p className="min-w-0 text-sm">{jobs[c]}</p>
          </div>
        ))}
      </div>
      <h3 className={h3}>Every color has three parts</h3>
      <p className={lead}>A deep red works as a button but is hard to read as text on a dark page. So each color has a separate version for text.</p>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="card gap-3"><div className="h-20 rounded-box bg-primary"></div><p className="font-medium">The fill</p><p className="text-sm text-muted">bg-primary</p></div>
        <div className="card gap-3"><div className="grid h-20 place-items-center rounded-box bg-primary text-xl font-semibold text-primary-content">Aa</div><p className="font-medium">Text on the fill</p><p className="text-sm text-muted">text-primary-content</p></div>
        <div className="card gap-3"><div className="grid h-20 place-items-center rounded-box bg-page text-xl font-semibold text-primary-text">Aa</div><p className="font-medium">Text on the page</p><p className="text-sm text-muted">text-primary-text</p></div>
      </div>
      <h3 className={h3}>Three backgrounds, one above the other</h3>
      <p className={lead}>The page is at the bottom, cards sit on it, and menus and windows float over both. In dark mode each step up is lighter.</p>
      <div className="mt-5 rounded-card border border-line bg-page p-5 sm:p-8">
        <p className="font-medium">page</p>
        <div className="mt-4 rounded-card border border-line bg-surface p-5 sm:p-8">
          <p className="font-medium">surface</p>
          <div className="mt-4 rounded-card bg-raised p-5 shadow-[0_0_0_1px_var(--ui-edge),0_18px_40px_-18px_#0006] sm:p-8"><p className="font-medium">raised</p><p className="mt-1 text-sm"><span className="text-ink">ink is for main text</span>, <span className="text-muted">muted is for quieter text</span></p></div>
        </div>
      </div>

      <h2 className={h2} id="themes">Themes and brightness</h2>
      <p className={lead}>Each theme is one jewel: a deep main color, a dark companion and a metallic accent. Backgrounds and text carry a trace of the same color. Every value has a light and a dark version, and the page follows the device unless you set data-mode.</p>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {themes.map(([name, text]) => (
          <div key={name} className="overflow-hidden rounded-card border border-line" data-theme={name}>
            <div className="flex h-20"><span className="flex-[3] bg-primary"></span><span className="flex-[1.5] bg-secondary"></span><span className="flex-1 bg-accent"></span></div>
            <div className="bg-surface p-4 text-ink"><h3 className="card-title capitalize">{name}</h3><p className="text-sm text-muted">{text}</p></div>
          </div>
        ))}
      </div>
      <p className="mt-4"><Link className="link primary" href="/docs/themes/">See every theme in light and dark</Link></p>

      <h2 className={h2} id="words">Shared words</h2>
      <p className={lead}>A class is a component and up to three plain words: a color, a style and a size. The order does not matter, and each word means the same thing everywhere.</p>
      <div className="card mt-6 p-3 sm:p-5">
        <div className="grid grid-cols-[4.25rem_repeat(4,minmax(0,1fr))] items-center gap-x-1 gap-y-2.5 max-sm:[&_*]:text-xs sm:grid-cols-[6.5rem_repeat(4,minmax(0,1fr))] sm:gap-x-3">
          <span></span>{styles.map(([s]) => <span key={s} className="text-sm text-muted">{s}</span>)}
          {colors.map(([c]) => <Fragment key={c}><span className="text-sm text-muted">{c}</span>{styles.map(([s]) => <span key={s}><span className={cx('btn sm max-sm:px-2', c, s)}>Pack it</span></span>)}</Fragment>)}
        </div>
      </div>
      <p className={lead}>Style words work on button, card, badge, alert and avatar. Every component page lists the words it takes. <Link className="link primary" href="/docs/classes/">Read more about class names</Link></p>

      <h2 className={h2} id="size">Size and spacing</h2>
      <p className={lead}>A size word sets the height, the side padding and the text together, so a button and a field with the same word line up. Without a word you get md.</p>
      <div className="card mt-6 gap-5">
        {measure.map(([s]) => <div key={s} className="flex items-center gap-3"><span className="w-7 shrink-0 text-sm text-muted">{s}</span><span className={cx('btn primary', s)}>Save</span><input className={cx('input w-40 min-w-0', s)} placeholder="Your name" aria-label={`Field, ${s}`} /><span className={cx('badge accent max-sm:hidden', s)}>New</span></div>)}
      </div>
      <Rows head={['Word', 'Height', 'Side padding', 'Text']} rows={measure.map(([s, h, p, t]) => [s, `${h} px`, `${p} px`, `${t} px`])} />
      <p className={lead}>On a touch screen, use lg or xl for the actions people need most. Space between things comes from Tailwind, where one step is 4 px:</p>
      <Rows head={['Class', 'Space', 'Use it between']} rows={[['gap-2', '8 px', 'Buttons in a row, an icon and its label'], ['gap-4', '16 px', 'Fields in a form, parts of a card'], ['gap-5', '20 px', 'Cards in a grid'], ['mt-10', '40 px', 'A heading and a large block under it'], ['mt-20', '80 px', 'Sections of a page']]} />

      <h2 className={h2} id="type">Type</h2>
      <p className={lead}>The kit uses the font of your app, so it fits any brand. This website uses Geist. One family is enough: size, weight and the muted color do the rest.</p>
      <div className="card mt-6 gap-0 divide-y divide-line p-0">
        {type.map(([name, sample, use, looks]) => <div key={name} className="grid gap-x-6 gap-y-1 p-5 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] sm:items-center"><p className={looks}>{sample}</p><p className="text-sm text-muted"><code className="inline-code">{name}</code><br />{use}</p></div>)}
      </div>
      <p className={lead}>Write headings and buttons in sentence case, and use tabular-nums for numbers that line up in a column.</p>

      <h2 className={h2} id="corners">Corners</h2>
      <p className={lead}>The bigger the thing, the rounder the corner. When one box sits inside another, give the inner one the smaller corner.</p>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[['rounded-field', '13 px', 'Fields'], ['rounded-box', '18 px', 'Boxes inside cards'], ['rounded-card', '22 px', 'Cards and windows'], ['rounded-full', 'Fully round', 'Buttons, badges and chips']].map(([c, size, use]) => <div key={c}><div className={cx('h-28 bg-primary', c)}></div><p className="mt-3 font-medium">{use}</p><p className="text-sm text-muted">{c}<br />{size}</p></div>)}
      </div>

      <h2 className={h2} id="depth">Depth</h2>
      <p className={lead}>Most things are flat with a thin line around them. Only things that float get a shadow, so a shadow always means "this is on top".</p>
      <div className="mt-6 grid grid-cols-1 gap-5 rounded-card bg-linear-to-br from-primary to-secondary p-5 sm:grid-cols-3 sm:p-8">
        <div className="card"><h3 className="card-title">Card</h3><p className="text-sm text-muted">A thin line, no shadow. For content on the page.</p></div>
        <div className="card bg-raised shadow-[0_0_0_1px_var(--ui-edge),0_30px_60px_-20px_#000a]"><h3 className="card-title">Raised</h3><p className="text-sm text-muted">A deep, soft shadow. For menus and windows.</p></div>
        <div className="glass rounded-card p-5 text-ink"><h3 className="card-title">Glass</h3><p className="text-sm">Blurs what is behind it. For bars that stay in place.</p></div>
      </div>

      <h2 className={h2} id="motion">Motion</h2>
      <p className={lead}>Things move to answer you, not to decorate. There are two speeds and one curve, which goes a little too far and settles back.</p>
      <Rows head={['Setting', 'Value', 'Use it for']} rows={[['--ui-fast', '0.15 seconds', 'Color changes on hover and press'], ['--ui-slow', '0.4 seconds', 'Things that move or change size'], ['--ui-spring', 'cubic-bezier(0.3, 1.3, 0.45, 1)', 'The curve for things that move']]} />
      <Example id="motion-example" title="Try them" text="Press the switch, choose a day, then roll the wheel." layout="stack" html={`<div class="flex flex-wrap items-center gap-5">\n  <input type="checkbox" role="switch" class="toggle primary lg" aria-label="Gift wrap" checked>\n  <div class="tabs" role="radiogroup" aria-label="Pickup day">\n    <label class="tab"><input type="radio" name="motion-day" checked>Today</label>\n    <label class="tab"><input type="radio" name="motion-day">Tomorrow</label>\n  </div>\n</div>\n<div class="wheels primary max-w-40">\n  <div role="radiogroup" aria-label="Speed">\n    <label><input type="radio" name="motion-speed" value="fast" checked>Fast</label>\n    <label><input type="radio" name="motion-speed" value="slow">Slow</label>\n    <label><input type="radio" name="motion-speed" value="spring">Spring</label>\n  </div>\n</div>`} />
      <p className={lead}>For people who ask their device for less motion, large movements stop and things change at once.</p>

      <h2 className={h2} id="access">Accessibility</h2>
      <p className={lead}>These rules are part of the system, so you get them without extra work.</p>
      <ul className="list mt-6">
        {[
          ['Text you can read', `Text and its background differ by at least 4.5 to 1. A test checks the main text and fill pairs in all ${themes.length} themes, in light and dark.`],
          ['A clear focus ring', 'Everything you can reach with Tab shows a ring when you get there.'],
          ['Real form controls', 'Switches, tabs and pickers are real checkboxes and radios, so the keyboard and screen readers already know them.'],
          ['Color is never the only sign', 'Badges, alerts and errors have words. When you use a status dot by itself, give it an aria-label.'],
          ['Less motion', 'The components follow the reduced motion setting of the device.'],
        ].map(([name, text]) => <li key={name}><div><p className="font-medium">{name}</p><p className="text-sm text-muted">{text}</p></div></li>)}
      </ul>
      <p className={lead}>Your part is the names: a label for each field, an aria-label for each icon button, and alt text for each picture. Every component page lists what it needs.</p>

      <h2 className={h2} id="choose">Choosing well</h2>
      <p className={lead}>If everything is loud, nothing is. Use one filled main button for each view, and let the rest step back.</p>
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
        <div>
          <div className="card h-56 justify-between" inert><div><p className="card-title">Order 1042</p><p className="text-muted">Two stone mugs for Mei Tanaka</p></div><div className="flex flex-wrap gap-2"><span className="btn primary">Pack it</span><span className="btn">Print label</span><span className="btn danger ghost">Cancel order</span></div></div>
          <p className="mt-3"><span className="badge success">Do</span> <span className="ms-1">One main action. The risky one is quiet.</span></p>
        </div>
        <div>
          <div className="card h-56 justify-between" inert><div><p className="card-title">Order 1042</p><p className="text-muted">Two stone mugs for Mei Tanaka</p></div><div className="flex flex-wrap gap-2"><span className="btn primary">Pack it</span><span className="btn accent">Print label</span><span className="btn danger">Cancel order</span></div></div>
          <p className="mt-3"><span className="badge danger">Do not</span> <span className="ms-1">Three loud buttons, and no clear next step.</span></p>
        </div>
      </div>

      <h2 className={h2} id="settings">All settings</h2>
      <p className={lead}>These are CSS variables, so you can read them anywhere and change them on any element.</p>
      <Rows head={['Setting', 'What it is', 'In Tailwind']} rows={[
        ['--ui-primary', 'The fill. The same for all eight colors', 'bg-primary'],
        ['--ui-primary-content', 'Text on that fill', 'text-primary-content'],
        ['--ui-primary-text', 'That color as text on the page', 'text-primary-text'],
        ['--ui-primary-deep', 'The dark end of the main color, for large areas', ''],
        ['--ui-page', 'The page background', 'bg-page'],
        ['--ui-surface', 'Cards', 'bg-surface'],
        ['--ui-raised', 'Menus and windows', 'bg-raised'],
        ['--ui-ink', 'Main text', 'text-ink'],
        ['--ui-muted', 'Quieter text', 'text-muted'],
        ['--ui-line', 'Dividers', 'border-line'],
        ['--ui-edge', 'Borders of controls', 'border-edge'],
        ['--ui-hover', 'The tint under the pointer', 'bg-hover'],
        ['--ui-glass', 'The fill of frosted glass', 'glass'],
        ['--ui-fast', 'Quick changes', ''],
        ['--ui-slow', 'Movement', ''],
        ['--ui-spring', 'The curve of movement', ''],
        ['--chart-1', 'The first chart color. There are four', ''],
      ]} />

      <h2 className={h2} id="change">Change the system</h2>
      <p className="mt-3 mb-4 max-w-[68ch] text-muted">Put your values after the kit's import. This makes the corners tighter and the movement calmer, in every component at once.</p>
      <Code lang="css" label="app.css" code={`@import "tailwindcss";
@import "@jaisehgal26/ui-kit";

@theme {
  --radius-field: 0.5rem;
  --radius-box: 0.625rem;
  --radius-card: 0.75rem;
}

@media (prefers-reduced-motion: no-preference) {
  :root {
    --ui-slow: 0.25s;
    --ui-spring: ease-out;
  }
}`} />
      <p className="mt-4"><Link className="link primary" href="/docs/themes/#own">Make a theme of your own</Link></p>
    </Article>
  )
}
