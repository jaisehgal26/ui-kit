import { Side } from './side'

/* The side list and the page next to it. Used by the layouts, so the list stays between pages. */
export default function Section({ links, label, children }) {
  return (
    <div className="mx-auto grid max-w-[1392px] grid-cols-1 items-start gap-x-10 px-4 lg:grid-cols-[208px_minmax(0,1fr)] xl:has-[[data-toc]]:grid-cols-[208px_minmax(0,1fr)_176px]">
      <Side links={links} label={label} />
      {children}
    </div>
  )
}
