---
title: Rows and repeats
summary: Everything you can write after a word.
group: More
example: (1..4)*3 (4..1)*3
---

| Sign | Name | Example | Used in |
| --- | --- | --- | --- |
| space | Next | `white black` | all rows |
| `*` | Repeat | `white*8` | `warp`, `weft`, `thread`, `tread` |
| `( )` | Group | `(white black)*4` | `warp`, `weft`, `thread`, `tread` |
| `..` | Range | `1..8`, `8..1` | `thread`, `tread` |
| `+` | Together | `1+2` | `tie` |
| `//` | Note | `// my scarf` | anywhere |
| `#` | Color | `#2c3f78` | `yarn` |

## Limits

- A row has up to 1,024 threads after repeats.
- Shafts and treadles go from 1 to 32.
- One full repeat has up to 40,000 crossings.

## Lines

Each line starts with one of eight words. The order of the lines does not matter. Each word can be used once, except `yarn`. Empty lines are fine.
