/*
  What the pages do beyond the kit. Everything is switched on by data attributes, so it works
  the same in Next.js and in plain HTML. There is no server: search for "Your turn".
*/
import { toast } from '../ui-kit/ui-kit.js'

const root = document.documentElement
const all = (selector, from = document) => [...from.querySelectorAll(selector)]
const save = (key, value, store = 'localStorage') => { try { window[store][key] = value } catch {} }
const load = (key, store = 'localStorage') => { try { return window[store][key] } catch { return undefined } }
const wait = (ms) => new Promise((done) => setTimeout(done, ms))
const morning = (value) => root.style.setProperty('--morning', value)
save('seen', 'yes', 'sessionStorage')

/* ---- Theme ---- */
const syncTheme = () => {
  const dark = root.dataset.mode ? root.dataset.mode === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  for (const input of all('[data-theme-pick] input')) input.checked = [root.dataset.theme, dark ? 'dark' : 'light'].includes(input.value)
}
document.addEventListener('toggle', syncTheme, true)
addEventListener('storage', () => { root.dataset.theme = load('theme') ?? 'royal'; if (load('mode')) root.dataset.mode = load('mode') })

/* ---- Who you are: kept in this tab only, so the next screen can show your address. Never put it in a link. ---- */
const who = (key) => load(`who-${key}`, 'sessionStorage') ?? ''
const print = () => {
  for (const node of all('[data-say="email"]')) { node.dataset.plain ??= node.textContent; node.textContent = who('email') || node.dataset.plain }
  for (const node of all('[data-print]')) node.textContent = who('name') || who('email').split('@')[0] || 'You'
  for (const node of all('[data-first]')) node.textContent = who('name').split(' ')[0] || node.textContent
}
const inboxes = { 'gmail.com': ['Gmail', 'https://mail.google.com'], 'outlook.com': ['Outlook', 'https://outlook.live.com'], 'hotmail.com': ['Outlook', 'https://outlook.live.com'], 'icloud.com': ['iCloud Mail', 'https://www.icloud.com/mail'], 'yahoo.com': ['Yahoo Mail', 'https://mail.yahoo.com'] }
const domain = (email) => email.split('@')[1]?.toLowerCase() ?? ''

/* Next.js changes the page without loading it again, so this looks after each change. */
const known = new WeakSet()
const start = () => {
  let fresh = false
  for (const node of all('[data-form], [data-inbox], [data-resend], [data-say], [data-print], [data-first], .route')) {
    if (known.has(node)) continue
    known.add(node)
    fresh = true
    if (node.matches('[data-form="sign-in"], [data-form="sign-up"], [data-form="forgot"]')) for (const key of ['name', 'email']) if (node.elements[key] && !node.elements[key].value) node.elements[key].value = who(key)
    if ('inbox' in node.dataset) { const [name, url] = inboxes[domain(who('email'))] ?? []; if (name) { node.href = url; node.textContent = `Open ${name}`; node.hidden = false } }
    if ('resend' in node.dataset) countDown(node)
    if (node.matches('.route')) new MutationObserver(() => follow(node)).observe(node, { subtree: true, attributeFilter: ['aria-current'] })
  }
  if (!fresh) return
  print()
  morning(0)
}
const follow = (route) => {
  const at = all('.steps > li', route).findIndex((step) => step.ariaCurrent)
  if (at >= 0) route.style.setProperty('--at', at)
}

/* ---- Password ---- */
/* Your turn: check it again on your server, best against a list of leaked passwords. */
const common = /^(password|passwort|qwert|123|abc|letmein|welcome|iloveyou|admin|vesper)[\w!.?]*$/i
const judge = (value, form) => {
  if (!value) return [0, 'Use at least 10 characters. A few words in a row are easy to remember and hard to guess.']
  const mine = ['name', 'email'].map((key) => form.elements[key]?.value || who(key)).flatMap((text) => text.toLowerCase().split(/[\s@.]+/)).filter((part) => part.length > 3)
  if (common.test(value) || new Set(value).size < 5) return [0, 'This one is among the first that people try. Choose something of your own.']
  if (mine.some((part) => value.toLowerCase().includes(part) && value.length - part.length < 8)) return [0, 'It is close to your name or email. Choose something else.']
  if (value.length < 10) return [0, `${10 - value.length} more ${value.length === 9 ? 'character' : 'characters'} to go.`]
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^\w]/].filter((kind) => kind.test(value)).length
  const score = Math.min(4, 1 + (value.length >= 13) + (value.length >= 17) + (kinds >= 3))
  return [score, ['', 'Good enough. A little longer would be better.', 'Good. It would take years to guess.', 'Strong. It would take centuries to guess.', 'Very strong. Sleep well.'][score]]
}
const measure = (input) => {
  const [score, tip] = judge(input.value, input.form)
  const box = document.querySelector(`[data-strength="${input.name}"]`)
  all('.marks i', box).forEach((mark, i) => mark.classList.toggle('on', i < score))
  box.querySelector('[data-tip]').textContent = tip
  input.setCustomValidity(input.value && !score ? tip : '')
  morning(score / 4)
}

/* ---- Email typos: gmial.com, hotmail.con ---- */
const places = ['gmail.com', 'outlook.com', 'hotmail.com', 'icloud.com', 'yahoo.com']
const distance = (a, b) => {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) { let last = row[0]; row[0] = i; for (let j = 1; j <= b.length; j++) { const keep = row[j]; row[j] = Math.min(row[j] + 1, row[j - 1] + 1, last + (a[i - 1] !== b[j - 1])); last = keep } }
  return row[b.length]
}
const suggest = (input) => {
  const box = input.closest('div').querySelector('[data-suggest]')
  if (!box) return
  const typed = domain(input.value)
  const close = typed && !places.includes(typed) && places.find((place) => distance(typed, place) <= 2)
  box.hidden = !close
  if (close) box.querySelector('[data-use]').textContent = `${input.value.split('@')[0]}@${close}`
}

/* ---- Forms ---- */
const busy = (button, on) => {
  button.querySelector('.loading')?.remove()
  button.ariaDisabled = on ? 'true' : null
  if (on) button.insertAdjacentHTML('afterbegin', '<span class="loading sm" role="status" aria-label="One moment"></span>')
}
const problem = (form, text) => {
  const box = form.querySelector('[data-problem]')
  box.hidden = !text
  box.querySelector('[data-problem-text]').textContent = text
}
const go = async (form) => { morning(1); await wait(form.dataset.form === 'sign-in' ? 900 : 200); location.href = form.dataset.go }
const wrongCode = (form, text) => {
  const input = form.elements.code
  const note = form.querySelector('[data-code-problem]')
  input.ariaInvalid = text ? 'true' : null
  note.hidden = !text
  note.textContent = text
  if (!text) return
  const box = input.closest('.otp')
  box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake')
  input.select()
}
let tries = 0
let locked = 0

/* Your turn: replace each of these with a call to your server. */
const answers = {
  'sign-in': async (form) => {
    if (Date.now() < locked) return problem(form, `Too many tries. Wait ${Math.ceil((locked - Date.now()) / 1000)} seconds, or choose a new password.`)
    if (form.elements.password.value === form.dataset.demo) return go(form)
    tries += 1
    if (tries >= 5) { tries = 0; locked = Date.now() + 30000; problem(form, 'Too many tries. Wait 30 seconds, or choose a new password.') }
    else problem(form, tries < 3 ? 'That email and password do not match.' : `That email and password do not match. ${5 - tries} ${tries === 4 ? 'try' : 'tries'} left.`)
    form.elements.password.focus()
    form.elements.password.select()
  },
  'sign-up': go,
  forgot: go,
  code: (form) => (form.elements.code.value === form.dataset.demo ? go(form) : wrongCode(form, 'That is not the code. Check the latest email.')),
  'new-password': () => {
    document.querySelector('[data-before]').hidden = true
    const after = document.querySelector('[data-after]')
    after.hidden = false
    after.focus()
    morning(1)
  },
  'two-step': (form) => {
    if (form.elements.code.value !== form.dataset.demo) return wrongCode(form, 'That is not the code. Wait for the next one and try again.')
    form.closest('dialog').close()
    form.reset()
    twoStep(true)
    document.getElementById('codes').showModal()
  },
  save: (form) => {
    const current = form.elements.current
    if (current && current.value !== form.dataset.demo) {
      current.setCustomValidity('That is not your current password')
      current.reportValidity()
      return
    }
    if (form.elements.name) { save('who-name', form.elements.name.value, 'sessionStorage'); print() }
    form.closest('dialog')?.close()
    if (current) { form.reset(); for (const input of all('[data-fresh]', form)) measure(input) }
    toast(form.dataset.done, { color: 'success' })
  },
  delete: (form) => { for (const key of ['name', 'email']) save(`who-${key}`, '', 'sessionStorage'); location.href = form.dataset.go },
}
document.addEventListener('submit', async (event) => {
  const form = event.target
  if (!form.matches('[data-form]')) return
  event.preventDefault()
  const button = form.querySelector('button:not([type])')
  if (button.ariaDisabled) return
  if (!['save', 'delete'].includes(form.dataset.form)) for (const key of ['name', 'email']) if (form.elements[key]) save(`who-${key}`, form.elements[key].value.trim(), 'sessionStorage')
  busy(button, true)
  await wait(700)
  busy(button, false)
  await answers[form.dataset.form](form)
})

/* ---- Buttons ---- */
const countDown = async (button) => {
  button.dataset.text ??= button.textContent
  button.ariaDisabled = 'true'
  for (let left = Number(button.dataset.resend); left > 0 && button.isConnected; left--) { button.textContent = `${button.dataset.text} in ${left} s`; await wait(1000) }
  button.textContent = button.dataset.text
  button.ariaDisabled = null
}
const twoStep = (on) => {
  const box = document.querySelector('[data-two-step]')
  box.querySelector('[data-state]').textContent = on ? 'On' : 'Off'
  box.querySelector('[data-state]').classList.toggle('success', on)
  box.querySelector('[data-state-text]').textContent = on ? 'We ask for a code on new devices.' : 'Only your password protects this account.'
  box.querySelector('[data-turn-on]').hidden = on
  box.querySelector('[data-on]').hidden = !on
}
const undo = (rows, text) => {
  const spots = rows.map((row) => [row, row.parentElement, row.nextElementSibling])
  for (const row of rows) row.remove()
  toast(text, { action: { label: 'Undo', onClick: () => { for (const [row, list, next] of spots.toReversed()) list.insertBefore(row, next?.isConnected ? next : null) } } })
}
const press = {
  reveal: (button) => {
    const input = document.getElementById(button.dataset.reveal)
    const show = input.type === 'password'
    input.type = show ? 'text' : 'password'
    button.textContent = show ? 'Hide' : 'Show'
    button.ariaPressed = String(show)
  },
  use: (button) => { const box = button.closest('[data-suggest]'); const input = box.parentElement.querySelector('input'); input.value = button.textContent; box.hidden = true; input.dispatchEvent(new Event('input', { bubbles: true })); input.focus() },
  fill: (button) => {
    const input = document.querySelector(button.dataset.fill === 'code' ? 'dialog[open] [name=code], main [name=code]' : '[name=password]')
    input.value = button.textContent
    input.dispatchEvent(new Event('input', { bubbles: true }))
    input.focus()
  },
  /* Your turn: passkeys start with navigator.credentials.get() and .create(). For Google, go to your sign-in address. */
  way: (button) => toast(button.dataset.way === 'Google' ? 'Here you go to Google and come back signed in' : button.dataset.way === 'add' ? 'Here your device asks to save a passkey' : 'Here your device asks for your face, finger or PIN'),
  resend: (button) => { toast(button.dataset.again, { color: 'success' }); countDown(button) },
  stillButton: (button) => { const still = root.toggleAttribute('data-still'); button.ariaPressed = String(still); button.textContent = still ? 'Drive on' : 'Stop the train' },
  copy: (button) => navigator.clipboard.writeText(button.dataset.copy).then(() => toast('Copied', { color: 'success' }), () => toast('Your browser did not allow copying', { color: 'danger' })),
  save: (button) => { const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([button.dataset.save], { type: 'text/plain' })), download: 'vesper-backup-codes.txt' }); link.click(); URL.revokeObjectURL(link.href) },
  remove: (button) => { const list = button.closest('ul'); undo([button.closest('li')], button.dataset.remove); list.querySelector('button')?.focus() },
  removeOthers: () => { const rows = all('#devices [data-other]'); if (rows.length) undo(rows, 'Signed out everywhere else'); else toast('This is the only device') },
  turnOff: () => { twoStep(false); toast('Two steps turned off') },
}
document.addEventListener('click', ({ target }) => {
  const button = target.closest('button')
  if (!button || button.ariaDisabled) return
  for (const [name, action] of Object.entries(press)) if (name in button.dataset) action(button)
})
document.addEventListener('input', ({ target }) => {
  if (target.matches('.otp input')) { target.value = target.value.replace(/\D/g, ''); if (target.ariaInvalid) wrongCode(target.form, '') }
  if (target.name === 'current') target.setCustomValidity('')
  if ('fresh' in target.dataset) measure(target)
  // The ticket prints your name while you type it.
  if (['name', 'email'].includes(target.name) && document.querySelector('[data-print]')) { save(`who-${target.name}`, target.value.trim(), 'sessionStorage'); print() }
})
document.addEventListener('focusout', ({ target }) => { if (target.matches?.('input[type=email]')) suggest(target) })
document.addEventListener('focusin', ({ target }) => { if (target.closest?.('.wizard')) { const email = target.closest('.wizard').elements.email?.value; if (email) { save('who-email', email.trim(), 'sessionStorage'); print() } } })
document.addEventListener('change', ({ target }) => {
  if (!target.closest('[data-theme-pick]')) return
  save(target.name, target.value)
})
for (const type of ['keydown', 'keyup']) document.addEventListener(type, (event) => {
  if (!event.getModifierState) return
  const note = event.target.name && document.querySelector(`[data-caps="${event.target.name}"]`)
  if (note) note.hidden = !event.getModifierState('CapsLock')
})

start()
new MutationObserver(start).observe(document.body, { childList: true, subtree: true })
