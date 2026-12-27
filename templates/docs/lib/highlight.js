/* Colors code. Text in, HTML out. */
import { words, yarns } from './heddle.js'

const safe = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const by = (rules) => (text) => {
  const all = new RegExp(rules.map(([, rule]) => `(${rule.source})`).join('|'), 'gm')
  let html = '', from = 0
  for (const hit of text.matchAll(all)) {
    const kind = rules[hit.slice(1).findIndex((one) => one !== undefined)][0]
    html += safe(text.slice(from, hit.index)) + (typeof kind === 'function' ? kind(hit[0], text) : `<span class="${kind}">${safe(hit[0])}</span>`)
    from = hit.index + hit[0].length
  }
  return html + safe(text.slice(from))
}
/* A yarn is underlined in its own color. */
const yarn = (name, text) => {
  const color = text.match(new RegExp(`^\\s*yarn\\s+${name}\\s+(#[\\da-f]{3,6})\\b`, 'im'))?.[1] ?? yarns[name]
  return color ? `<span class="t-yarn" style="--yarn:${color}">${name}</span>` : safe(name)
}
const languages = {
  heddle: by([['t-note', /\/\/.*/], ['t-word', new RegExp(`^\\s*(?:${words.join('|')})\\b`)], ['t-text', /#[\da-f]{3,6}\b/], ['t-number', /[*+]?\d+(?:\.\.\d+)?/], [yarn, /[a-z][\w-]*/]]),
  js: by([['t-note', /\/\/.*|\/\*[\s\S]*?\*\//], ['t-text', /'[^'\n]*'|`[^`]*`|"[^"\n]*"/], ['t-word', /\b(?:import|from|export|const|let|if|else|return|for|of|new|await|async|function|true|false|null)\b/], ['t-number', /\b\d+\b/]]),
  json: by([['t-word', /"[^"\n]*"(?=\s*:)/], ['t-text', /"[^"\n]*"/], ['t-number', /\b\d+\b|\b(?:true|false|null)\b/]]),
  sh: by([['t-note', /^#.*/], ['t-word', /^(?:npm|pnpm|yarn|npx|heddle|node)\b/], ['t-text', /'[^']*'|"[^"]*"/], ['t-number', /(?<=\s)--?[\w-]+/]]),
  html: by([['t-note', /<!--[\s\S]*?-->/], ['t-text', /"[^"\n]*"/], ['t-word', /<\/?[\w-]+|\/?>/]]),
}
export const highlight = (text, language) => (languages[language] ?? safe)(text)
/* The editor marks the lines that have a problem. */
export const paint = (text, bad = []) => highlight(text, 'heddle').split('\n').map((line, i) => (bad.includes(i + 1) ? `<span class="t-bad">${line || ' '}</span>` : line)).join('\n') + '\n'
