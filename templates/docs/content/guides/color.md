---
title: Color and weave
summary: Some patterns are not in the weave at all. They appear when two simple things meet.
group: Learn
---

Houndstooth is not a weave. It is an ordinary twill with threads in groups of four. Most famous checks work like this: a simple weave, and a color order that disagrees with it.

## Same weave, other groups

Take a twill and change only the size of the groups.

```heddle live
use twill
warp white*2 black*2
weft white*2 black*2
```

```heddle live
use twill
warp white*6 black*6
weft white*6 black*6
```

Twos give a small stepped check. Fours give houndstooth. Sixes give shepherd's check, where you can start to see the diagonal inside each square.

## One thread out of step

This one is plain weave, the simplest there is. Light and dark take turns, and in the middle they swap places.

```heddle live
use plain
warp (black white)*8 (white black)*8
weft (black white)*8 (white black)*8
```

It is called log cabin. No line in it is longer than one thread, but you see stripes that run both ways.

## Mix colors from a distance

Two yarns that cross at every thread blend, much like dots in print. In a plain weave you get an even mix. In satin, one side wins.

```heddle live
use satin
warp madder
weft weld
```

> [!TIP]
> Make the browser window smaller, or step back from the screen. Cloth is made to be seen from a meter away.

## Yarns

Write a yarn's name in `warp` or `weft`. The first three follow the theme of this page, so your cloth always matches it.

{{yarns}}

Name your own with [yarn](/reference/yarn).

```heddle live
yarn heather #8a6f9e
yarn mist #dfe3e6
use twill
warp heather*8 mist*2 moss*2 mist*2
weft heather*8 mist*2 moss*2 mist*2
```
