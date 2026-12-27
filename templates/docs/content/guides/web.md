---
title: Put cloth on a web page
summary: Draw it on the server, or let people change it in the browser.
group: Use it
---

`clothSvg` returns a string. Put it anywhere HTML can go. One repeat is drawn once and the browser tiles it, so a full screen costs no more than a stamp.

```js [React]
import { weave, clothSvg } from '@example/heddle'

const cloth = weave('use twill\nwarp white*4 indigo*4\nweft white*4 indigo*4')

export function Header() {
  return <div className="cloth" dangerouslySetInnerHTML={{ __html: clothSvg(cloth) }} />
}
```
```js [Plain JavaScript]
import { weave, clothSvg } from '@example/heddle'

const box = document.querySelector('.cloth')
box.innerHTML = clothSvg(weave('use twill\nwarp white*4 indigo*4\nweft white*4 indigo*4'))
```

Give the box a height. The cloth fills it.

## More than one on a page

Each picture needs its own `id`. Two with the same `id` would both show the first cloth.

```js
clothSvg(shirt, { id: 'shirt', size: 6 })
clothSvg(scarf, { id: 'scarf', size: 12 })
```

`size` is how wide one thread is, in pixels.

## Let people edit

`weave` never throws. Check `ok` before you draw, and keep the last good cloth on screen while somebody is typing.

```js
input.addEventListener('input', () => {
  const cloth = weave(input.value)
  if (cloth.ok) box.innerHTML = clothSvg(cloth)
  note.textContent = cloth.problems[0]?.message ?? ''
})
```

> [!NOTE]
> It is safe to draw text from strangers. Only known yarn names and hex colors reach the picture.

## Follow your colors

`main`, `metal` and `deep` use the CSS variables `--ui-primary`, `--ui-accent` and `--ui-secondary`. When those change, the cloth changes with them. It does not need to be drawn again.
