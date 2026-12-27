# Nightstand charts, Next.js

Four dashboards for a reading app, a report you can print, and 40 charts. Built with Next.js, Tailwind CSS 4
and UI Kit. The charts are plain SVG and CSS, with no chart library.

## Start

You need Node 20.9 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000.

## Use a chart

```jsx
import { LineChart } from '@/components/charts'

<LineChart label="Readers by day" labels={['Mon', 'Tue', 'Wed']}
  series={[{ name: 'Readers', color: 'var(--chart-1)', values: [21400, 20800, 22100] }]} />
```

`label` is what a screen reader says, so write what the chart shows. Each chart on the Charts pages is a few
lines in `examples/`, ready to copy.

## Make it yours

| To change | Open |
| --- | --- |
| Name, menu, chart families | `data/store.js` |
| The numbers | the other files in `data/` |
| The first theme | `data-theme` in `app/layout.jsx`: wine, royal, emerald, amethyst, peacock or onyx |
| Chart colors | `--chart-1` to `--chart-4` in `ui-kit/theme.css` |
| Other colors | `ui-kit/theme.css` |
| How numbers are written | `lib/format.js` |
| Font | `app/globals.css` |

## Where things are

- `components/charts.jsx` names the charts used here. They are drawn by `ui-kit/`, which has 43 kinds.
- `lib/app.js` has downloads, Make a chart and the live number.
- To use the charts in another project, copy the folder `ui-kit/` or install the package.
- `ui-kit/` is the component library. You can read and change it.

## Connect your data

The data is made up. Pages read from `data/`, so replace those files with calls to your database. Headings such
as "ahead of plan" are partly written by hand: check them when your numbers change. "On the site right now" in
`lib/app.js` moves by chance until you connect it. Search for "Your turn".

The Geist font is included under its own license, in `public/fonts/LICENSE.txt`.
