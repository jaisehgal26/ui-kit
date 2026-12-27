---
title: Threads and shafts
summary: What a loom does, and the three lines that tell it what to do.
group: Learn
---

`use twill` is a shortcut for three lines. When you know what they mean, you can weave anything.

## What a loom does

The warp threads are stretched along the loom. Each one passes through a small eye, the **heddle**, that hangs from a frame called a **shaft**. Lift a shaft and all of its threads go up together. The weft goes through the opening. Then you lift other shafts, and it comes back.

You lift shafts with your feet, on **treadles**. One treadle can lift several shafts.

So a weave needs three answers:

| Line | Question |
| --- | --- |
| `thread` | Which shaft is each warp thread on? |
| `tie` | Which shafts does each treadle lift? |
| `tread` | In what order do you press the treadles? |

## Read a draft

Weavers draw these answers as a **draft**. The threading is on top, the tie-up is in the corner, the treadling is at the side, and the cloth is where they meet.

```heddle draft
warp white
weft indigo
thread 1 2 3 4
tie 1+2 2+3 3+4 4+1
tread 1 2 3 4
```

Find any square in the cloth. Look up to see its shaft, and right to see its treadle. If the treadle lifts that shaft, the warp is on top.

## Turn around

Change the order you press the treadles, and the diagonal changes direction.

```heddle draft
warp white
weft indigo
thread 1 2 3 4
tie 1+2 2+3 3+4 4+1
tread 1 2 3 4 1 2 3 4 3 2 1 4 3 2 1 4
```

Do the same with the threads as well and the lines close up into diamonds.

```heddle draft
warp white
weft madder
thread 1..4 1..4 3..1 4..2
tie 1+2 2+3 3+4 4+1
tread 1..4 1..4 3..1 4..2
```

## More shafts

Four shafts are enough for most cloth on these pages. Heddle goes up to 32. More shafts mean longer repeats and bigger shapes, and also longer [floats](/guides/floats).
