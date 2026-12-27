---
title: Errors and warnings
summary: Every message Heddle can show, and the way out.
group: More
example: unknown-yarn
---

An error stops the cloth from being drawn. A warning does not. Each example here is broken, so that you can fix it.

## Unknown word {#unknown-word}

A line starts with something that is not one of the eight words. If it is close to one, Heddle suggests it.

```heddle wrong
wrap white*4 indigo*4
```

## Unknown weave {#unknown-weave}

[use](/reference/use) knows `plain`, `basket`, `twill` and `satin`.

```heddle wrong
use twil
```

## Unknown yarn {#unknown-yarn}

The name is not a built-in yarn, and no [yarn](/reference/yarn) line names it.

```heddle wrong
warp white*4 indgo*4
```

## Not a number, or not a color {#number}

A value has the wrong form, or is outside its range. Shafts go from 1 to 32.

```heddle wrong
use twill
thread 1 2 3 40
```

## Open bracket {#bracket}

Every `(` needs a `)`.

```heddle wrong
warp (white indigo*4
```

## Nothing after the word {#empty}

```heddle wrong
use twill
warp
```

## The same word twice {#twice}

Only `yarn` can be used more than once.

```heddle wrong
warp white
warp indigo
```

## No such treadle {#no-treadle}

[tread](/reference/tread) uses a treadle that [tie](/reference/tie) does not have.

```heddle wrong
thread 1 2
tie 1 2
tread 1 2 3
```

## No such shaft {#no-shaft}

[tie](/reference/tie) lifts a shaft with no threads on it.

```heddle wrong
thread 1 2
tie 1 2+3
tread 1 2
```

## Too big {#too-big}

A row is longer than 1,024 threads, or one repeat has more than 40,000 crossings. Usually the numbers do not divide each other. [Repeat and shorten](/guides/repeat) explains why.

```heddle wrong
use twill
warp white*101 indigo*102
weft white*101 indigo*102
```

## Warning: long float {#long-float}

A thread passes more than 7 others without being caught. See [Keep floats short](/guides/floats).

```heddle live
thread 1..9
tie 1 2 3 4 5 6 7 8 9
tread 1..9
```

## Warning: loose thread {#loose-thread}

A thread is never woven in and would fall out.

```heddle live
thread 1 2 3
tie 1 2
tread 1 2
```
