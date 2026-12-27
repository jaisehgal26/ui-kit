import { setChart } from '@jaisehgal26/ui-kit/charts.js'
import { chartHtml, chartJsx } from '@jaisehgal26/ui-kit/docs/chart-code.js'

/* Maps bring the outlines of the world, so only pages with a map load them. */
if (document.querySelector('[data-chart="map"], [data-chart="globe"]')) import('@jaisehgal26/ui-kit/maps.js')

document.addEventListener('change', ({ target }) => {
  if (!target.matches('[data-choice]')) return
  const box = target.closest('[data-chart-box]')
  const { type, options, choices } = JSON.parse(box.querySelector('[data-chart-setup]').textContent)
  for (const input of box.querySelectorAll('[data-choice]')) {
    const [, change] = choices[input.dataset.choice]
    Object.assign(options, input.type === 'checkbox' ? (input.checked ? change : {}) : change[input.value][1])
  }
  for (const [name, value] of Object.entries(options)) if (value === null) delete options[name]
  // Keep where the reader zoomed or turned to.
  const host = box.querySelector('[data-chart]')
  const now = JSON.parse(host.dataset.options ?? '{}')
  for (const name of ['zoom', 'turn', 'tilt']) if (now[name] !== undefined) options[name] = now[name]
  setChart(host, options)
  box.querySelector('[data-pane=html] code').textContent = chartHtml(type, options)
  box.querySelector('[data-pane=jsx] code').textContent = chartJsx(type, options)
})
