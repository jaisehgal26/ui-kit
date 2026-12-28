'use client'
import { chartHtml, chartJsx } from '@jaisehgal26/ui-kit/docs/chart-code.js'
import { useEffect } from 'react'

/* Loaded after React has taken over the page, because it draws into it */
let charts

/* The switches under a chart: draw it again and write its code */
const change = ({ target }) => {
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
  charts.setChart(host, options)
  box.querySelector('[data-pane=html] code').textContent = chartHtml(type, options)
  box.querySelector('[data-pane=jsx] code').textContent = chartJsx(type, options)
}

export default function ChartsBehavior() {
  useEffect(() => {
    let open = true
    /* Maps bring the outlines of the world, so only pages with a map load them. */
    const maps = document.querySelector('[data-chart="map"], [data-chart="globe"]') && import('@jaisehgal26/ui-kit/maps.js')
    Promise.resolve(maps).then(() => import('@jaisehgal26/ui-kit/charts.js')).then((module) => {
      charts = module
      if (open) document.addEventListener('change', change)
    })
    return () => {
      open = false
      document.removeEventListener('change', change)
    }
  }, [])
  return null
}
