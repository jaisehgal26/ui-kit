# Fieldhouse admin, HTML

The back office of a small company with several shops. Plain HTML, CSS and JavaScript, built with
Tailwind CSS 4 and UI Kit.

## Start

Open `index.html`. There is nothing to install.

## Make it yours

- Text: change it in the `.html` files. The menu is in every page, so use find and replace across the folder.
- First theme: `data-theme` on `<html>`: wine, royal, emerald, amethyst, peacock or onyx.
- Behavior: `assets/app.js`.

`assets/style.css` has only the classes these pages use. If you add new Tailwind classes, build it again:

```
npm install
npm run css
```

`npm run css:watch` does it each time you save. Colors are in `src/ui-kit/theme.css` and `src/charts.css`.

## Good to know

- `order.html`, `product.html`, `product-edit.html` and `customer.html` are one example each. Every row links to that example.
- The data is made up and nothing is saved. Search for "Your turn" in `assets/app.js` to send forms to your server.
- The sign-in page only looks like one: add real sign-in before you put this online.

The Archivo font is included under its own license, in `assets/fonts/LICENSE-archivo.txt`.
