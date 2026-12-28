/* The home page: the sentence under the wheels, the chosen theme and the project viewer. The kit moves the wheels and panels. */
/* The word in the middle of each wheel is a class. */
const box = document.querySelector('[data-words]')
const result = box.querySelector('[data-result]')
const makes = new Map([...box.querySelectorAll('[data-make]')].map((make) => [make.dataset.make, make]))
const styleWheel = box.querySelector('[aria-label="Style"]')

/* The wheel someone is rolling by hand. Spin rolls them all, so then it is none. */
let held = null
for (const type of ['pointerdown', 'wheel', 'keydown']) box.addEventListener(type, ({ target }) => { held = target.closest('[role=radiogroup]') }, { capture: true, passive: true })

box.addEventListener('change', ({ target }) => {
  if (!target.closest('.wheels')) return
  const [component, color, style, size] = [...box.querySelectorAll('.wheels input:checked')].map((input) => input.value)
  const make = makes.get(component)
  /* Not every component has styles. Rolling the style wheel then brings back a button, which has them all. */
  const styled = 'styled' in make.dataset
  if (!styled && held === styleWheel && styleWheel.contains(target)) return box.querySelector('input[value=btn]').click()
  styleWheel.toggleAttribute('data-resting', !styled)
  const sentence = [component, color, styled && style, size].filter(Boolean).join(' ')
  box.querySelector('[data-sentence]').textContent = sentence
  result.innerHTML = make.innerHTML.replace('{class}', sentence)
})

/* Carat reads the class out loud, or only moves its mouth where the browser has no voice. */
const say = box.querySelector('[data-say]')
let quiet
/* The gentlest English voice on this device, best first. Browsers load the list late, so ask for it now. */
const gentle = ['Ava', 'Aria', 'Jenny', 'Sonia', 'Samantha', 'Google UK English Female', 'Zira', 'Hazel']
const softVoice = () => {
  const voices = speechSynthesis.getVoices().filter((voice) => voice.lang.startsWith('en'))
  return gentle.map((name) => voices.find((voice) => voice.name.includes(name))).find(Boolean)
}
window.speechSynthesis?.getVoices()
say.addEventListener('click', () => {
  const carat = say.querySelector('[data-carat]')
  const stop = () => { clearTimeout(quiet); carat.classList.remove('talk') }
  clearTimeout(quiet)
  carat.classList.add('talk')
  quiet = setTimeout(stop, 4000)
  if (!window.speechSynthesis) return
  const speech = new SpeechSynthesisUtterance(box.querySelector('[data-sentence]').textContent.replace('btn', 'button').replace(/\b(xs|sm|md|lg|xl)$/, (size) => ({ xs: 'extra small', sm: 'small', md: 'medium', lg: 'large', xl: 'extra large' })[size]))
  speech.lang = 'en-US'
  speech.voice = softVoice() ?? null
  speech.rate = 0.85
  speech.pitch = 1.1
  speech.volume = 0.6
  speech.onend = stop
  speechSynthesis.cancel()
  speechSynthesis.speak(speech)
})

/* ui-kit.js changes the theme, this remembers it. */
document.querySelector('[data-theme-picker]').addEventListener('change', ({ target }) => {
  try { localStorage.theme = target.value } catch {}
})

/* Project viewer */
const viewer = document.querySelector('[data-projects]')
viewer.addEventListener('change', ({ target: { value, dataset } }) => {
  /* A new frame, so the Back button leaves the page and not the preview */
  const old = viewer.querySelector('iframe')
  const frame = old.cloneNode()
  frame.title = `${dataset.name} preview`
  frame.loading = 'eager'
  frame.src = dataset.url
  old.replaceWith(frame)
  viewer.querySelector('p[data-summary]').textContent = dataset.summary
  const open = viewer.querySelector('[data-open]')
  open.textContent = `Open ${dataset.name}`
  open.href = `/templates/${value}/`
})

/* The chart code, with its world map, loads when the charts come near. */
new IntersectionObserver(([entry], watch) => {
  if (!entry.isIntersecting) return
  watch.disconnect()
  import('@jaisehgal26/ui-kit/maps.js').then(() => import('@jaisehgal26/ui-kit/charts.js'))
}, { rootMargin: '600px' }).observe(document.querySelector('[data-charts]'))
