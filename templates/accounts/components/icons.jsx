/* 16 x 16 line icons. <Icon name="check" /> */
const paths = {
  drop: 'M8 2c2.500 3 4 5 4 7.200A4 4 0 0 1 8 13.500a4 4 0 0 1-4-4.300C4 7 5.500 5 8 2z',
  eye: 'M1.500 8S4 3.500 8 3.500 14.500 8 14.500 8 12 12.500 8 12.500 1.500 8 1.500 8zM8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  key: 'M5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 8h6.500v2.500M11.500 8v2',
  back: 'M10 3.500 5.500 8l4.500 4.500',
  check: 'm3 8.500 3.500 3.500L13 4.500',
  warn: 'M8 5.500v3.500M8 11.300v.1M8 2 1.500 13.500h13z',
  close: 'm4 4 8 8M12 4l-8 8',
}

export function Icon({ name, className = 'size-4' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

/* The moon above the rail. The browser tab uses public/icon.svg. */
export function Logo({ className = 'size-8' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M21 3.500a11 11 0 1 0 5 17A12.500 12.500 0 0 1 21 3.500z" fill="var(--ui-accent)" />
      <path d="M3 28.500h26" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" />
    </svg>
  )
}
