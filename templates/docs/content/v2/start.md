---
title: Weave your first cloth
summary: The start page as it was in version 2.
group: Version 2
now: /guides/start
---

Make a file called `first.heddle`.

```old
# houndstooth
warp: navy x4, white x4
weft: navy x4, white x4
shafts: 1,2,3,4
tieup: 12 23 34 41
picks: 1,2,3,4
```

Then draw it.

```sh
npx @example/heddle@2 render first.heddle first.svg
```

Every line needs a colon, and every value needs a comma. Without `shafts`, `tieup` and `picks`, the cloth is woven plain.
