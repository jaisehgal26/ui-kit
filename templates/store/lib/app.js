/*
  What the shop does. Everything is switched on by data attributes, so it works the same in
  Next.js and in plain HTML. The bag, saved things and test orders stay in this browser.

  Your turn: send orders to your server in placeOrder(), and check prices and codes there again.
*/
import { colorOf, colors, productOf, products } from '../data/products.js'
import { codes, deliveries, firstBag, firstSaved, shop } from '../data/shop.js'
import { toast } from '../ui-kit/ui-kit.js'
import { liters, money, plural, priceOf } from './format.js'

const root = document.documentElement
const all = (selector, from = document) => [...from.querySelectorAll(selector)]
const one = (selector, from = document) => from.querySelector(selector)
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const load = (key, fallback) => { try { const value = localStorage[key]; return value === undefined ? fallback : JSON.parse(value) } catch { return fallback } }
const save = (key, value) => { try { localStorage[key] = JSON.stringify(value) } catch {} }
const text = (value) => Object.assign(document.createElement('i'), { textContent: value }).innerHTML
const art = (id, color, more = '') => `<svg class="art" viewBox="0 0 200 200" style="--c:${colorOf(color)}" aria-hidden="true" ${more}><use href="#art-${id}" width="200" height="200"></use></svg>`
const the = (id) => productOf(id).name.toLowerCase()

let closeToast
const say = (message, options) => { closeToast?.(); closeToast = toast(message, options) }

/* ---- What is in the bag ---- */
let bag = load('harbor-bag', firstBag).filter((line) => productOf(line.id))
let saved = load('harbor-saved', firstSaved)
let code = load('harbor-code', '')
let way = load('harbor-way', 'ferry')

const sums = () => {
  const goods = bag.reduce((sum, line) => sum + priceOf(productOf(line.id), line.size) * line.count, 0)
  const less = Math.round(goods * (codes[code] ?? 0)) / 100
  const method = deliveries.find(({ id }) => id === way) ?? deliveries[0]
  const delivery = method.free && goods - less >= shop.freeFrom ? 0 : method.price
  return { goods, less, method, delivery, total: goods - less + delivery }
}
const put = (items) => {
  for (const { id, color, size = '', count = 1 } of items) {
    if (productOf(id).soldOut) continue
    const same = bag.find((line) => line.id === id && line.color === color && line.size === size)
    if (same) same.count = Math.min(20, same.count + count)
    else bag.unshift({ id, color, size, count })
  }
  keep()
}
const keep = () => { save('harbor-bag', bag); draw() }

/* ---- Goods sticking out of a bag ---- */
/* Works out where each thing stands, from the opening of the bag and the size of the drawing */
const inner = { 'dock-tote': [32, 168], weekender: [22, 178], 'rolltop-backpack': [44, 156], 'pocket-sling': [30, 170], 'net-bag': [38, 162], 'wash-bag': [36, 164] }
const stand = (bagId, things) => {
  const { opens, beside } = productOf(bagId).drawing
  const shown = things.slice(0, 7)
  const [from, to] = inner[bagId]
  const room = to - from - 44
  return shown.map((thing, i) => {
    const { top, beside: size } = productOf(thing.id).drawing
    const scale = Math.min(0.8, (size * 0.78) / beside)
    const tall = (190 - top) * scale
    const out = Math.min(62, tall * 0.62) - (i % 2) * 7
    const half = Math.min(scale * 92, (to - from) / 2)
    const x = Math.min(to - half, Math.max(from + half, 100 + (shown.length === 1 ? 0 : (i / (shown.length - 1) - 0.5) * room)))
    const y = opens - out - top * scale
    return { ...thing, left: x / 2 - scale * 50, top: y / 2, width: scale * 100, turn: shown.length === 1 ? 4 : (i / (shown.length - 1) - 0.5) * 14, tall }
  }).sort((a, b) => b.tall - a.tall)
}
const pack = (holder, bagId, color, things) => {
  const goods = one('.holder-goods', holder)
  const key = JSON.stringify([bagId, color, things])
  if (goods.packed === key) return
  goods.packed = key
  goods.innerHTML = stand(bagId, things).map((t) => art(t.id, t.color, `data-inside="${t.id}"`).replace('style="', `style="left:${t.left}%;top:${t.top}%;width:${t.width}%;--turn:${t.turn}deg;`)).join('')
  const front = one(':scope > .art', holder)
  front.style.setProperty('--c', color ? colorOf(color) : 'inherit')
  if (!color) front.style.removeProperty('--c')
  one('use', front).setAttribute('href', `#art-${bagId}`)
}
/* If you are buying a bag, your things go in that one */
const container = (lines) => {
  const bags = lines.filter((line) => (productOf(line.id).holds ?? 0) > 10).sort((a, b) => productOf(b.id).holds - productOf(a.id).holds)
  const own = bags[0]
  const goods = lines.filter((line) => line !== own).flatMap((line) => Array.from({ length: Math.min(3, line.count * (/four/i.test(line.size) ? 2 : 1)) }, () => ({ id: line.id, color: line.color })))
  const used = lines.reduce((sum, line) => sum + productOf(line.id).liters * (/four/i.test(line.size) ? 4 : 1) * (line === own ? line.count - 1 : line.count), 0)
  return { id: own?.id ?? 'dock-tote', color: own?.color ?? 'Harbor blue', own: Boolean(own), goods, used }
}

/* ---- Drawing everything that shows the bag ---- */
const lineRow = (line, i) => {
  const { name } = productOf(line.id)
  const href = one(`[data-link="${line.id}"]`)?.getAttribute('href') ?? '#'
  const step = (n, label, sign) => `<button class="btn icon sm" type="button" data-count-line="${i}" data-step-by="${n}" aria-label="${label} ${text(name)}">${sign}</button>`
  return `<li><a class="thumb" style="--c:${colorOf(line.color)}" href="${href}" tabindex="-1" aria-hidden="true">${art(line.id, line.color)}</a>
    <p><a class="hover:underline" href="${href}">${text(name)}</a><small>${text([line.color, line.size !== 'One' && line.size].filter(Boolean).join(', '))}</small></p><span class="tabular-nums">${money(priceOf(productOf(line.id), line.size) * line.count)}</span>
    <span class="how-many">${step(-1, 'One less', '−')}<output>${line.count}</output>${step(1, 'One more', '+')}</span><button class="btn ghost sm" type="button" data-drop-line="${i}">Remove</button></li>`
}
const write = (node, value) => { if (node.textContent !== String(value)) node.textContent = value }
const draw = () => {
  const { goods, less, method, delivery, total } = sums()
  const count = bag.reduce((sum, line) => sum + line.count, 0)
  const html = bag.map(lineRow).join('')
  for (const list of all('[data-live="lines"]')) {
    if (list.drawn === html) continue
    const at = list.contains(document.activeElement) ? [document.activeElement.dataset.countLine, document.activeElement.dataset.stepBy] : undefined
    list.drawn = html
    list.innerHTML = html
    if (at?.[0]) one(`[data-count-line="${at[0]}"][data-step-by="${at[1]}"]`, list)?.focus()
  }
  for (const node of all('[data-bag-full]')) node.hidden = !count
  for (const node of all('[data-bag-empty]')) node.hidden = Boolean(count)
  for (const node of all('[data-bag-count]')) { node.hidden = !count; write(node, count) }
  for (const node of all('[data-bag-button]')) node.setAttribute('aria-label', count ? `Your bag, ${plural(count, 'thing')}` : 'Your bag, empty')
  for (const node of all('[data-saved-count]')) { node.hidden = !saved.length; write(node, saved.length) }
  const values = { goods: money(goods), less: `−${money(less)}`, code, delivery: delivery ? money(delivery) : 'Free', 'delivery-name': method.name, total: money(total) }
  for (const node of all('[data-sum]')) write(node, values[node.dataset.sum])
  for (const row of all('[data-sum-row="less"]')) row.hidden = !less
  const left = shop.freeFrom - (goods - less)
  for (const bar of all('[data-free-bar]')) bar.value = Math.min(shop.freeFrom, goods - less)
  for (const node of all('[data-free-text]')) write(node, left > 0 ? `${money(left)} more and delivery is free` : 'Delivery is free')
  for (const node of all('[data-way]')) { const it = deliveries.find(({ id }) => id === node.dataset.way); write(node, it.price && !(it.free && left <= 0) ? money(it.price) : 'Free') }
  for (const input of all('[data-checkout] [name="delivery"]')) input.checked = input.value === method.id

  const mine = container(bag)
  for (const holder of all('[data-live-bag="now"]')) pack(holder, mine.id, mine.color, mine.goods)
  const holds = productOf(mine.id).holds
  for (const node of all('[data-bag-room]')) write(node, mine.used > holds ? `${liters(mine.used)}. More than one bag, so we send a box as well.` : `${liters(mine.used)} of ${holds}. ${mine.own ? `It all fits in the ${the(mine.id)} you are buying.` : 'It would all fit in a dock tote.'}`)

  for (const button of all('[data-save]')) button.setAttribute('aria-pressed', String(saved.includes(button.dataset.save)))
  for (const list of all('[data-saved-list]')) {
    for (const item of list.children) item.hidden = !saved.includes(item.dataset.product)
    list.hidden = !saved.length
    one('[data-saved-empty]').hidden = Boolean(saved.length)
  }
}

/* ---- Moving things ---- */
const fly = (svg, from, to, small = 0.2) => {
  if (calm.matches || !svg) return
  const copy = svg.cloneNode(true)
  copy.setAttribute('class', 'art carried')
  copy.removeAttribute('style')
  copy.style.cssText = `--c:${getComputedStyle(svg).getPropertyValue('--c')};left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px`
  document.body.append(copy)
  const x = to.left + to.width / 2 - from.left - from.width / 2
  const y = to.top + to.height / 2 - from.top - from.height / 2
  copy.animate([{ transform: 'none' }, { transform: `translate(${x * 0.55}px, ${Math.min(y, 0) * 0.75 - 60}px) scale(${(1 + small) / 2})`, offset: 0.5 }, { transform: `translate(${x}px, ${y}px) scale(${small})`, opacity: small < 0.3 ? 0.4 : 1 }], { duration: 620, easing: 'cubic-bezier(0.3, 0, 0.3, 1)' }).finished.finally(() => copy.remove())
}
const flyToBag = (svg) => {
  const button = one('[data-bag-button]')
  fly(svg, svg.getBoundingClientRect(), button.getBoundingClientRect(), 0.12)
  if (!calm.matches) one('svg', button).animate([{ transform: 'none' }, { transform: 'scale(1.35) rotate(-8deg)' }, { transform: 'none' }], { duration: 350, delay: 560 })
}
const openBag = { label: 'See your bag', onClick: () => one('#bag').showModal() }

/* ---- The bag you pack yourself ---- */
const packs = new WeakMap()
const packer = (node) => {
  if (!packs.has(node)) packs.set(node, { bag: node.dataset.packer, color: one('.packer-bags :checked', node)?.dataset.color ?? node.closest('[data-product]')?.dataset.color ?? productOf(node.dataset.packer).colors[0], inside: node.dataset.inside.split(' ').filter(Boolean) })
  return packs.get(node)
}
const roomIn = (state) => state.inside.reduce((sum, id) => sum + productOf(id).liters, 0)
const drawPacker = (node, message) => {
  const state = packer(node)
  const thing = (id) => one(`[data-thing="${id}"]`, node)
  const own = productOf(state.bag)
  const used = roomIn(state)
  node.style.setProperty('--c', colorOf(state.color))
  pack(one('.holder', node), state.bag, '', state.inside.map((id) => ({ id, color: thing(id).dataset.color })))
  for (const button of all('[data-thing]', node)) button.setAttribute('aria-pressed', String(state.inside.includes(button.dataset.thing)))
  one('[data-room-bar]', node).style.width = `${Math.min(100, (used / own.holds) * 100)}%`
  const line = one('[data-room]', node)
  if (message) line.innerHTML = message
  else line.textContent = `${Math.round(used * 10) / 10} of ${liters(own.holds)} used, ${((own.weight + state.inside.reduce((sum, id) => sum + productOf(id).weight, 0)) / 1000).toFixed(1)} kilos`
  const cost = own.price + state.inside.reduce((sum, id) => sum + productOf(id).price, 0)
  one('[data-add-packed]', node).textContent = state.inside.length ? `Add bag and ${plural(state.inside.length, 'thing')}, ${money(cost)}` : `Add the empty bag, ${money(cost)}`
}
const toggleThing = (node, id, from) => {
  const state = packer(node)
  const table = one(`[data-thing="${id}"] .art`, node)
  const holder = one('.holder', node)
  if (state.inside.includes(id)) {
    const place = one(`[data-inside="${id}"]`, holder)
    const start = place?.getBoundingClientRect()
    state.inside = state.inside.filter((other) => other !== id)
    if (start) fly(place, start, table.getBoundingClientRect(), table.getBoundingClientRect().width / start.width)
    return drawPacker(node)
  }
  const own = productOf(state.bag)
  const need = productOf(id).liters
  const free = own.holds - roomIn(state)
  if (need > free + 0.001) {
    holder.classList.remove('shake')
    void holder.offsetWidth
    holder.classList.add('shake')
    const bigger = all('.packer-bags input', node).map((input) => productOf(input.value)).filter((b) => b.holds >= roomIn(state) + need).sort((a, b) => a.holds - b.holds)[0]
    return drawPacker(node, `${free > 0.05 ? `Only ${liters(free)} left` : 'The bag is full'}. The ${text(the(id))} needs ${liters(need)}.${bigger ? ` <button type="button" data-use-bag="${bigger.id}" data-then="${id}">Use the ${text(bigger.name.toLowerCase())}</button>` : ''}`)
  }
  const start = from ?? table.getBoundingClientRect()
  state.inside = [...state.inside, id]
  drawPacker(node)
  const place = one(`[data-inside="${id}"]`, holder)
  if (!place || calm.matches) return
  const end = place.getBoundingClientRect()
  place.animate([{ transform: `translate(${start.left - end.left}px, ${start.top - end.top}px) scale(${start.width / end.width})`, transformOrigin: '0 0' }, { transform: `translate(${(start.left - end.left) * 0.4}px, ${-end.height * 0.45}px) scale(1)`, transformOrigin: '0 0', offset: 0.6 }, { transform: 'rotate(var(--turn))', transformOrigin: '0 0' }], { duration: 520, easing: 'cubic-bezier(0.3, 0, 0.3, 1)' })
}
const useBag = (node, id) => {
  const state = packer(node)
  const input = one(`.packer-bags input[value="${id}"]`, node)
  input.checked = true
  state.bag = id
  state.color = input.dataset.color
  const out = []
  while (roomIn(state) > productOf(id).holds) out.push(state.inside.pop())
  drawPacker(node, out.length ? `The ${text(the(id))} holds ${liters(productOf(id).holds)}, so ${out.length === 1 ? `the ${text(the(out[0]))} stays` : `${out.length} things stay`} on the table.` : undefined)
}

/* Dragging a thing. A short press without moving counts as a click. */
let ignoreClick = false
document.addEventListener('pointerdown', (event) => {
  const button = event.target.closest('[data-thing]')
  if (!button || event.button || event.pointerType === 'touch') return
  const node = button.closest('[data-packer]')
  const id = button.dataset.thing
  if (packer(node).inside.includes(id)) return
  const svg = one('.art', button)
  const box = svg.getBoundingClientRect()
  let copy
  const move = (e) => {
    if (!copy && Math.hypot(e.clientX - event.clientX, e.clientY - event.clientY) < 6) return
    if (!copy) {
      copy = svg.cloneNode(true)
      copy.setAttribute('class', 'art carried')
      copy.style.cssText = `--c:${getComputedStyle(svg).getPropertyValue('--c')};left:${box.left}px;top:${box.top}px;width:${box.width}px`
      document.body.append(copy)
      svg.style.visibility = 'hidden'
    }
    copy.style.transform = `translate(${e.clientX - event.clientX}px, ${e.clientY - event.clientY}px) rotate(-4deg)`
  }
  const end = (e) => {
    removeEventListener('pointermove', move)
    removeEventListener('pointerup', end)
    removeEventListener('pointercancel', end)
    if (!copy) return
    ignoreClick = true
    setTimeout(() => { ignoreClick = false })
    const from = copy.getBoundingClientRect()
    copy.remove()
    svg.style.visibility = ''
    const drop = one('.holder', node).getBoundingClientRect()
    if (e.type === 'pointerup' && e.clientX > drop.left - 40 && e.clientX < drop.right + 40 && e.clientY > drop.top - 60 && e.clientY < drop.bottom + 40) toggleThing(node, id, from)
  }
  addEventListener('pointermove', move)
  addEventListener('pointerup', end)
  addEventListener('pointercancel', end)
})

/* ---- Lists: filters, sorting, searching ---- */
const recolor = (item, color) => {
  item.dataset.color = color
  item.style.setProperty('--c', colorOf(color))
  const input = one(`[data-colors] input[value="${color}"]`, item)
  if (input) input.checked = true
}
const filter = (form, keepUrl = true) => {
  const field = (name) => form.elements[name]
  const picked = all('[name="color"]:checked', form).map((input) => input.value)
  const words = (field('q')?.value ?? '').toLowerCase().split(/\s+/).filter(Boolean)
  const top = Number(field('price').value)
  const list = one('.products', form)
  let found = 0
  for (const item of list.children) {
    const product = productOf(item.dataset.product)
    const about = [product.name, product.category, product.about, product.made, ...product.points, ...product.colors].join(' ').toLowerCase()
    const own = product.colors.find((color) => picked.includes(color)) ?? product.colors.find((color) => words.some((word) => color.toLowerCase().includes(word)))
    item.hidden = (picked.length && !product.colors.some((color) => picked.includes(color))) || product.price > top || (field('new').checked && !product.isNew) || (field('stock').checked && product.soldOut) || !words.every((word) => about.includes(word))
    if (own && item.dataset.color !== own) recolor(item, own)
    found += !item.hidden
  }
  const sort = field('sort').value
  const by = { best: (a, b) => b.dataset.rating - a.dataset.rating, low: (a, b) => a.dataset.price - b.dataset.price, high: (a, b) => b.dataset.price - a.dataset.price, name: (a, b) => a.dataset.name.localeCompare(b.dataset.name) }[sort]
  const order = [...list.children].sort(by)
  if (order.some((item, i) => item !== list.children[i])) list.append(...order)
  one('[data-price-out]', form).textContent = money(top)
  one('[data-found]', form).textContent = plural(found, 'thing')
  one('[data-none]', form).hidden = found > 0
  if (!keepUrl) return
  const query = new URLSearchParams()
  if (words.length) query.set('q', words.join(' '))
  if (picked.length) query.set('color', picked.join(','))
  if (top < Number(field('price').max)) query.set('price', top)
  if (field('new').checked) query.set('new', '1')
  if (field('stock').checked) query.set('stock', '1')
  if (sort !== 'best') query.set('sort', sort)
  history.replaceState(history.state, '', `${location.pathname}${String(query) && `?${query}`}`)
}
const startList = (form) => {
  const query = new URLSearchParams(location.search)
  const colors = query.get('color')?.split(',') ?? []
  for (const input of all('[name="color"]', form)) input.checked = colors.includes(input.value)
  if (query.get('price')) form.elements.price.value = query.get('price')
  if (query.get('q') && form.elements.q) form.elements.q.value = query.get('q')
  form.elements.new.checked = query.has('new')
  form.elements.stock.checked = query.has('stock')
  if (['low', 'high', 'name'].includes(query.get('sort'))) form.elements.sort.value = query.get('sort')
  filter(form, false)
}

/* ---- One product ---- */
const chosen = (item) => ({ id: item.dataset.product, color: item.dataset.color, size: item.dataset.size ?? '' })
const samples = { 'pocket-sling': ['log-book', 'tin-candle'], 'wash-bag': ['steel-flask', 'tin-candle', 'enamel-mug'] }
const drawProduct = (page) => {
  const { id, color, size } = chosen(page)
  const name = one('[data-color-name]', page)
  if (name) write(name, color)
  const price = one('[data-price]', page)
  if (price) write(price, money(priceOf(productOf(id), size)))
  const inBag = one('[data-live-bag="this"]', page)
  if (inBag) pack(inBag, 'dock-tote', id === 'dock-tote' ? color : 'Harbor blue', [{ id, color }])
}
const pickColor = (input) => {
  const item = input.closest('[data-product]')
  recolor(item, input.value)
  try { sessionStorage[`harbor-color-${item.dataset.product}`] = input.value } catch {}
  if (!one('[data-color-name]', item)) return
  drawProduct(item)
  const node = one('[data-packer]', item)
  if (node) { packer(node).color = input.value; drawPacker(node) }
}

/* ---- Orders ---- */
const placeOrder = (form) => {
  const answers = Object.fromEntries(new FormData(form))
  // Your turn: send `answers` and `bag` to your server, take the payment there, and use the number it returns.
  save('harbor-order', { number: 20419 + Math.floor(Math.random() * 500), email: answers.email, lines: bag })
  bag = []
  code = ''
  save('harbor-bag', bag)
  save('harbor-code', code)
  location.href = form.dataset.go
}
const showOrder = () => {
  const order = load('harbor-order')
  const lines = order?.lines ?? firstBag
  if (order) {
    for (const node of all('[data-order-number]')) write(node, order.number)
    for (const node of all('[data-order-email]')) write(node, order.email)
  }
  const mine = container(lines)
  for (const holder of all('[data-live-bag="order"]')) pack(holder, mine.id, mine.color, mine.goods)
}
const track = (form) => {
  const { number } = Object.fromEntries(new FormData(form))
  const own = load('harbor-order')
  const order = JSON.parse(form.dataset.track).find((o) => o.number === Number(number)) ?? (own?.number === Number(number) ? { step: 0, arrives: 'in 3 to 5 days' } : undefined)
  const route = one('[data-route]')
  if (!order) return say('No order with that number. Check your email for the five digits.', { color: 'danger' })
  route.style.setProperty('--step', order.step)
  const steps = all('.steps li', route)
  steps.forEach((step, i) => (i === order.step ? step.setAttribute('aria-current', 'step') : step.removeAttribute('aria-current')))
  one('[data-track-state]').textContent = steps[order.step].textContent
  one('[data-track-when]').textContent = `${order.step === 4 ? 'Arrived' : 'Arrives'} ${order.arrives}`
}

/* ---- Theme ---- */
const syncTheme = () => {
  const dark = root.dataset.mode ? root.dataset.mode === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  for (const input of all('[data-theme-pick] input')) input.checked = [root.dataset.theme, dark ? 'dark' : 'light'].includes(input.value)
}
document.addEventListener('toggle', syncTheme, true)

/* ---- Starting. Next.js changes the page without loading it again, so this looks after each change. ---- */
const known = new WeakSet()
const start = () => {
  let news = false
  for (const node of all('[data-packer], [data-goods-list], [data-color-name], [data-live-bag], [data-live], [data-save], [data-saved-list], [data-bag-full], [data-product], [data-fill]')) {
    if (known.has(node)) continue
    known.add(node)
    news = true
    if ('product' in node.dataset) {
      let color
      try { color = sessionStorage[`harbor-color-${node.dataset.product}`] } catch {}
      if (color && colors[color] && one('[data-color-name]', node)) recolor(node, color)
      if (one('[data-color-name]', node)) drawProduct(node)
    }
    if ('packer' in node.dataset) drawPacker(node)
    if ('goodsList' in node.dataset) startList(node)
    if (node.dataset.liveBag === 'order') showOrder()
    if (node.dataset.liveBag === 'sample') pack(node, node.dataset.holder, node.closest('[data-product]') ? '' : 'Rust', (samples[node.dataset.holder] ?? ['wool-blanket', 'steel-flask', 'log-book', 'harbor-umbrella']).map((id, i) => ({ id, color: productOf(id).colors[(i + 1) % productOf(id).colors.length] })))
  }
  if (news) draw()
}
start()
new MutationObserver(start).observe(document.body, { childList: true, subtree: true })

document.addEventListener('click', (event) => {
  const inside = event.target.closest('.packer [data-inside].art')
  if (inside) return toggleThing(inside.closest('[data-packer]'), inside.dataset.inside)
  const button = event.target.closest('button')
  if (!button) return
  const d = button.dataset
  if ('thing' in d && !ignoreClick) toggleThing(button.closest('[data-packer]'), d.thing)
  if ('useBag' in d) { const node = button.closest('[data-packer]'); useBag(node, d.useBag); toggleThing(node, d.then); one(`[data-thing="${d.then}"]`, node).focus({ preventScroll: true }) }
  if ('addPacked' in d) {
    const node = button.closest('[data-packer]')
    const state = packer(node)
    put([...state.inside.map((id) => ({ id, color: one(`[data-thing="${id}"]`, node).dataset.color, size: productOf(id).sizes?.[0][0] })), { id: state.bag, color: state.color }])
    flyToBag(one('.holder > .art', node))
    say(`The ${the(state.bag)}${state.inside.length ? ` and ${plural(state.inside.length, 'thing')}` : ''} went into your bag`, { color: 'success', action: openBag })
  }
  if ('add' in d) {
    const item = button.closest('[data-product]')
    put([chosen(item)])
    flyToBag(one('[data-view="front"]:not([hidden]) .art, .ground .art', item) ?? one('.art', button.closest('.product-top') ?? item))
    say(`${productOf(item.dataset.product).name}, ${item.dataset.color}, is in your bag`, { color: 'success', action: openBag })
  }
  if ('addScene' in d) {
    const scene = button.closest('[data-things]')
    const things = JSON.parse(scene.dataset.things)
    const before = structuredClone(bag)
    put(things.map(([id, color]) => ({ id, color, size: productOf(id).sizes?.[0][0] })))
    const out = things.filter(([id]) => productOf(id).soldOut).map(([id]) => the(id))
    for (const svg of all('.scene-picture > .art', scene)) flyToBag(svg)
    say(out.length ? `In your bag. The ${out.join(' and ')} is sold out until April.` : 'Everything in the picture is in your bag', { color: 'success', action: { label: 'Undo', onClick: () => { bag = before; keep() } } })
  }
  if ('save' in d) {
    const on = !saved.includes(d.save)
    saved = on ? [...saved, d.save] : saved.filter((id) => id !== d.save)
    save('harbor-saved', saved)
    draw()
    if (on && !calm.matches) one('svg', button).animate([{ transform: 'none' }, { transform: 'scale(1.4)' }, { transform: 'none' }], 300)
    if (!on && button.closest('[data-saved-list]')) say(`${productOf(d.save).name} is no longer saved`, { action: { label: 'Undo', onClick: () => { saved = [...saved, d.save]; save('harbor-saved', saved); draw() } } })
  }
  if ('countLine' in d) {
    const line = bag[d.countLine]
    line.count = Math.min(20, line.count + Number(d.stepBy))
    if (line.count < 1) return drop(Number(d.countLine))
    keep()
  }
  if ('dropLine' in d) drop(Number(d.dropLine))
  if ('showFilters' in d) button.setAttribute('aria-expanded', String(one('.filter-set', button.closest('form')).classList.toggle('open')))
  if ('tell' in d) { button.textContent = 'We will write to you'; button.setAttribute('aria-disabled', 'true'); if (!saved.includes(button.closest('[data-product]').dataset.product)) { saved = [...saved, button.closest('[data-product]').dataset.product]; save('harbor-saved', saved); draw() } say('Saved. We write when the boat brings more.', { color: 'success' }) }
  if ('again' in d) { put(JSON.parse(d.again).map(([id, color, size, count]) => ({ id, color, size, count }))); say('The same things are in your bag again', { color: 'success', action: openBag }) }
  if ('fill' in d) { const form = button.closest('form'); for (const [name, value] of Object.entries(JSON.parse(d.fill))) form.elements[name].value = value; goesTo(form) }
  if ('useFirst' in d) {
    const list = button.closest('[data-addresses]')
    const badge = one('[data-first]', list)
    const swap = button.cloneNode(true)
    button.replaceWith(badge.cloneNode(true))
    badge.replaceWith(swap)
    say('We use this address first now', { color: 'success' })
  }
  if ('dropAddress' in d) {
    const card = button.closest('.address')
    if (one('[data-first]', card)) return say('This address is used first. Choose another one before you remove it.')
    card.hidden = true
    say('Address removed', { action: { label: 'Undo', onClick: () => { card.hidden = false } } })
  }
})
const drop = (i) => {
  const [gone] = bag.splice(i, 1)
  keep()
  say(`${productOf(gone.id).name} is out of your bag`, { action: { label: 'Undo', onClick: () => { bag.splice(i, 0, { ...gone, count: Math.max(1, gone.count) }); keep() } } })
}
const goesTo = (form) => { const v = (name) => form.elements[name].value; write(one('[data-goes-to]', form), [v('name'), v('street'), `${v('city')} ${v('postal')}`].filter((part) => part.trim()).join(', ')) }

document.addEventListener('change', ({ target }) => {
  if (target.closest('[data-theme-pick]')) { try { localStorage[['light', 'dark'].includes(target.value) ? 'mode' : 'theme'] = target.value } catch {} return }
  if (target.closest('.packer-bags')) return useBag(target.closest('[data-packer]'), target.value)
  if (target.closest('[data-colors]')) return pickColor(target)
  if (target.closest('[data-sizes]')) { const page = target.closest('[data-product]'); page.dataset.size = target.value; return drawProduct(page) }
  if (target.name === 'view') { for (const view of all('[data-view]', target.closest('.look-at'))) view.hidden = view.dataset.view !== target.value; return }
  if (target.closest('[data-checkout]') && target.name === 'delivery') { way = target.value; save('harbor-way', way); return draw() }
  if (target.closest('[data-goods-list]')) filter(target.closest('[data-goods-list]'))
})
document.addEventListener('input', ({ target }) => {
  if (target.matches('[data-query], [data-goods-list] [name="price"]')) filter(target.form)
  if (target.closest('[data-checkout]')) goesTo(target.form)
})
document.addEventListener('reset', ({ target }) => { if (target.matches('[data-goods-list]')) setTimeout(() => { for (const item of all('.product', target)) recolor(item, productOf(item.dataset.product).colors[0]); filter(target) }) })

/* Forms. Your turn: send the answers to your server here. */
document.addEventListener('submit', (event) => {
  const form = event.target
  if (form.method === 'dialog') return
  event.preventDefault()
  const d = form.dataset
  if ('checkout' in d) return placeOrder(form)
  if ('go' in d) { location.href = d.go; return }
  if ('track' in d) return track(form)
  if ('code' in d) {
    const typed = form.elements.code.value.trim().toUpperCase()
    const good = Object.hasOwn(codes, typed)
    if (good) { code = typed; save('harbor-code', code); draw() }
    one('[data-code-note]').textContent = good ? `${typed} takes ${codes[typed]} percent off.` : typed ? `We do not know the code ${typed}.` : 'Type a code first.'
  }
  if ('letter' in d) { one('[data-letter-note]').textContent = `The next letter goes to ${form.elements.email.value}.`; form.reset() }
  if ('done' in d) { say(d.done, { color: 'success' }); if (form.elements.question) form.reset() }
  if ('newAddress' in d) {
    const list = one('[data-addresses]')
    const card = list.children[1].cloneNode(true)
    card.hidden = false
    one('h2', card).textContent = form.elements.name.value
    one('address', card).replaceChildren(...[form.elements.street.value, form.elements.city.value].map((value) => Object.assign(document.createElement('span'), { className: 'block', textContent: value })))
    const first = one('[data-first]', card)
    if (first) first.outerHTML = '<button class="btn sm" type="button" data-use-first>Use this first</button>'
    list.lastElementChild.before(card)
    form.closest('dialog').close()
    form.reset()
    say('Address saved', { color: 'success' })
  }
})

/* Another tab changed the bag */
addEventListener('storage', ({ key }) => {
  if (key === 'theme' || key === 'mode') { const value = localStorage[key]; if (value) root.dataset[key] = value }
  if (!key?.startsWith('harbor-')) return
  bag = load('harbor-bag', firstBag)
  saved = load('harbor-saved', firstSaved)
  code = load('harbor-code', '')
  draw()
})
