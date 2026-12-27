# Earshot, HTML version

A blog template: a magazine about everyday sounds. All pages are ready. Open `index.html`, nothing to install.

- `*.html` are the pages, with all 12 articles.
- `assets/style.css` is the finished CSS and `assets/app.js` is everything that happens in the browser.
- `feed.xml` and `sitemap.xml` use `https://example.com`. Replace it with your address.
- `src/` has the Tailwind source. To change the styles, run `npm install`, then `npm run css`.

A new article is a copy of an `article-….html` page, plus a line in each list, the feed and the sitemap. If you plan to write often, use the Next.js or Astro version: there an article is one Markdown file and the rest follows by itself.

Pick another theme with `data-theme` on the `<html>` tag: wine, royal, emerald, amethyst, peacock or onyx.

## Connect your own

Search for "Your turn" in `assets/app.js`. The newsletter form shows its answer but sends nothing until you connect a service. Saved articles stay in the reader's browser.

The fonts are Familjen Grotesk and Literata, under the Open Font License. Their licenses are in `assets/fonts`.
