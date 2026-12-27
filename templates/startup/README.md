# Understudy, Next.js

The website of a company with one clear product. 21 kinds of pages, three home pages. Built with Next.js,
Tailwind CSS 4 and UI Kit.

## Start

You need Node 20.9 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000.

## Pick a home page

`/` shows the product at work, `/home/evening` tells a story and `/home/numbers` starts with a calculator. To use
another one, copy its `page.jsx` over `app/(site)/page.jsx`. The dark header belongs to `/`: see `stage` in
`components/header.jsx`.

## Make it yours

| To change | Open |
| --- | --- |
| Name, menus, email, phone | `data/site.js` |
| The call sheet and who gets asked | `data/shifts.js` |
| Customers and their stories | `data/customers.js` |
| Team, jobs, changelog, roadmap, status | `data/company.js` |
| The first theme | `data-theme` in `app/layout.jsx`: wine, royal, emerald, amethyst, peacock or onyx |
| Colors | `ui-kit/theme.css` |
| Fonts, the stage and the paper | `app/globals.css` |
| Posters | `components/poster.jsx` |

## Where things are

- `components/` has the header, footer, call sheet, posters and small shared parts.
- `lib/app.js` has the behavior: the call sheet, calculator, filters, votes and forms.
- `ui-kit/` is the component library. You can read and change it.

## Before you publish

- Forms only show a thank you. Search for "Your turn" in `lib/app.js` and send the answers to your server.
- Votes are kept in each visitor's browser. Nobody else sees them.
- The status page is a drawing. Connect it to something that really checks.
- The terms and privacy pages are sample text, not legal advice.
- All people, places and numbers are made up.

Besley and Geist are included under the SIL Open Font License, in `public/fonts/`.
