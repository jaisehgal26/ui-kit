---
title: tie
summary: Which shafts each treadle lifts.
group: Lines
example: tie 1+2 2+3 3+4 4+1
---

```heddle draft
tie 1 2 3 4
thread 1 2 3 4
tread 1 2 3 4
warp white
weft walnut
```

One group for each treadle. Join shafts with `+`. The first group is treadle 1.

## Which side you see

You look at the side where lifted warp threads are on top. Lift one shaft of four and you see mostly weft. Lift three and you see mostly warp, which is how denim is made.

```heddle live
tie 1+2+3 2+3+4 3+4+1 4+1+2
thread 1 2 3 4
tread 1 2 3 4
warp indigo
weft white
```

> [!NOTE]
> Heddle draws a rising shed: tied shafts go up. If your loom pulls shafts down, tie the ones that are missing from each group.
