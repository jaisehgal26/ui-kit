/* 16 x 16 line icons. <Icon name="search" /> */
const paths = {
  drop: 'M8 2c2.500 3 4 5 4 7.200A4 4 0 0 1 8 13.500a4 4 0 0 1-4-4.300C4 7 5.500 5 8 2z',
  search: 'M7 11.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM10.500 10.500 14 14',
  menu: 'M2.500 5h11M2.500 11h11',
  close: 'M4 4l8 8M12 4l-8 8',
  copy: 'M5.500 5.500h7.500v8H5.500zM10.500 5.500v-3H3v8h2.500',
  down: 'M4.500 6.500 8 10l3.500-3.500',
}
export function Icon({ name, className = 'size-4' }) {
  return <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}
