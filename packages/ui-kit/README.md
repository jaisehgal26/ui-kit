# UI Kit

90 Tailwind CSS 4 components with class names you can read out loud, six themes in light and dark, and 43 kinds of chart.

![The UI Kit website: wheels that put together the class btn primary solid lg, with the button it makes](https://ui-kit.jaisehgal.com/readme/cover.webp)

[Website](https://ui-kit.jaisehgal.com) | [Components](https://ui-kit.jaisehgal.com/components/) | [Charts](https://ui-kit.jaisehgal.com/charts/) | [Templates](https://ui-kit.jaisehgal.com/templates/) | [Docs](https://ui-kit.jaisehgal.com/docs/)

- **Plain words.** `btn primary soft lg` is a large, soft button in the main color.
- **Small CSS.** Tailwind only emits the classes your project uses.
- **Any framework.** The components are CSS classes, so they work in React, Vue, Svelte, Astro and plain HTML.
- **Easy to change.** Tailwind utilities always override a component: `btn px-10`.
- **Built for everyone.** Every component's page explains its keyboard and screen reader use, and motion stops for people who ask for less of it.

## Install

You need Tailwind CSS 4.1 or newer.

```sh
npm install @jaisehgal26/ui-kit
```

In your main CSS file:

```css
@import "tailwindcss";
@import "@jaisehgal26/ui-kit";
```

Then use a class:

```html
<button class="btn primary soft lg">Save changes</button>
```

## Words

Start with a component, then add words in any order.

![Buttons in eight colors and four styles, five sizes, badges, avatars and alerts](https://ui-kit.jaisehgal.com/readme/words.webp)

| Kind | Words |
| --- | --- |
| Color | `primary` `secondary` `accent` `neutral` `info` `success` `warning` `danger` |
| Style | `solid` `soft` `bordered` `ghost` |
| Size | `xs` `sm` `md` `lg` `xl` |

Words work with Tailwind variants, such as `md:lg` and `hover:danger`.

Color and size words apply where they make sense: a `modal` has a size but no color. Style words apply to `btn`, `card`, `badge`, `alert` and `avatar`.

## Components

![A kanban board, calendar, product card, chat, countdown, rating, switch and progress ring in the wine theme](https://ui-kit.jaisehgal.com/readme/components.webp)

Each name opens its page, with live examples, every class, and the code in HTML and JSX.

| Group | Components |
| --- | --- |
| Actions | [Button](https://ui-kit.jaisehgal.com/components/button/), [Dropdown](https://ui-kit.jaisehgal.com/components/dropdown/), [Join](https://ui-kit.jaisehgal.com/components/join/), [Swap](https://ui-kit.jaisehgal.com/components/swap/), [Floating button](https://ui-kit.jaisehgal.com/components/fab/), [Theme picker](https://ui-kit.jaisehgal.com/components/swatches/), [Day and night](https://ui-kit.jaisehgal.com/components/daynight/) |
| Forms | [Input](https://ui-kit.jaisehgal.com/components/input/), [Textarea](https://ui-kit.jaisehgal.com/components/textarea/), [Select](https://ui-kit.jaisehgal.com/components/select/), [Combobox](https://ui-kit.jaisehgal.com/components/combobox/), [Checkbox](https://ui-kit.jaisehgal.com/components/checkbox/), [Radio](https://ui-kit.jaisehgal.com/components/radio/), [Toggle](https://ui-kit.jaisehgal.com/components/toggle/), [Range](https://ui-kit.jaisehgal.com/components/range/), [Rating](https://ui-kit.jaisehgal.com/components/rating/), [Chips](https://ui-kit.jaisehgal.com/components/chips/), [Color dots](https://ui-kit.jaisehgal.com/components/shades/), [Wheel picker](https://ui-kit.jaisehgal.com/components/wheels/), [Panels](https://ui-kit.jaisehgal.com/components/panels/), [Tag input](https://ui-kit.jaisehgal.com/components/tags/), [One-time code](https://ui-kit.jaisehgal.com/components/otp/), [Calendar](https://ui-kit.jaisehgal.com/components/calendar/), [File upload](https://ui-kit.jaisehgal.com/components/file/), [Dropzone](https://ui-kit.jaisehgal.com/components/dropzone/), [Floating label](https://ui-kit.jaisehgal.com/components/floating/), [Fieldset](https://ui-kit.jaisehgal.com/components/fieldset/), [Validation](https://ui-kit.jaisehgal.com/components/validate/), [Form wizard](https://ui-kit.jaisehgal.com/components/wizard/) |
| Content | [Card](https://ui-kit.jaisehgal.com/components/card/), [Table](https://ui-kit.jaisehgal.com/components/table/), [Table toolbar](https://ui-kit.jaisehgal.com/components/toolbar/), [Kanban board](https://ui-kit.jaisehgal.com/components/kanban/), [List](https://ui-kit.jaisehgal.com/components/list/), [Stat](https://ui-kit.jaisehgal.com/components/stat/), [Badge](https://ui-kit.jaisehgal.com/components/badge/), [Avatar](https://ui-kit.jaisehgal.com/components/avatar/), [Accordion](https://ui-kit.jaisehgal.com/components/accordion/), [Chat](https://ui-kit.jaisehgal.com/components/chat/), [Timeline](https://ui-kit.jaisehgal.com/components/timeline/), [Countdown](https://ui-kit.jaisehgal.com/components/countdown/), [Keyboard key](https://ui-kit.jaisehgal.com/components/kbd/), [Carousel](https://ui-kit.jaisehgal.com/components/carousel/), [Hover gallery](https://ui-kit.jaisehgal.com/components/gallery/), [Showcase](https://ui-kit.jaisehgal.com/components/showcase/), [Before and after](https://ui-kit.jaisehgal.com/components/compare/) |
| Feedback | [Alert](https://ui-kit.jaisehgal.com/components/alert/), [Toast](https://ui-kit.jaisehgal.com/components/toast/), [Progress](https://ui-kit.jaisehgal.com/components/progress/), [Radial progress](https://ui-kit.jaisehgal.com/components/radial/), [Loading](https://ui-kit.jaisehgal.com/components/loading/), [Skeleton](https://ui-kit.jaisehgal.com/components/skeleton/), [Status](https://ui-kit.jaisehgal.com/components/status/), [Empty state](https://ui-kit.jaisehgal.com/components/empty/) |
| Navigation | [Navbar](https://ui-kit.jaisehgal.com/components/navbar/), [Mega menu](https://ui-kit.jaisehgal.com/components/megamenu/), [Menu](https://ui-kit.jaisehgal.com/components/menu/), [Dock](https://ui-kit.jaisehgal.com/components/dock/), [Tabs](https://ui-kit.jaisehgal.com/components/tabs/), [Breadcrumbs](https://ui-kit.jaisehgal.com/components/breadcrumbs/), [Pagination](https://ui-kit.jaisehgal.com/components/pagination/), [Steps](https://ui-kit.jaisehgal.com/components/steps/), [Link](https://ui-kit.jaisehgal.com/components/link/), [Command palette](https://ui-kit.jaisehgal.com/components/command/) |
| Layout | [Hero](https://ui-kit.jaisehgal.com/components/hero/), [Footer](https://ui-kit.jaisehgal.com/components/footer/), [Divider](https://ui-kit.jaisehgal.com/components/divider/), [Indicator](https://ui-kit.jaisehgal.com/components/indicator/), [Stack](https://ui-kit.jaisehgal.com/components/stack/), [Split pane](https://ui-kit.jaisehgal.com/components/split/), [Mask](https://ui-kit.jaisehgal.com/components/mask/), [Mockup](https://ui-kit.jaisehgal.com/components/mockup/) |
| Overlays | [Modal](https://ui-kit.jaisehgal.com/components/modal/), [Drawer](https://ui-kit.jaisehgal.com/components/drawer/), [Tooltip](https://ui-kit.jaisehgal.com/components/tooltip/) |
| Effects | [Spotlight](https://ui-kit.jaisehgal.com/components/spotlight/), [Shine](https://ui-kit.jaisehgal.com/components/shine/), [Aura](https://ui-kit.jaisehgal.com/components/aura/), [Aurora](https://ui-kit.jaisehgal.com/components/aurora/), [Pattern](https://ui-kit.jaisehgal.com/components/pattern/), [Tilt card](https://ui-kit.jaisehgal.com/components/tilt/), [Flip card](https://ui-kit.jaisehgal.com/components/flip/), [Magnet](https://ui-kit.jaisehgal.com/components/magnet/), [Marquee](https://ui-kit.jaisehgal.com/components/marquee/), [Reveal](https://ui-kit.jaisehgal.com/components/reveal/), [Highlight](https://ui-kit.jaisehgal.com/components/highlight/), [Counting number](https://ui-kit.jaisehgal.com/components/tally/), [Rotating words](https://ui-kit.jaisehgal.com/components/rotator/), [Scratch card](https://ui-kit.jaisehgal.com/components/scratch/), [Confetti](https://ui-kit.jaisehgal.com/components/confetti/) |

![Form fields: floating label, select, textarea, chips, tags, range, rating, switch, checkbox and radio](https://ui-kit.jaisehgal.com/readme/forms.webp)

## Themes

![The six themes: wine, royal, emerald, amethyst, peacock and onyx](https://ui-kit.jaisehgal.com/readme/themes.webp)

```html
<html data-theme="royal" data-mode="dark">
```

- `data-theme`: `wine` (default), `royal`, `emerald`, `amethyst`, `peacock` or `onyx`
- `data-mode`: `light` or `dark`; leave it out to follow the device

Both also work on a single section of a page. To add a theme, define the same `--ui-primary*`, `--ui-secondary*` and `--ui-accent*` variables as `src/theme.css` under your own `[data-theme="name"]`.

Next.js and some other tools rewrite the theme colors for older browsers, and then a section cannot have its own light or dark mode. To keep the colors as they are, add this to `package.json`:

```json
"browserslist": ["chrome 123", "edge 123", "firefox 128", "safari 17.5"]
```

The theme colors are Tailwind utilities too: `bg-surface`, `text-muted`, `border-line`, `text-primary-text`.

The same components in the royal theme, in dark mode:

![The same components in the royal theme and dark mode](https://ui-kit.jaisehgal.com/readme/components-dark.webp)

## Charts

![A globe with routes, a river chart, a rose chart and a sunburst](https://ui-kit.jaisehgal.com/readme/charts.webp)

43 kinds, drawn as SVG and CSS in the theme colors, with no chart library.

```html
<div class="chart" data-chart="line">
  <script type="application/json">
    { "label": "Orders by day", "labels": ["Mon", "Tue", "Wed"], "series": [{ "name": "Orders", "values": [21, 18, 24] }] }
  </script>
</div>
```

```js
import '@jaisehgal26/ui-kit/charts.js'
import '@jaisehgal26/ui-kit/maps.js' // only for the map and the globe
```

React: `import { Chart } from '@jaisehgal26/ui-kit/react'`, then `<Chart type="line" labels={…} series={…} />`.

The countries come from Natural Earth, which is in the public domain. It draws borders as they are controlled, which some countries dispute. Check the rules where you publish.

| Group | Charts |
| --- | --- |
| Over time | [Line](https://ui-kit.jaisehgal.com/charts/line/), [Ranking over time](https://ui-kit.jaisehgal.com/charts/ranks/), [River](https://ui-kit.jaisehgal.com/charts/river/), [Candles](https://ui-kit.jaisehgal.com/charts/candles/), [Schedule](https://ui-kit.jaisehgal.com/charts/schedule/) |
| Compare | [Columns](https://ui-kit.jaisehgal.com/charts/columns/), [Rows](https://ui-kit.jaisehgal.com/charts/rows/), [Before and after](https://ui-kit.jaisehgal.com/charts/dots/), [Waterfall](https://ui-kit.jaisehgal.com/charts/waterfall/), [Round columns](https://ui-kit.jaisehgal.com/charts/polar/), [Pictures](https://ui-kit.jaisehgal.com/charts/pictures/), [Radar](https://ui-kit.jaisehgal.com/charts/radar/), [Many scales](https://ui-kit.jaisehgal.com/charts/parallel/) |
| Parts of a whole | [Ring and pie](https://ui-kit.jaisehgal.com/charts/ring/), [Rose](https://ui-kit.jaisehgal.com/charts/rose/), [Boxes](https://ui-kit.jaisehgal.com/charts/treemap/), [Sunburst](https://ui-kit.jaisehgal.com/charts/sunburst/), [Circles](https://ui-kit.jaisehgal.com/charts/circles/), [Seats](https://ui-kit.jaisehgal.com/charts/seats/) |
| One number | [Progress rings](https://ui-kit.jaisehgal.com/charts/rings/), [Gauge](https://ui-kit.jaisehgal.com/charts/gauge/), [Small charts](https://ui-kit.jaisehgal.com/charts/spark/) |
| Spread | [Dots](https://ui-kit.jaisehgal.com/charts/scatter/), [Hexagons](https://ui-kit.jaisehgal.com/charts/hexbin/), [Histogram](https://ui-kit.jaisehgal.com/charts/histogram/), [Box plot](https://ui-kit.jaisehgal.com/charts/boxes/), [Ranges](https://ui-kit.jaisehgal.com/charts/errors/), [Arrows](https://ui-kit.jaisehgal.com/charts/wind/) |
| Grids | [Heat map](https://ui-kit.jaisehgal.com/charts/heat/), [Calendar](https://ui-kit.jaisehgal.com/charts/calendar/), [Matrix](https://ui-kit.jaisehgal.com/charts/matrix/), [Round heat map](https://ui-kit.jaisehgal.com/charts/clock/) |
| Flows and links | [Funnel](https://ui-kit.jaisehgal.com/charts/funnel/), [Flow](https://ui-kit.jaisehgal.com/charts/flow/), [Chord](https://ui-kit.jaisehgal.com/charts/chord/), [Network](https://ui-kit.jaisehgal.com/charts/network/), [Tree](https://ui-kit.jaisehgal.com/charts/tree/), [Flame](https://ui-kit.jaisehgal.com/charts/flame/) |
| Maps | [Map](https://ui-kit.jaisehgal.com/charts/map/), [Globe](https://ui-kit.jaisehgal.com/charts/globe/) |
| With depth | [3D columns](https://ui-kit.jaisehgal.com/charts/blocks/), [3D dots](https://ui-kit.jaisehgal.com/charts/cloud/), [3D surface](https://ui-kit.jaisehgal.com/charts/surface/) |

## Optional JavaScript

Most components are CSS only. Import this once if you use `role="tablist"` tabs, `toast()`, `calendar`, `kanban`, `combobox`, `command`, `tags`, `dropzone`, `wizard`, `split`, `toolbar`, `compare`, `countdown`, `tilt`, `swatches`, `daynight`, `wheels`, `panels` as a theme picker, `spotlight`, `magnet`, `marquee`, `tally`, `scratch` or `confetti`, or need modal and drawer buttons in older browsers:

```js
import '@jaisehgal26/ui-kit/ui-kit.js'
```

Dropdown placement and the sliding tab thumb use CSS anchor positioning. Without it, dropdowns open centered and the thumb does not slide.

## Templates

![Three of the full projects: an admin dashboard, charts and a startup site](https://ui-kit.jaisehgal.com/readme/templates.webp)

Eight full projects made with the kit, to download as Next.js or plain HTML, and single pages to copy. [See the templates](https://ui-kit.jaisehgal.com/templates/).

## With AI tools

[`@jaisehgal26/ui-kit-mcp`](https://www.npmjs.com/package/@jaisehgal26/ui-kit-mcp) gives Claude Code, Cursor, VS Code and other tools every class and example in the kit:

```sh
claude mcp add ui-kit -- npx -y @jaisehgal26/ui-kit-mcp
```

## License

MIT
