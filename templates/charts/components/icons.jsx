/* 16 x 16 line icons. <Icon name="book" /> */
const paths = {
  coin: 'M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM10 6c-.3-.8-1-1.2-2-1.200s-1.9.5-1.9 1.500c0 2.2 4 1.1 4 3.3 0 1-1 1.6-2.1 1.600S6.1 10.7 5.9 9.900M8 3.800v1M8 11.200v1',
  globe: 'M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM2 8h12M8 2c1.7 1.7 2.5 3.7 2.5 6s-.8 4.3-2.5 6c-1.7-1.7-2.5-3.7-2.5-6S6.3 3.7 8 2z',
  book: 'M8 4.200C6.5 3 4.5 2.7 2 2.800v9c2.5-.1 4.5.2 6 1.4 1.5-1.2 3.5-1.5 6-1.400v-9c-2.5-.1-4.5.2-6 1.400zM8 4.200v9',
  bank: 'M2.5 6.5 8 2.500l5.5 4zM4 6.500v5M8 6.500v5M12 6.500v5M2.5 13.500h11',
  chart: 'M3 13V8M8 13V3M13 13V6',
  rows: 'M2.5 4h11M2.5 8h11M2.5 12h11',
  plus: 'M8 3v10M3 8h10',
  copy: 'M5.5 5.500h8v8h-8zM10.5 5.500v-3h-8v8h3',
  download: 'M8 2.500v8M4.5 7 8 10.5 11.5 7M2.5 10.500v3h11v-3',
  print: 'M4.5 6V2.500h7V6M4.5 11.500H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3.500a1 1 0 0 1-1 1h-1.500M4.5 9.500h7v4h-7z',
  drop: 'M8 2c2.5 3 4 5 4 7.200A4 4 0 0 1 8 13.500a4 4 0 0 1-4-4.300C4 7 5.5 5 8 2z',
  alert: 'M8 2.5 14.5 13.500h-13zM8 6.500v3M8 11.500v.1',
  left: 'M10 3 5 8l5 5',
  right: 'm6 3 5 5-5 5',
}

export function Icon({ name, className = 'size-4' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

/* The logo follows the theme. The browser tab uses public/icon.svg. */
export function Logo({ className }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--ui-primary)" />
      <path d="M16 10.500c-2.2-1.7-5-2.2-8-2v13c3-.2 5.8.3 8 2 2.2-1.7 5-2.2 8-2v-13c-3-.2-5.8.3-8 2zM16 10.500v13" fill="none" stroke="var(--ui-primary-content)" strokeWidth="2.2" strokeLinejoin="round" />
    </svg>
  )
}
