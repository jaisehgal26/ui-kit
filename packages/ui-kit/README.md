# @jaisehgal26/ui-kit

90 Tailwind CSS 4 components with plain class names, six themes, light and dark, and 43 kinds of chart.

```sh
npm install @jaisehgal26/ui-kit
```

In your main CSS file:

```css
@import "tailwindcss";
@import "@jaisehgal26/ui-kit";
```

```html
<button class="btn primary soft lg">Save changes</button>
```

Tailwind only emits the classes your project uses.

## Words

Start with a component, then add words in any order.

| Kind | Words |
| --- | --- |
| Component | `btn` `dropdown` `join` `swap` `fab` `swatches` `daynight` `input` `textarea` `select` `combobox` `checkbox` `radio` `toggle` `range` `rating` `chips` `shades` `wheels` `panels` `tags` `otp` `calendar` `file` `dropzone` `floating` `fieldset` `validate` `wizard` `card` `table` `toolbar` `list` `kanban` `stat` `badge` `avatar` `accordion` `chat` `timeline` `countdown` `kbd` `carousel` `gallery` `showcase` `compare` `alert` `toast` `progress` `radial` `loading` `skeleton` `status` `empty` `navbar` `megamenu` `menu` `dock` `tabs` `breadcrumbs` `pagination` `steps` `link` `command` `hero` `footer` `divider` `indicator` `stack` `split` `mask` `mockup` `modal` `drawer` `tooltip` `spotlight` `shine` `aura` `aurora` `pattern` `tilt` `flip` `magnet` `marquee` `reveal` `highlight` `tally` `rotator` `scratch` `confetti` |
| Color | `primary` `secondary` `accent` `neutral` `info` `success` `warning` `danger` |
| Style | `solid` `soft` `bordered` `ghost` |
| Size | `xs` `sm` `md` `lg` `xl` |

Words work with Tailwind variants (`md:lg`, `hover:danger`), and Tailwind utilities always override a component (`btn px-10`).

Color and size words apply where they make sense: a `modal` has a size but no color. Style words apply to `btn`, `card`, `badge`, `alert` and `avatar`.

## Themes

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

## Charts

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

## Optional JavaScript

Most components are CSS only. Import this once if you use `role="tablist"` tabs, `toast()`, `calendar`, `kanban`, `combobox`, `command`, `tags`, `dropzone`, `wizard`, `split`, `toolbar`, `compare`, `countdown`, `tilt`, `swatches`, `daynight`, `wheels`, `panels` as a theme picker, `spotlight`, `magnet`, `marquee`, `tally`, `scratch` or `confetti`, or need modal and drawer buttons in older browsers:

```js
import '@jaisehgal26/ui-kit/ui-kit.js'
```

Dropdown placement and the sliding tab thumb use CSS anchor positioning. Without it, dropdowns open centered and the thumb does not slide.

## License

MIT
