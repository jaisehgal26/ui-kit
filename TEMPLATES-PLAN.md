# Templates plan

Eight full products, built one at a time. Each is shown for review before the next one starts.

## What every template includes

- Its own subject, name, content and layout. No two look like the same page with other words.
- Every page works on phones, in all six themes, in light and dark. No dead links between pages.
- Realistic states: empty, loading, error, long names, no results.
- A page on the site with a live preview, a list of its pages, and two downloads:
  - **HTML**: ready-made pages, CSS and JavaScript. Open `index.html` and it runs. The Tailwind source is included.
  - **Next.js**: App Router project with shared layouts, components and data files. `npm install`, `npm run dev`.
  - Blog and Documentation also get an **Astro** download, because they are written in Markdown.
- A README: how to run it, where to change the name, theme and data.

Both downloads come from one source, so they cannot drift apart. The test for each: unzip it into an empty folder, install, build, and open every page.

## The eight

### 1. Admin dashboard (about 24 pages)
Fieldhouse, the back office of a store with several shops.
- Overview, live orders, sales report
- Orders: list with search, filters and bulk actions; detail; returns; new order
- Products: list, detail, edit with photos and variants, stock, categories
- Customers: list, profile with history, groups
- Messages, calendar, files, team and roles, billing, settings, help, 404
- Command palette on every page, notification drawer, packing bench and shelves
- Brings in the chart engine that template 2 builds on

### 2. Charts (40 charts, 4 full dashboards)
- Line, area, bar, stacked, combined, donut, radial, radar, scatter, heatmap, funnel, sparkline, calendar, gauge
- Dashboards: sales, website traffic, product usage, finance
- Drawn by our own small script as SVG in the theme colors. No chart library and no license to buy.
- Tooltips, keyboard access, and a data table behind every chart

### 3. Startup site (about 20 pages)
A company that sells one clear product.
- Three different home pages, features, pricing with comparison, customers and a customer story
- About, team, jobs and one job, press, contact, changelog, roadmap
- Terms, privacy, status, coming soon, 404

### 4. Sign-in and accounts (4 designs, 6 screens each)
- Sign in, create account, forgot password, new password, one-time code, check your email
- Designs: centered, split with a picture, full picture, step by step
- Checks as you type, password strength, show password, error and success states

### 5. HTML dashboards (6 dashboards, 3 pages each)
Single-purpose screens that share nothing but the kit. Plain HTML first.
- Clinic, hotel, delivery fleet, personal finance, school, energy use

### 6. Blog (about 12 pages)
- Two home pages: a personal journal and a company magazine
- Article with contents list, notes and related posts; topics, author, archive, search, newsletter, about
- Written in Markdown, with RSS and a sitemap

### 7. Documentation (about 10 page types)
- Home, guide, reference, changelog, search, versions
- Sidebar, page contents, previous and next, code tabs with copy, callouts
- Search that runs in the browser, with no outside service

### 8. Online store (about 16 pages)
Harbor Goods, bags and homeware.
- Home, collection with filters, product with gallery and variants, search, lookbook
- Working bag and wish list, checkout steps, order confirmation, order tracking
- Account: orders, addresses, details
- Products live in one JSON file. Payment is left as a clearly marked place to connect your own provider.

## Order

1, 2, 3, 4, 5, 6, 7, 8. The admin dashboard goes first because it proves the download system and the charts the others use.
