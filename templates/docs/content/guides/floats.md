---
title: Keep floats short
summary: Why some cloth catches on every button, and how to tell before you weave it.
group: Learn
---

A **float** is a stretch where a thread crosses several others without being caught. Floats make satin shine. They also catch on rings, keys and cats.

## Heddle counts them

Every cloth has a longest float. Plain weave has 1, a 2 and 2 twill has 2, and Heddle's satin has 4. Above 7, you get a warning. The cloth is still drawn, because sometimes you want it.

```heddle live
warp main
weft white
thread 1..10
tie 1 2 3 4 5 6 7 8 9 10
tread 1..10
```

Tie a second shaft to each treadle, five away from the first, and every long float is cut in two.

```heddle live
warp main
weft white
thread 1..10
tie 1+6 2+7 3+8 4+9 5+10 6+1 7+2 8+3 9+4 10+5
tread 1..10
```

## How long is too long?

It depends on how close the threads are. A float of 5 at 60 threads an inch is about 2 millimeters. At 10 threads an inch it is more than a centimeter.

| Use | Longest float |
| --- | --- |
| Shirts, sheets | up to 4 |
| Scarves, blankets | up to 5 |
| Cushions, bags | up to 3 |
| Something on a wall | as you like |

These are rules of thumb, not laws. Weave a small piece first.

## A thread that is never caught

This is worse than a long float. Shaft 3 is never lifted, so its threads lie under the cloth and fall off when you cut it from the loom.

```heddle live
warp white
weft indigo
thread 1 2 3
tie 1 2
tread 1 2
```

Heddle warns you about it. Add `3` to `tie` and to `tread`.
