import { components, templates } from '@jaisehgal26/ui-kit/docs'

export const docs = [
  ['/docs/', 'Install'],
  ['/docs/classes/', 'Class names'],
  ['/docs/themes/', 'Themes'],
  ['/docs/colors/', 'Colors'],
  ['/docs/javascript/', 'JavaScript'],
]
export const componentLinks = [['/components/', 'All components'], ...components.map((c) => [`/components/${c.id}/`, c.name, c.group])]
export const templateLinks = [['/templates/', 'All templates'], ...templates.map((t) => [`/templates/${t.id}/`, t.name])]
