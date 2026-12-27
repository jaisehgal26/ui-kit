---
title: Lines
summary: The seven lines of a version 2 file.
group: Version 2
now: /reference/values
---

| Line | Example | What it is |
| --- | --- | --- |
| `warp:` | `navy x4, white x4` | Colors of the lengthwise threads |
| `weft:` | `navy x4, white x4` | Colors of the crosswise threads |
| `shafts:` | `1,2,3,4` | The shaft of each lengthwise thread |
| `tieup:` | `12 23 34 41` | The shafts each treadle lifts |
| `picks:` | `1,2,3,4` | The order of the treadles |
| `density:` | `24` | Threads in one inch |
| `color` | `color sky = #9ec1d9` | A name for a color |

## Limits

Shafts go from 1 to 9, because `tieup` writes them without a space.

Groups and ranges are not part of version 2. Write every number.
