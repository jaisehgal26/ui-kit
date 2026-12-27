# Understudy, HTML

The website of a company with one clear product. 21 kinds of pages, three home pages. Plain HTML, CSS and
JavaScript, built with Tailwind CSS 4 and UI Kit.

## Start

Open `index.html`. There is nothing to install.

## Pick a home page

`index.html` shows the product at work, `home-evening.html` tells a story and `home-numbers.html` starts with a
calculator. To use another one, rename it to `index.html`.

## Make it yours

- Text: change it in the `.html` files.
- First theme: `data-theme` on `<html>`: wine, royal, emerald, amethyst, peacock or onyx.
- Who gets asked on the call sheet: `data-sheet` in `index.html` and `product.html`.
- Behavior: `assets/app.js`.

`assets/style.css` has only the classes these pages use. If you add new Tailwind classes, build it again:

```
npm install
npm run css
```

`npm run css:watch` does it each time you save. Colors are in `src/ui-kit/theme.css`.

## Before you publish

- Forms only show a thank you. Search for "Your turn" in `assets/app.js` and send the answers to your server.
- Votes are kept in each visitor's browser. Nobody else sees them.
- The status page is a drawing. Connect it to something that really checks.
- The terms and privacy pages are sample text, not legal advice.
- All people, places and numbers are made up.

Besley and Geist are included under the SIL Open Font License, in `assets/fonts/`.
