import Carat from '@/components/carat'

/* Filters the tiles on a page as you type. */
export default function Finder({ label }) {
  return (
    <div className="w-full sm:w-72">
      <input className="input lg w-full" type="search" placeholder={label} aria-label={label} autoComplete="off" data-finder="" />
      <p className="sr-only" role="status" data-finder-status=""></p>
      <div className="mt-5 flex items-center gap-4" data-finder-none="" hidden><Carat pose="lost" sticker className="w-20 shrink-0" /><p className="font-medium">Nothing matches. Try a shorter word.</p></div>
    </div>
  )
}
