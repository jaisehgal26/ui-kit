---
title: tread
summary: The order in which you press the treadles.
group: Lines
example: tread 1 2 3 4
---

```heddle draft
tread 1 2 3 4 3 2
thread 1 2 3 4
tie 1+2 2+3 3+4 4+1
warp white
weft madder
```

A row of treadle numbers, from top to bottom. It takes [ranges, repeats and groups](/reference/values).

Treadle 1 is the first group in [tie](/reference/tie). A number that is higher than the number of groups is an [error](/reference/errors#no-treadle).

## Tread as threaded

Use the same row in `thread` and `tread`, and the pattern is the same on both sides of its diagonal. Weavers call this "tromp as writ".

```heddle live
thread (1..4)*2 (3..1 4)*2
tread (1..4)*2 (3..1 4)*2
tie 1+2 2+3 3+4 4+1
warp white
weft deep
```
