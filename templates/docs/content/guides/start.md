---
title: Weave your first cloth
summary: Three lines of text, and you have a check you could wear.
group: Start
---

Heddle turns a few lines of text into woven cloth. You say which yarns to use and how they cross. Heddle works out the pattern, tells you if it would fall apart, and draws it.

Everything on these pages runs. Change any example and the cloth beside it changes too.

## Start with two yarns

Cloth is made of two sets of threads. The **warp** runs lengthwise. The **weft** goes across it, over and under.

```heddle live
warp white
weft indigo
```

That is a real cloth already. With nothing else to go on, Heddle weaves it plain: over one, under one, all the way.

## Repeat a color

A star repeats what comes before it. Try changing the numbers.

```heddle live
warp white*6 indigo*6
weft white*6 indigo*6
```

You wrote 12 threads each way. Cloth repeats by itself, so you only write a pattern once.

## Change how they cross

Add one line on top. The yarns stay the same.

```heddle live
use twill
warp white*4 indigo*4
weft white*4 indigo*4
```

In a **twill**, each thread goes over two and under two, and every row moves one step to the side. With four light and four dark threads, that step turns a plain check into houndstooth.

> [!TIP]
> Change `twill` to `basket` or `satin` and see what the same yarns do.

## Break it on purpose

Heddle says what is wrong, on which line, and what to try. Fix the word to get the cloth back.

```heddle wrong
use twill
wrap white*4 madder*4
```

## Where to go next

- [Install Heddle](/guides/install) to use it in your own project.
- [Threads and shafts](/guides/shafts) explains what happens inside the loom.
- The [playground](/playground) gives you more room.
