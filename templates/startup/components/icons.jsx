/* 16 x 16 line icons. <Icon name="check" /> */
const paths = {
  drop: 'M8 2c2.5 3 4 5 4 7.200A4 4 0 0 1 8 13.500a4 4 0 0 1-4-4.300C4 7 5.5 5 8 2z',
  menu: 'M2.5 5h11M2.5 11h11',
  close: 'm4 4 8 8M12 4l-8 8',
  down: 'm4 6 4 4 4-4',
  check: 'm3 8.500 3.500 3.500L13 4.500',
  minus: 'M4 8h8',
  up: 'M8 13V3.500M4 7.500l4-4 4 4',
  again: 'M13 8a5 5 0 1 1-1.500-3.500M13 2.500v3h-3',
}

export function Icon({ name, className = 'size-4' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

/* One in front, one ready behind. It follows the theme. The browser tab uses public/icon.svg. */
export function Logo({ className = 'size-8' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="11" cy="16" r="8.500" fill="none" stroke="currentColor" strokeWidth="2.200" />
      <circle cx="21" cy="16" r="9.600" fill="var(--ui-accent)" />
    </svg>
  )
}
