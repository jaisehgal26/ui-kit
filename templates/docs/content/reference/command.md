---
title: Command line
summary: Draw, check, export and upgrade files.
group: More
example: heddle weave scarf.heddle
---

```sh
heddle weave scarf.heddle -o scarf.svg
```

## Commands

| Command | What it does |
| --- | --- |
| `heddle weave <file>` | Draws one file. |
| `heddle check <files>` | Prints problems and warnings. |
| `heddle export <file>` | Writes a file for weaving software. |
| `heddle upgrade <files>` | Turns version 2 files into version 3. |

## Options

| Option | For | What it does |
| --- | --- | --- |
| `-o <file>` | `weave`, `export` | Where to write. Without it, the result is printed. |
| `--size <pixels>` | `weave` | Width of one thread. 8 if you leave it out. |
| `--draft` | `weave` | Draws the draft, not the cloth. |
| `--wif` | `export` | Weaving Information File. |
| `--strict` | `check` | Warnings count as problems. |
| `--watch` | `weave`, `check` | Runs again when a file changes. |

## Exit codes

| Code | Meaning |
| --- | --- |
| 0 | All is well. |
| 1 | A file has a problem. |
| 2 | The command was wrong, or a file could not be read. |
