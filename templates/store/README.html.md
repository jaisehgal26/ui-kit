# Harbor Goods, HTML

An online store where you pack the bag before you buy it. 18 kinds of pages, 18 products. Plain HTML, CSS and
JavaScript, built with Tailwind CSS 4 and UI Kit.

## Start

Open `index.html`. There is nothing to install.

## Make it yours

- Text and prices on a page: change them in the `.html` files.
- Prices, colors and codes the bag uses: the product list at the top of `assets/app.js`. Change both.
- First theme: `data-theme` on `<html>`: wine, royal, emerald, amethyst, peacock or onyx.
- Behavior: `assets/app.js`.

With many products, the Next.js version is easier: there, every page reads from one list.

`assets/style.css` has only the classes these pages use. If you add new Tailwind classes, build it again:

```
npm install
npm run css
```

`npm run css:watch` does it each time you save. Colors are in `src/ui-kit/theme.css`.

## Payment

There are no card fields, on purpose. Put your payment provider's form in `checkout.html`, where it says "Your payment
provider goes here", and change `placeOrder` in `assets/app.js` so it sends the order to your server. Work out the
total again on the server.

## Before you publish

- The bag, saved things and test orders are kept in each visitor's browser. Nothing reaches a server yet.
- The bag starts with sample things. Set `firstBag` and `firstSaved` in `assets/app.js` to `[]`.
- Account, sign-in and tracking use sample data. Search for "Your turn" in `assets/app.js`.
- All people, places, reviews and numbers are made up.

Gabarito is included under the SIL Open Font License, in `assets/fonts/`.
