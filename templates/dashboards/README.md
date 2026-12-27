# Six dashboards, Next.js

A clinic, a hotel, a delivery fleet, a household budget, a school and a house with solar panels. Each has three pages. Built with Next.js, Tailwind CSS 4 and UI Kit.

## Start

You need Node 20.9 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000.

## Keep one dashboard

The six share nothing but the kit, so you can delete five. For each one you do not need, take `hotel` as the example:

1. Delete `app/hotel/`, `app/hotel.css`, `data/hotel.js` and `lib/hotel.js`.
2. Delete its line in `data/desks.js`, its `@import` in `app/globals.css` and its `import` in `lib/app.js`.
3. Delete `app/page.jsx`, which shows all six. Then remove the grid button in `components/shared.jsx`.

These parts belong to one dashboard only:

| Part | Dashboard |
| --- | --- |
| `components/facade.jsx` | Hotel |
| `components/citymap.jsx` | Fleet |
| `components/classroom.jsx`, `lib/mean.js` | School |
| `components/sundial.jsx` | Energy |
| `lib/money-dates.js` | Money |

## Make it yours

| To change | Open |
| --- | --- |
| Names, first theme, light or dark | `data/desks.js` |
| Everything a dashboard shows | its file in `data/` |
| The typeface of a dashboard | `--display` in `app/globals.css` |
| What the buttons do | its file in `lib/` |

## Before you publish

- Nothing is saved yet. Search for "Your turn" in `lib/` and call your server there.
- Records of patients, pupils and guests are private. Add a sign-in, and check access on your server.
- The city on the fleet map is drawn by hand. Use a map library for real streets.
- All names, results, prices and readings are made up. The clinic's normal ranges are examples, not medical advice.

The typefaces are Geist, Figtree, Gilda Display, Barlow Semi Condensed, Newsreader, Bricolage Grotesque and Red Hat Display. They are included under the SIL Open Font License, in `public/fonts/`.
