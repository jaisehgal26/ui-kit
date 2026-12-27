# @jaisehgal26/ui-kit

Tailwind CSS 4 component classes with plain names. Not on npm yet.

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
| Component | `btn` `input` `select` `checkbox` `radio` `toggle` `card` `badge` `alert` `modal` `dropdown` `tabs` `table` `menu` `tooltip` `file` `accordion` `avatar` `toast` `progress` `skeleton` `breadcrumbs` `pagination` `steps` `drawer` |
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

Both also work on a single section of a page. To add a theme, define the same `--ui-primary*`, `--ui-secondary*` and `--ui-accent*` variables as [`src/theme.css`](src/theme.css) under your own `[data-theme="name"]`.

The theme colors are Tailwind utilities too: `bg-surface`, `text-muted`, `border-line`, `text-primary-text`.

## Optional JavaScript

The components are CSS only. Import this once if you use `role="tablist"` tabs, show messages with `toast()`, or need modal and drawer buttons in older browsers:

```js
import '@jaisehgal26/ui-kit/ui-kit.js'
```

Dropdown placement and the sliding tab thumb use CSS anchor positioning. Without it, dropdowns open centered and the thumb does not slide.
