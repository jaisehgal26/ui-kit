# Earshot, Astro version

A blog template: a magazine about everyday sounds. Astro, Tailwind CSS and ui-kit.

## Start

```
npm install
npm run dev
```

Open http://localhost:4321. `npm run build` writes plain HTML to `dist`, which any web host can serve.

## Write an article

Add a file to `content/articles`. Its name becomes the address.

```
---
title: Why a frozen lake sounds like a laser
summary: One sentence for the lists.
sound: ice
topic: weather
author: wren-castellano
date: 2027-03-14
---

Your text, in Markdown.
```

The newest article is on the front page. The archive, topics, authors, search, feed and sitemap follow by themselves.

Three extras work inside the text:

- `[^1]` makes a note in the margin. Write the note at the end: `[^1]: The text of the note.`
- `{{sound bell-hum}}` on its own line shows a player.
- `{{crickets}}` on its own line shows the cricket thermometer.

Short notes for the notebook go in `content/notes`. The file name is the date.

The text in these files is trusted: Markdown can contain HTML. Do not put text from strangers there without cleaning it.

## Make a sound

`src/data/sounds.js` holds every sound as a list of tones and noises. The picture and the audio both come from that list, so there are no image or audio files. The top of the file explains the parts.

## Where things are

- `src/data/site.js` has the name, the address, the topics and the authors. **Change `url` before you go live**: the feed and the sitemap use it.
- `src/lib/posts.js` reads the Markdown. `src/lib/draw.js` draws a sound and `src/lib/play.js` plays it.
- `src/lib/app.js` is everything that happens in the browser.
- `src/views` has what each page shows, written as JSX. `src/pages` has one small Astro file for each address.
- `src/views/notebook.jsx` is the second front page, for one person. To start there, show that view in `src/pages/index.astro`.
- `src/styles/global.css` has the fonts, the colors behind the pictures and the article styles.
- Pick another theme with `data-theme` in `src/layouts/Base.astro`: wine, royal, emerald, amethyst, peacock or onyx.

## Connect your own

Search for "Your turn" in `src/lib/app.js`. The newsletter form shows its answer but sends nothing until you connect a service.

The articles and people are made up for this template, though the science in the articles is real. The fonts are Familjen Grotesk and Literata, under the Open Font License. Their licenses are in `public/fonts`.
