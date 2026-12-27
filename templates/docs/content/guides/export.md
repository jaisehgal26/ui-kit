---
title: Send it to a loom
summary: Export a file that weaving software can open, or a picture for the printer.
group: Use it
---

## For a loom

Most weaving programs read WIF, the Weaving Information File. It is a plain text format from the 1990s and still the one they all share.

```sh
heddle export scarf.heddle --wif -o scarf.wif
```

The file holds the threading, tie-up, treadling and colors of one repeat. Your loom software fills the width.

> [!WARNING]
> Theme yarns have no fixed color. Before you export, give `main`, `metal` and `deep` a value with [yarn](/reference/yarn), or the command stops.

## Set the width

`sett` is how many warp threads lie side by side in one inch. Heddle uses it to work out real sizes.

```heddle live
use twill
sett 20
warp moss*12 white*2 moss*2 white*2
weft moss*12 white*2 moss*2 white*2
```

This repeat is 36 threads wide. At 20 threads an inch, that is 1.8 inches.

## For a printer

An SVG stays sharp at any size. Ask for the draft if you want to weave from paper.

```sh
heddle weave scarf.heddle -o scarf.svg
heddle weave scarf.heddle --draft -o scarf-draft.svg
```

## Check many files

`heddle check` prints every problem and exits with 1 if it finds one, so it works in an automated build.

```sh
heddle check patterns/*.heddle
```

Add `--strict` to stop on warnings too.
