# Heddle docs, Astro version

A documentation template: guides, reference, examples, a playground, search and two versions. Astro, Tailwind CSS and UI Kit.

The subject is Heddle, a small language for woven cloth. The language in `src/lib/heddle.js` really works, so every example can be changed. The npm package and the command line in the text are made up.

## Start

You need Node 22.12 or newer.

```
npm install
npm run dev
```

Open http://localhost:4321. `npm run build` writes plain HTML to `dist`, which any web host can serve.

## Write a page

Add a Markdown file to `content/guides`, `content/reference` or `content/v2`, and add its name to `order` in `src/data/site.js`. The menu, search, next page links, sitemap and `llms.txt` follow by themselves.

```
---
title: Weave your first cloth
summary: One sentence, shown under the title.
group: Start
---

Your text, in Markdown.
```

These also work inside the text:

- ```` ```js ```` colors the code. `js`, `sh`, `json` and `html` are known.
- ```` ```sh [npm] ```` followed by ```` ```sh [pnpm] ```` becomes tabs. The choice is remembered on all pages.
- `> [!NOTE]`, `> [!TIP]` and `> [!WARNING]` make a note.
- `## Title {#my-id}` gives a heading its own address.
- ```` ```heddle live ```` is an example with its cloth, `heddle draft` shows the draft and `heddle wrong` is broken on purpose. The build stops if an example has a mistake it does not mean to have.

The text in these files is trusted: Markdown can contain HTML. Do not put text from strangers there without cleaning it.

## Use it for your own product

1. Change the name, address and versions in `src/data/site.js`. **Change `url` before you go live**: the sitemap and `llms.txt` use it.
2. Replace the files in `content/`.
3. Not weaving? In `src/lib/blocks.js`, `loom()` makes the live examples. Replace it with your own preview, or remove it with `src/lib/heddle.js` and write plain code blocks. The front page, examples and playground use it too.

To show "Edit this page" on every page, set `repo` in `src/data/site.js`.

## Where things are

- `src/views` has what each page shows, written as JSX. `src/pages` has one small Astro file for each address.
- `src/lib/pages.js` reads the Markdown. `src/lib/blocks.js` makes the blocks inside it and `src/lib/highlight.js` colors code.
- `src/lib/app.js` is everything that happens in the browser: editors, search, tabs and copy buttons.
- `src/pages/search-index.js.js` is what the search looks through. It is loaded when somebody searches for the first time.
- `src/styles/global.css` has the fonts and styles.
- Pick another theme with `data-theme` in `src/layouts/Base.astro`: wine, royal, emerald, amethyst, peacock or onyx.

## Connect your own

Search for "Your turn" in `src/lib/app.js`. "Did this page help?" says thank you but sends nothing until you connect it.

The fonts are Atkinson Hyperlegible Next and Mono, under the Open Font License. Their licenses are in `public/fonts`.
