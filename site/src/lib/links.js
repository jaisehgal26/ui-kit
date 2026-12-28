import { charts, components, templates } from '@jaisehgal26/ui-kit/docs'
import projects from '../generated/templates.json'

export const docs = [
  ['/docs/', 'Install'],
  ['/docs/design-system/', 'Design system'],
  ['/docs/classes/', 'Class names'],
  ['/docs/themes/', 'Themes'],
  ['/docs/colors/', 'Colors'],
  ['/docs/javascript/', 'JavaScript'],
]
export const componentLinks = [['/components/', 'All components'], ...components.map((c) => [`/components/${c.id}/`, c.name, c.group])]
export const chartLinks = [['/charts/', 'All charts'], ...charts.map((c) => [`/charts/${c.id}/`, c.name, c.group])]
export const templateLinks = [['/templates/', 'All templates'], ...projects.map((p) => [`/templates/${p.id}/`, p.name, 'Full projects']), ...templates.map((t) => [`/templates/${t.id}/`, t.name, 'Single pages'])]
