---
title: yarn
summary: Give a color a name.
group: Lines
example: "yarn heather #8a6f9e"
---

```heddle live
yarn heather #8a6f9e
warp heather*6 white*2
weft heather*6 white*2
```

## Values

| Part | What it is |
| --- | --- |
| Name | Starts with a letter. Letters, numbers and `-` may follow. |
| Color | `#` and 3 or 6 hex digits. |

Write one line for each yarn. They can stand anywhere in the file, also below the line that uses them.

## Replace a built-in yarn

Use its name. This changes every place where `white` is used.

```heddle live
yarn white #f2d9c9
use twill
warp white*4 madder*4
weft white*4 madder*4
```

## Built-in yarns

{{yarns}}
