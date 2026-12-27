---
title: Install Heddle
summary: One package, with a library for your code and a command for your terminal.
group: Start
---

You need Node 20 or newer. Heddle has no other dependencies.

```sh [npm]
npm install @example/heddle
```
```sh [pnpm]
pnpm add @example/heddle
```
```sh [yarn]
yarn add @example/heddle
```

## Check that it works

Make a file called `first.heddle`.

```heddle
use twill
warp white*4 indigo*4
weft white*4 indigo*4
```

Then draw it.

```sh [Command line]
npx heddle weave first.heddle -o first.svg
```
```js [JavaScript]
import { readFile, writeFile } from 'node:fs/promises'
import { weave, clothSvg } from '@example/heddle'

const cloth = weave(await readFile('first.heddle', 'utf8'))
await writeFile('first.svg', clothSvg(cloth))
```

Open `first.svg` in a browser. You should see houndstooth.

## Without a build step

The library is one file and runs in the browser as it is.

```html
<div id="cloth" style="height: 300px"></div>
<script type="module">
  import { weave, clothSvg } from './heddle.js'
  cloth.innerHTML = clothSvg(weave('warp white*6 indigo*6'))
</script>
```

> [!NOTE]
> A module does not load from a file you opened by double-clicking. Use a small local server, like `npx serve`.
