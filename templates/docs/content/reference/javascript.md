---
title: JavaScript
summary: Four functions. None of them throws.
group: More
example: weave(text)
---

```js
import { weave, clothSvg, draftSvg, upgrade } from '@example/heddle'
```

## weave(text)

Reads a Heddle file and returns a cloth.

```js [Good file]
const cloth = weave('use twill\nwarp white*4 indigo*4')

cloth.ok            // true
cloth.repeat        // { wide: 8, tall: 4 }
cloth.shafts        // 4
cloth.float         // 2
cloth.up(0, 0)      // true: thread 1 is on top in row 1
cloth.warnings      // []
```
```js [File with a problem]
const cloth = weave('use twil')

cloth.ok            // false
cloth.problems      // [{ code: 'unknown-weave', line: 1,
                    //    message: 'There is no weave called twil.',
                    //    help: 'Did you mean twill?' }]
```

| Field | Type | What it is |
| --- | --- | --- |
| `ok` | boolean | `false` if there is a problem. The fields below are then missing. |
| `problems` | array | `code`, `line`, `message` and `help` for each. |
| `warnings` | array | The same shape. The cloth can still be drawn. |
| `warp`, `weft` | string array | Yarn names, with repeats written out. |
| `thread`, `tread` | number array | Shafts and treadles, written out. |
| `tie` | array of arrays | The shafts for each treadle. |
| `sett` | number | Threads in one inch. |
| `yarns` | object | Every yarn name and its color. |
| `shafts` | number | The highest shaft in use. |
| `repeat` | object | `wide` and `tall`, in threads. |
| `float` | number | The longest float. |
| `up(end, pick)` | function | `true` where the warp is on top. Counts from 0. |

## clothSvg(cloth, options)

Returns a picture of the cloth as SVG text. It fills the box you put it in.

| Option | Without it | What it does |
| --- | --- | --- |
| `id` | `'cloth'` | Must be different for every picture on a page. |
| `size` | `8` | Width of one thread, in pixels. |

## draftSvg(cloth)

Returns the draft: threading, tie-up, treadling and cloth. It shows one repeat, with at least 16 and at most 32 threads each way.

## upgrade(text)

Takes a version 2 file and returns version 3. A line it does not know stays as it is. See [Move from version 2](/guides/upgrade).
