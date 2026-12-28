import { colors, themes } from '@jaisehgal26/ui-kit/docs'
import Article from '@/components/article'
import Code from '@/components/code'
import Example from '@/components/example'
import { css, meta } from '@/lib/react'
import { docs } from '@/lib/links'

const h2 = 'mt-20 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl mb-3'
const panel = (theme, mode, name) => `<div data-theme="${theme}" data-mode="${mode}" class="grid gap-4 rounded-card p-5">\n  <p class="font-medium">${name}</p>\n  <div class="flex flex-wrap gap-2">\n    <button class="btn primary">Save</button>\n    <button class="btn primary soft">Preview</button>\n  </div>\n</div>`

export const metadata = meta('Themes', 'Six themes. Each has its own palette, in light and dark.')

export default function Page() {
  return (
    <Article path="/docs/themes/" title="Themes" description="Six themes. Each has its own palette, in light and dark." links={docs} label="Docs" toc={[['all', 'All themes'], ['set', 'Set a theme'], ['section', 'Theme one section'], ['own', 'Make your own']]}>
      <h2 className={h2} id="all">All themes</h2>
      <p className="mb-4 max-w-[68ch] text-muted">One deep color, a dark companion and a metallic accent. Status colors, backgrounds and text are tuned to match.</p>
      <div className="grid gap-5">
        {themes.map(([name, what]) => (
          <section key={name} className="card gap-0 overflow-hidden p-0" aria-label={name}>
            <div className="px-5 py-4"><h3 className="card-title capitalize">{name}</h3><p className="text-sm text-muted">{what}</p></div>
            <div className="grid md:grid-cols-2">
              {['light', 'dark'].map((mode) => (
                <div key={mode} data-theme={name} data-mode={mode} className="grid content-start gap-4 p-5">
                  <div className="grid grid-cols-4 gap-2">
                    {colors.map(([c]) => <div key={c} className="grid h-14 content-end rounded-box px-2.5 pb-2 text-xs font-medium" style={css(`background:var(--ui-${c});color:var(--ui-${c}-content)`)}>{c}</div>)}
                  </div>
                  <div className="flex flex-wrap items-center gap-2"><button className="btn sm primary">Save</button><button className="btn sm primary soft">Preview</button><button className="btn sm">Cancel</button><span className="badge success dot">Paid</span><span className="badge accent dot">New</span></div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
      <h2 className={h2} id="set">Set a theme</h2>
      <p className="mb-4 max-w-[68ch] text-muted">Leave out data-mode to follow the device's light or dark setting.</p>
      <Code lang="html" label="HTML" code={`<html data-theme="royal" data-mode="dark">`} />
      <Example id="section" title="Theme one section" level={2} layout="grid" text="Both attributes also work on any element, so one page can mix them." html={[panel('wine', 'light', 'Wine, light'), panel('emerald', 'dark', 'Emerald, dark')].join('\n')} />
      <h2 className={h2} id="own">Make your own</h2>
      <p className="mb-4 max-w-[68ch] text-muted">Set these variables under a new name. Anything you leave out comes from Wine. light-dark() takes the light value, then the dark one. The -content color is the text on top of a fill, and -text is the color used for text on the page.</p>
      <Code lang="css" label="app.css" code={`[data-theme="forest"] {
  --ui-primary: light-dark(#1f6b45, #23774d);
  --ui-primary-content: #ffffff;
  --ui-primary-text: light-dark(#1f6b45, #7fd3a6);
  --ui-primary-deep: #0f4028;

  --ui-secondary: light-dark(#33493d, #4c6557);
  --ui-secondary-content: #ffffff;
  --ui-secondary-text: light-dark(#33493d, #b5cdbf);

  --ui-accent: #3a7a58;
  --ui-accent-content: #ffffff;
  --ui-accent-text: light-dark(#2f6a4b, #a3dcbd);
}`} />
    </Article>
  )
}
