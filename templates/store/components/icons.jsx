/* 16 x 16 line icons. <Icon name="search" /> */
const paths = {
  menu: 'M2.5 5h11M2.5 11h11',
  close: 'm4 4 8 8M12 4l-8 8',
  search: 'M7 12A5 5 0 1 0 7 2a5 5 0 0 0 0 10zM10.8 10.8 14 14',
  heart: 'M8 13.500S2 10 2 6a3.200 3.200 0 0 1 6-1.500A3.200 3.200 0 0 1 14 6c0 4-6 7.500-6 7.500z',
  bag: 'M3.500 5.500h9l.8 8H2.700zM5.500 5.500c0-4 5-4 5 0',
  person: 'M8 8a2.800 2.800 0 1 0 0-5.600A2.800 2.800 0 0 0 8 8zM2.800 13.800c.6-3 2.600-4 5.200-4s4.600 1 5.200 4',
  plus: 'M8 3.500v9M3.500 8h9',
  check: 'm3 8.500 3.500 3.500L13 4.500',
  back: 'm9.500 3.500-4.500 4.500 4.500 4.500',
  sliders: 'M2.500 5h6M11.500 5h2M2.500 11h2M7.500 11h6M10 3.500v3M6 9.500v3',
}
export const Icon = ({ name, className = 'size-4' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
)

/* A bag that carries the sea. The browser tab uses public/icon.svg. */
export const Logo = ({ className = 'size-8' }) => (
  <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
    <path d="M10 12c0-11 12-11 12 0" fill="none" stroke="currentColor" strokeWidth="2.400" /><path d="M5 12h22l2 17H3z" fill="currentColor" />
    <path d="M3.700 23c3-2.500 5 2.500 8.200 0s5 2.500 8.200 0 5 2.500 8.200 0l.7 6H3z" fill="var(--ui-accent)" />
  </svg>
)
