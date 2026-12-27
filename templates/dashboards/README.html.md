# Six dashboards, HTML

A clinic, a hotel, a delivery fleet, a household budget, a school and a house with solar panels. Each has three pages. Built with Tailwind CSS 4 and UI Kit, as plain HTML, CSS and JavaScript.

## Start

Open `index.html`. There is nothing to install.

## Keep one dashboard

The files start with the name of the dashboard: `clinic`, `hotel`, `fleet`, `money`, `school` or `energy`. Keep the three you need and delete the rest, `index.html` too. Then remove the grid button at the top of your pages, because it opens `index.html`.

## Make it yours

- Text and numbers: change them in the `.html` files.
- Buttons and forms: `assets/app.js`. Some pages also read their numbers from there, such as the fleet's vans, the month's spending and the solar power.
- First theme of a dashboard: the `desks` list in `assets/app.js`: wine, royal, emerald, amethyst, peacock or onyx.

`assets/style.css` has only the classes these pages use. If you add new Tailwind classes, run `npm install` once, then `npm run css`. Colors are in `src/ui-kit/theme.css`.

## Before you publish

- Nothing is saved yet. Search for "Your turn" in `assets/app.js` and call your server there.
- Records of patients, pupils and guests are private. Add a sign-in, and check access on your server.
- The city on the fleet map is drawn by hand. Use a map library for real streets.
- All names, results, prices and readings are made up. The clinic's normal ranges are examples, not medical advice.

The typefaces are Geist, Figtree, Gilda Display, Barlow Semi Condensed, Newsreader, Bricolage Grotesque and Red Hat Display. They are included under the SIL Open Font License, in `assets/fonts/`.
