---
title: Move from version 2
summary: The words are shorter and the commas are gone. Paste a file and it is done.
group: Use it
---

Version 3 changed how a file is written, not what it can do. Every version 2 file has an exact version 3 twin.

## Convert a file

Paste a version 2 file on the left.

{{upgrade}}

For a whole folder, use the command. It keeps the old files beside the new ones, with `.old` on the end.

```sh
heddle upgrade patterns/*.heddle
```

## What changed

| Version 2 | Version 3 |
| --- | --- |
| `warp: navy x8, white x8` | `warp indigo*8 white*8` |
| `shafts: 1,2,3,4` | `thread 1 2 3 4` |
| `tieup: 12 23 34 41` | `tie 1+2 2+3 3+4 4+1` |
| `picks: 1,2,3,4` | `tread 1 2 3 4` |
| `density: 24` | `sett 24` |
| `color sky = #9ec1d9` | `yarn sky #9ec1d9` |
| `# a note` | `// a note` |

The plus sign in `tie` is there because version 2 could not write shaft 12. It read as 1 and 2.

## Yarn names

Five yarns have new names, after plants that dyers used. The colors are the same.

| Before | Now |
| --- | --- |
| `navy` | `indigo` |
| `red` | `madder` |
| `gold` | `weld` |
| `green` | `moss` |
| `brown` | `walnut` |

## In JavaScript

`parse` and `render` are now `weave` and `clothSvg`. `weave` returns problems where `parse` threw an error.

```js [Version 3]
const cloth = weave(text)
if (cloth.ok) box.innerHTML = clothSvg(cloth)
```
```js [Version 2]
try {
  box.innerHTML = render(parse(text))
} catch (error) {
  console.log(error.message)
}
```

Not ready yet? The [version 2 pages](/v2/start) stay online. See [how long it is supported](/versions).
