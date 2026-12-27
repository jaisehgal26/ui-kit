---
title: weft
summary: The colors of the threads that go across.
group: Lines
example: weft white*4 indigo*4
---

```heddle live
warp white
weft moss*10 white*2 weld*2 white*2
```

A row of [yarn](/reference/yarn) names, from top to bottom. It takes [repeats and groups](/reference/values).

Without `weft`, the crosswise threads are `main`, the first color of the theme.

## The same as the warp

Most checks use one row of colors both ways. Write it twice. There is no shortcut, so that you can always change one without the other.
