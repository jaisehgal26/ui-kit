/* The cut of Carat, the character, in each theme. The same shapes as the gems in the theme picker. */
const center = [100, 112]
const cuts = {
  wine: [[100, 54], [141, 63], [167, 92], [172, 121], [152, 155], [100, 178], [48, 155], [28, 121], [33, 92], [59, 63]],
  royal: [[56, 58], [144, 58], [180, 98], [100, 183], [20, 98]],
  emerald: [[68, 55], [132, 55], [163, 78], [163, 156], [132, 179], [68, 179], [37, 156], [37, 78]],
  amethyst: [[100, 48], [168, 82], [168, 148], [100, 183], [32, 148], [32, 82]],
  peacock: [[100, 34], [129, 68], [164, 106], [168, 142], [139, 173], [100, 181], [61, 173], [32, 142], [36, 106], [71, 68]],
  onyx: [[100, 36], [186, 112], [100, 186], [14, 112]],
}
const draw = (points) => `M${points.map((point) => point.map((n) => Math.round(n * 10) / 10).join(' ')).join('L')}z`

/* Each side gets a facet that slopes to a flat front. The light comes from the top left. */
export const gems = Object.entries(cuts).map(([theme, outline]) => {
  const front = outline.map(([x, y]) => [center[0] + (x - center[0]) * 0.68, center[1] + (y - center[1]) * 0.68])
  const facets = outline.map((a, i) => {
    const j = (i + 1) % outline.length
    const b = outline[j]
    const [nx, ny] = [b[1] - a[1], a[0] - b[0]]
    const light = (nx * -0.6 + ny * -0.8) / Math.hypot(nx, ny)
    return { path: draw([a, b, front[j], front[i]]), fill: light > 0 ? '#fff' : '#000', opacity: (light > 0 ? 0.1 + light * 0.4 : 0.06 - light * 0.24).toFixed(2) }
  })
  return { theme, outline: draw(outline), facets }
})

/* The tab icon: Carat's head, a little brighter than on the page so it shows on light and dark tabs */
const colors = { wine: ['#c4355f', '#e4ac93'], royal: ['#3966da', '#dcbe73'], emerald: ['#0a7c57', '#dacb93'], amethyst: ['#8156c3', '#d6a6e4'], peacock: ['#097889', '#e0986b'], onyx: ['#2b2824', '#d2af67'] }
export const icon = (theme) => {
  const { outline, facets } = gems.find((gem) => gem.theme === theme)
  const [body, crown] = colors[theme]
  const edge = theme === 'onyx' ? '#8d8371' : body
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 8 184 184" stroke-linejoin="round"><path fill="${body}" stroke="${edge}" stroke-width="7" d="${outline}"/>${facets.map(({ fill, opacity, path }) => `<path fill="${fill}" fill-opacity="${opacity}" d="${path}"/>`).join('')}<g fill="#fff"><ellipse cx="75" cy="113" rx="21" ry="23"/><ellipse cx="125" cy="113" rx="21" ry="23"/></g><g fill="#1b1320"><circle cx="78" cy="116" r="13"/><circle cx="122" cy="116" r="13"/></g><g fill="#fff"><circle cx="83" cy="110" r="4.5"/><circle cx="127" cy="110" r="4.5"/></g><path fill="${crown}" stroke="${crown}" stroke-width="7" transform="rotate(9 100 58)" d="m72 58-8-28 20 11 16-20 16 20 20-11-8 28z"/></svg>`
}
