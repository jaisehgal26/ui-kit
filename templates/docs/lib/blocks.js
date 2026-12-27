/* The blocks inside a page, as HTML. Used by the Markdown reader and by the pages. */
import { clothSvg, draftSvg, weave, yarns } from './heddle.js'
import { highlight, paint } from './highlight.js'

export const safe = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const icon = (d) => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
export const copyButton = '<button class="btn icon ghost sm copy" type="button" aria-label="Copy" data-copy>' + icon('M5.500 5.500h7.500v8H5.500zM10.500 5.500v-3H3v8h2.500') + '</button>'

export const codeBlock = (text, language) => `<div class="codebox"><pre tabindex="0"><code>${highlight(text, language)}</code></pre>${copyButton}</div>`
export const problemHtml = ({ code, line, message, help }, more) => `<b>Line ${line}: ${safe(message)}</b> ${safe(help)} <a class="link" href="${more}#${code}">Why?</a>`

/* The text you can change. Its cloth is somewhere inside the same [data-loom]. */
export const editor = (text, { label = 'Heddle file', problem } = {}) => `<div class="editor"><pre aria-hidden="true"><code data-paint>${paint(text, problem ? [problem.line] : [])}</code></pre><textarea data-code spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="${label}">${safe(text)}</textarea></div>`

/* view is cloth or draft. A page may only show a broken file if it says so with "wrong". */
export const loom = (text, { id, view = 'cloth', wrong = false, size = 8 } = {}) => {
  const cloth = weave(text)
  if (cloth.ok === wrong) throw new Error(`This example ${cloth.ok ? 'should be broken, but works' : `has a problem: ${cloth.problems[0].message}`}\n${text}`)
  const note = cloth.problems[0] ?? cloth.warnings[0]
  const shown = cloth.ok ? cloth : weave('')
  return `<div class="loom" data-loom data-view="${view}" data-size="${size}" data-id="${id}" data-go="/reference/errors">
<div class="loom-text">${editor(text, { problem: note })}<p class="loom-note${cloth.ok ? ' mild' : ''}" role="status" data-note${note ? '' : ' hidden'}>${note ? problemHtml(note, '/reference/errors') : ''}</p><button class="btn ghost sm loom-reset" type="button" data-reset hidden>Undo changes</button></div>
<div class="loom-cloth${cloth.ok ? '' : ' stale'}" data-cloth>${view === 'draft' ? draftSvg(shown) : clothSvg(shown, { id, size })}</div></div>`
}
export const yarnList = () => `<ul class="yarns">${Object.entries(yarns).map(([name, color]) => `<li><i style="background:${color}"></i>${name}</li>`).join('')}</ul>`
export const upgrader = (text, now) => `<div class="upgrader" data-upgrade><label class="field">Version 2<textarea class="textarea" rows="9" spellcheck="false" data-old>${safe(text)}</textarea></label><div class="field"><span id="upgraded">Version 3</span><div class="codebox" aria-labelledby="upgraded" role="group"><pre tabindex="0"><code data-new>${highlight(now, 'heddle')}</code></pre>${copyButton}</div></div></div>`
