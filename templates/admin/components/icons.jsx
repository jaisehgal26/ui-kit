/* 16 x 16 line icons. <Icon name="bag" /> */
const paths = {
  sun: 'M8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM8 1.5v1M8 13.5v1M1.5 8h1M13.5 8h1M3.4 3.4l.7.7M11.9 11.9l.7.7M3.4 12.6l.7-.7M11.9 4.1l.7-.7',
  live: 'M2 3h3.5v10H2zM6.3 3h3.5v6.5H6.3zM10.5 3H14v8h-3.5z',
  chat: 'M2 4.5A1.5 1.5 0 0 1 3.5 3h9A1.5 1.5 0 0 1 14 4.5v5a1.5 1.5 0 0 1-1.5 1.5H7l-3 2.5V11h-.5A1.5 1.5 0 0 1 2 9.5z',
  calendar: 'M2.5 4.5A1.5 1.5 0 0 1 4 3h8a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 12 13H4a1.5 1.5 0 0 1-1.5-1.5zM2.5 6.5h11M5.5 1.5V4M10.5 1.5V4',
  bag: 'M3 5.5h10l.7 8H2.3zM5.5 5.5V4a2.5 2.5 0 0 1 5 0v1.5',
  back: 'M6 3.5 2.5 7 6 10.5M2.5 7H10a3.5 3.5 0 0 1 0 7H8',
  person: 'M8 3a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 13.5c.5-2.5 2.5-3.5 5-3.5s4.5 1 5 3.5',
  people: 'M6 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4zM1.8 13c.4-2.2 2-3.2 4.2-3.2s3.8 1 4.2 3.2M10.5 3.7a2.2 2.2 0 0 1 0 4M12 10.2c1.3.4 2 1.3 2.2 2.8',
  tag: 'M8.5 2H13a1 1 0 0 1 1 1v4.5L8 13.5 2.5 8zM11 5h.01',
  box: 'M2.5 5 8 2l5.5 3v6L8 14l-5.5-3zM2.5 5 8 8l5.5-3M8 8v6',
  grid: 'M2.5 2.5h4.5v4.5H2.5zM9 2.5h4.5v4.5H9zM2.5 9h4.5v4.5H2.5zM9 9h4.5v4.5H9z',
  rows: 'M2.5 4h11M2.5 8h11M2.5 12h11',
  chart: 'M3 13V8M8 13V3M13 13V6',
  folder: 'M2 4.5A1.5 1.5 0 0 1 3.5 3H6l1.5 2h5A1.5 1.5 0 0 1 14 6.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5z',
  file: 'M4 2h5l3 3v9H4zM9 2v3h3',
  card: 'M2 4.5A1.5 1.5 0 0 1 3.5 3h9A1.5 1.5 0 0 1 14 4.5v7a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5zM2 6.5h12M4.5 10H7',
  gear: 'M2.5 4.5h6M11.5 4.5h2M2.5 11.5h2M7.5 11.5h6M10 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM6 10a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
  help: 'M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM6.3 6.3C6.5 5.3 7.2 5 8 5c1 0 1.7.6 1.7 1.5C9.7 7.7 8 7.7 8 9M8 11.2h.01',
  search: 'M7 2.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM10.5 10.5l3 3',
  bell: 'M4 7a4 4 0 0 1 8 0c0 3.5 1.5 4 1.5 4h-11S4 10.5 4 7zM6.5 13.5h3',
  plus: 'M8 3v10M3 8h10',
  minus: 'M3 8h10',
  check: 'm3 8.5 3.5 3.5L13 4.5',
  close: 'm4 4 8 8M12 4l-8 8',
  menu: 'M2.5 4.5h11M2.5 8h11M2.5 11.5h11',
  side: 'M2 4.5A1.5 1.5 0 0 1 3.5 3h9A1.5 1.5 0 0 1 14 4.5v7a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5zM6 3v10',
  down: 'm4 6 4 4 4-4',
  up: 'm4 10 4-4 4 4',
  left: 'M10 3 5 8l5 5',
  right: 'm6 3 5 5-5 5',
  upload: 'M8 10.5v-8M4.5 6 8 2.5 11.5 6M2.5 10.5v3h11v-3',
  download: 'M8 2.5v8M4.5 7 8 10.5 11.5 7M2.5 10.5v3h11v-3',
  print: 'M4.5 6V2.5h7V6M4.5 11.5H3A1 1 0 0 1 2 10.5V7a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3.5a1 1 0 0 1-1 1h-1.5M4.5 9.5h7v4h-7z',
  mail: 'M2 4.5A1.5 1.5 0 0 1 3.5 3h9A1.5 1.5 0 0 1 14 4.5v7a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5zM2.5 4.5 8 8.5l5.5-4',
  pin: 'M8 14s4.5-3.8 4.5-7.5a4.5 4.5 0 0 0-9 0C3.5 10.2 8 14 8 14zM8 5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
  truck: 'M1.5 4h8v7h-8zM9.5 6.5h3l2 2.5v2h-5zM4.5 10a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM11.5 10a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
  edit: 'M10.5 3 13 5.5 5.5 13H3v-2.5z',
  store: 'M2.5 6.5 3.5 3h9l1 3.5M2.5 6.5a1.8 1.8 0 0 0 3.6 0 1.9 1.9 0 0 0 3.8 0 1.8 1.8 0 0 0 3.6 0M3.5 8.5V13h9V8.5',
  leave: 'M6 3H3.5v10H6M10 5l3 3-3 3M13 8H6.5',
}

export function Icon({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

export function Dots() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <circle cx="3.5" cy="8" r="1.3" />
      <circle cx="8" cy="8" r="1.3" />
      <circle cx="12.5" cy="8" r="1.3" />
    </svg>
  )
}

/* The logo follows the theme. The browser tab uses public/icon.svg. */
export function Logo({ className }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--ui-primary)" />
      <path d="M8 14.5 16 8l8 6.5V24H8zM8 18.5h16M16 18.5V24" fill="none" stroke="var(--ui-primary-content)" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  )
}
