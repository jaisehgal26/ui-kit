/* 16 x 16 line icons. <Icon name="play" /> */
const paths = {
  drop: 'M8 2c2.500 3 4 5 4 7.200A4 4 0 0 1 8 13.500a4 4 0 0 1-4-4.300C4 7 5.500 5 8 2z',
  search: 'M7 11.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM10.500 10.500 14 14',
  saved: 'M4 2.500h8v11.200L8 10.500l-4 3.200z',
  menu: 'M2.500 5h11M2.500 11h11',
  play: 'M5 3l8 5-8 5z',
  stop: 'M4 4h8v8H4z',
  link: 'M7 9.500 9.500 7M6.500 5 8.300 3.200a3.100 3.100 0 0 1 4.500 4.500L11 9.500M9.500 11l-1.800 1.800a3.100 3.100 0 0 1-4.500-4.500L5 6.500',
  mail: 'M2 3.500h12v9H2zM2.500 4 8 8.500 13.500 4',
  feed: 'M3 3a10 10 0 0 1 10 10M3 7a6 6 0 0 1 6 6M3.600 12.500v.1',
}
export function Icon({ name, className = 'size-4', solid }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill={solid ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
