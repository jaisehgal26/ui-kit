---
title: use
summary: Start from a weave that has a name.
group: Lines
example: use twill
---

```heddle live
use twill
warp white*4 indigo*4
weft white*4 indigo*4
```

`use` fills in [thread](/reference/thread), [tie](/reference/tie) and [tread](/reference/tread). A line you write yourself always wins over the one from `use`.

## Values

| Name | Shafts | Longest float | Good for |
| --- | --- | --- | --- |
| `plain` | 2 | 1 | Shirts, canvas, anything that must last |
| `basket` | 2 | 2 | Softer and looser than plain |
| `twill` | 4 | 2 | Jeans, tweed, most checks |
| `satin` | 5 | 4 | Shine on one side |

Without `use`, you get `plain`.

## Change one part

Keep the twill, but turn around halfway.

```heddle live
use twill
tread 1 2 3 4 1 2 3 4 3 2 1 4 3 2 1 4
warp white
weft walnut
```
