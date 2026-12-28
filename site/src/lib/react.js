/* Small helpers for writing the pages */
export const cx = (...words) => words.flat().map((word) => (word && typeof word === 'object' ? Object.keys(word).filter((name) => word[name]).join(' ') : word)).filter(Boolean).join(' ')

/* css('background:var(--ui-primary);color:red') gives the object that React wants */
export const css = (text) => Object.fromEntries(text.split(';').filter(Boolean).map((rule) => {
  const [name, ...value] = rule.split(':')
  return [name.startsWith('--') ? name : name.replace(/-(\w)/g, (_, letter) => letter.toUpperCase()), value.join(':')]
}))

/* The title and description of a page */
export const meta = (title, description) => ({ title: { absolute: title === 'UI Kit' ? 'UI Kit: Tailwind CSS components with plain names' : `${title} | UI Kit` }, description, alternates: { canonical: './' } })
