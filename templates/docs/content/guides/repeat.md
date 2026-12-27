---
title: Repeat and shorten
summary: Four small signs that keep a long pattern on one line.
group: Learn
---

A tartan can have two hundred threads before it repeats. You do not want to type them.

## The four signs

| Write | Get |
| --- | --- |
| `white*4` | white white white white |
| `(black white)*3` | black white black white black white |
| `1..4` | 1 2 3 4 |
| `4..1` | 4 3 2 1 |

They fit inside each other.

```heddle live
use twill
warp ((main*2 white*2)*3 deep*6)*2 metal*2
weft ((main*2 white*2)*3 deep*6)*2 metal*2
```

## How long is a repeat?

The colors and the threading each have their own length. The pattern starts again when both start again together.

Eight colors on four shafts repeat after 8 threads, because 4 goes into 8. Nine colors on four shafts take 36. Watch the cloth when you add one thread.

```heddle live
use twill
warp white*4 moss*5
weft white*4 moss*5
```

> [!WARNING]
> Large numbers that do not divide each other grow fast: 101 colors on 7 shafts repeat after 707 threads. Heddle stops at 40,000 crossings and [tells you](/reference/errors#too-big).

## Notes to yourself

Everything after `//` is ignored.

```heddle live
// Herringbone: the second half leans the other way
thread (1 2 3 4)*3 (2 1 4 3)*3
tie 1+2 2+3 3+4 4+1
tread 1..4
warp walnut
weft white
```
