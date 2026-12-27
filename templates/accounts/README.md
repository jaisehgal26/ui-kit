# Vesper, Next.js

Four designs for signing in, each with six screens, and two account pages. Built with Next.js, Tailwind CSS 4 and UI Kit.

## Start

You need Node 20.9 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000.

## Keep one design

1. Choose from `app/ticket`, `app/window`, `app/poster` and `app/stations`. Delete the other three folders and `app/page.jsx`.
2. Ticket, Window and Poster share `components/forms.jsx`. Stations uses `components/stations.jsx`. Delete the one you do not need.
3. Links to deleted pages are in `app/account/layout.jsx` (sign out) and `app/expired/page.jsx`.

## Make it yours

| To change | Open |
| --- | --- |
| Name, email, demo password and code | `data/site.js` |
| Trip on the ticket, devices, backup codes | `data/account.js` |
| The first theme | `data-theme` in `app/layout.jsx`: wine, royal, emerald, amethyst, peacock or onyx |
| The landscape | `components/view.jsx`, its colors in `app/globals.css` |
| Password rules | `judge` in `lib/app.js` |

## Try it

There is no server, so the pages accept one password, `moonlight train`, and one code, `204816`.

## Before you publish

- Nobody is really signed in yet. Search for "Your turn" in `lib/app.js` and call your server there.
- Check every rule again on your server: passwords, codes and the number of tries.
- Remove the "Trying it out?" lines, and the demo password and code.
- Google asks you to follow its rules for the look of its button.
- The name, the trips, the devices and the backup codes are made up.

Marcellus and Geist are included under the SIL Open Font License, in `public/fonts/`.
