# Heddle docs, HTML version

A documentation template: guides, reference, examples, a playground, search and two versions. All pages are ready. Open `index.html`, nothing to install.

The subject is Heddle, a small language for woven cloth. The language really works, so every example can be changed. The npm package and the command line in the text are made up.

- `*.html` are the pages.
- `assets/style.css` is the finished CSS and `assets/app.js` is everything that happens in the browser.
- `search-index.js` is what the search looks through. When you change a page, change its entry there too.
- `sitemap.xml` and `llms.txt` use `https://example.com`. Replace it with your address.
- `src/` has the Tailwind source. To change the styles, run `npm install`, then `npm run css`.

If you plan to write often, use the Next.js or Astro version: there a page is one Markdown file, and the menu and search follow by themselves.

Pick another theme with `data-theme` on the `<html>` tag: wine, royal, emerald, amethyst, peacock or onyx.

## Connect your own

Search for "Your turn" in `assets/app.js`. "Did this page help?" says thank you but sends nothing until you connect it.

The fonts are Atkinson Hyperlegible Next and Mono, under the Open Font License. Their licenses are in `assets/fonts`.
