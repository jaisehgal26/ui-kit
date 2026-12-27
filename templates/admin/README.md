# Fieldhouse admin, Next.js

The back office of a small company with several shops. Built with Next.js, Tailwind CSS 4 and UI Kit.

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
| Name, shops, team, plans, events | `data/store.js` |
| Products, orders, customers, takings | the other files in `data/` |
| The menu | `menu` in `components/shell.jsx` |
| The first theme | `data-theme` in `app/layout.jsx`: wine, royal, emerald, amethyst, peacock or onyx |
| Colors | `ui-kit/theme.css` |
| Font | `app/globals.css` |
| Product pictures | `public/goods/` and `height` in `components/goods.jsx` |

## Where things are

- `app/(shell)/` has one folder per page. They share the menu in `layout.jsx`.
- `components/` has the shell, the charts, the goods (boxes, shelves, the van, the receipt) and small shared parts.
- `lib/app.js` has the behavior: packing, dragging, totals, undo, downloads. The charts and their readouts are in `ui-kit/`.
- `ui-kit/` is the component library. You can read and change it.

## Connect your data

The data is made up, and nothing is saved. Pages read from `data/`, so replace those files with calls to
your database first. Then search for "Your turn" in `lib/app.js` to send forms to your server.
The sign-in page only looks like one: add real sign-in before you put this online.

The Archivo font is included under its own license, in `public/fonts/LICENSE-archivo.txt`.
