---
title: thread
summary: Which shaft each lengthwise thread is on.
group: Lines
example: thread 1 2 3 4
---

```heddle draft
thread 1 2 3 4 3 2
tie 1+2 2+3 3+4 4+1
tread 1 2 3 4
warp white
weft indigo
```

A row of shaft numbers, from left to right. It takes [ranges, repeats and groups](/reference/values).

## Rules

- Shafts go from 1 to 32.
- Start at 1 and leave none out. A shaft that is lifted but has no threads is an [error](/reference/errors#no-shaft).
- Two neighbors on the same shaft act as one thick thread. This is how `basket` works.
