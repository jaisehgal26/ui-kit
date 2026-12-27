/* The single pages, ready to copy. Each has an id, a name, a summary, the components it uses and its HTML. */
import { moreTemplates } from './more-templates.js'
import { visitPages } from './pages-visit.js'
import { workPages } from './pages-work.js'

// Pages for visitors first, then pages for the people running the store.
const order = ['landing', 'product', 'pricing', 'waitlist', 'event', 'portfolio', 'changelog', 'contact', 'sign-in', 'not-found', 'dashboard', 'team', 'settings', 'invoice']
const list = [...moreTemplates, ...visitPages, ...workPages]
export const templates = order.map((id) => list.find((t) => t.id === id))
