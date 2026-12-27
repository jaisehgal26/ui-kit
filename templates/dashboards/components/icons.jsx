/* 16 x 16 line icons. <Icon name="check" /> */
const paths = {
  drop: 'M8 2c2.500 3 4 5 4 7.200A4 4 0 0 1 8 13.500a4 4 0 0 1-4-4.300C4 7 5.500 5 8 2z',
  grid: 'M2.500 2.500h4.500v4.500H2.500zM9 2.500h4.500v4.500H9zM2.500 9h4.500v4.500H2.500zM9 9h4.500v4.500H9z',
  check: 'm3 8.500 3.500 3.500L13 4.500',
  close: 'm4 4 8 8M12 4l-8 8',
  plus: 'M8 3v10M3 8h10',
  minus: 'M3 8h10',
  chat: 'M2.500 3.500h11v7.500H7L4 13.500V11H2.500z',
  phone: 'M3 2.500h2.500l1.200 3-1.700 1.200a8 8 0 0 0 4.300 4.300l1.200-1.700 3 1.200V13A10.500 10.500 0 0 1 3 2.500z',
  pause: 'M5.500 3.500v9M10.500 3.500v9',
  play: 'M5 3l8 5-8 5z',
  dice: 'M3 3h10v10H3zM5.800 5.800v.1M10.200 5.800v.1M8 8v.1M5.800 10.200v.1M10.200 10.200v.1',
  sun: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 1.500v1M8 13.500v1M1.500 8h1M13.500 8h1M3.400 3.400l.7.7M11.900 11.900l.7.7M12.600 3.400l-.7.7M4.100 11.900l-.7.7',
  month: 'M2.500 3.500h11v10h-11zM2.500 6.500h11M5.500 2v3M10.500 2v3',
  list: 'M5.500 4h8M5.500 8h8M5.500 12h8M2.500 4v.1M2.500 8v.1M2.500 12v.1',
  jar: 'M4.500 2h7M5 2v2.200L3.500 6v6.500a1.500 1.500 0 0 0 1.500 1.500h6a1.500 1.500 0 0 0 1.500-1.500V6L11 4.200V2M3.500 9h9',
  warn: 'M8 5.500v3.500M8 11.300v.1M8 2 1.500 13.500h13z',
}

export function Icon({ name, className = 'size-4' }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
