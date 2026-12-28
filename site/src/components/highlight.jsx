import { codeToHtml } from 'shiki'

const themes = { light: 'github-light-high-contrast', dark: 'github-dark' }

/* Colored code, made while the site is built. Extra attributes go on the box around it. */
export default async function Highlight({ code, lang = 'html', ...rest }) {
  return <div {...rest} dangerouslySetInnerHTML={{ __html: await codeToHtml(code, { lang, themes, defaultColor: false }) }} />
}
