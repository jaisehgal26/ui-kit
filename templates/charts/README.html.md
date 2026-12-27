# Nightstand charts, HTML

Four dashboards for a reading app, a report you can print, and 40 charts. Plain HTML, CSS and JavaScript,
built with Tailwind CSS 4 and UI Kit. There is no chart library.

## Start

Open `index.html`. There is nothing to install.

## Make a chart from your numbers

Open `make.html`, paste rows from a spreadsheet and press Copy HTML. Paste the result into any page that uses
`assets/style.css` and `assets/app.js`.

## Make it yours

- Text: change it in the `.html` files.
- First theme: `data-theme` on `<html>`: wine, royal, emerald, amethyst, peacock or onyx.
- Behavior: `assets/app.js`.

`assets/style.css` has only the classes these pages use. If you add new Tailwind classes, build it again:

```
npm install
npm run css
```

`npm run css:watch` does it each time you save. All colors, also those of the charts, are in
`src/ui-kit/theme.css`.

## Good to know

- The charts are drawn already. If your numbers change every day, the Next.js version draws them for you.
- "On the site right now" moves by chance until you connect it. Search for "Your turn" in `assets/app.js`.

The Geist font is included under its own license, in `assets/fonts/LICENSE.txt`.
