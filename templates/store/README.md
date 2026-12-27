# Harbor Goods, Next.js

An online store where you pack the bag before you buy it. 18 kinds of pages, 18 products. Built with Next.js,
Tailwind CSS 4 and UI Kit.

## Start

You need Node 20.9 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000.

## Make it yours

| To change | Open |
| --- | --- |
| Products, prices, colors, sizes | `data/products.js` |
| Name, delivery, codes, lookbook, questions | `data/shop.js` |
| What lies around the bag on the front page | `packable` in `data/shop.js` |
| Pictures of the products | `components/art.jsx` |
| The first theme | `data-theme` in `app/layout.jsx`: wine, royal, emerald, amethyst, peacock or onyx |
| Fonts and layout | `app/globals.css` |

A new product is one more entry in `data/products.js` and one drawing with the same id in `components/art.jsx`.
Its page, the search and the filters follow by themselves.

### Photos instead of drawings

Change `Art` in `components/art.jsx` so it returns an `<img>`, and do the same in `art()` in `lib/app.js`. For a bag
that shows things sticking out, use cut-out photos with a clear background.

## Payment

There are no card fields, on purpose. Card details belong with a payment provider.

1. Make an account with one, for example Stripe or Adyen.
2. Put their form or button where `app/checkout/page.jsx` says "Your turn".
3. In `lib/app.js`, change `placeOrder()` so it sends the order to your server.
4. On the server, work out the total again from your own prices. Never trust the total from the browser.

## Before you publish

- The bag, saved things and test orders are kept in each visitor's browser. Nothing reaches a server yet.
- The bag starts with sample things. Set `firstBag` and `firstSaved` in `data/shop.js` to `[]`.
- Account, sign-in and tracking use sample data. Search for "Your turn" in `lib/app.js`.
- Discount codes are readable in the browser, so check them on your server too.
- All people, places, reviews and numbers are made up.

Gabarito is included under the SIL Open Font License, in `public/fonts/`.
