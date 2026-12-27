import { Sound } from './sound'

/* Dolbear's law: chirps in 14 seconds, plus 40, is the temperature in Fahrenheit. */
export function Crickets({ topic }) {
  return (
    <div className="crickets rounded-2xl bg-page p-5 font-sans" data-crickets>
      <Sound sound="cricket" topic={topic} className="h-24 rounded-xl" size="sm" />
      <label className="mt-5 grid gap-3 text-base"><span className="flex flex-wrap items-baseline justify-between gap-x-4"><b className="text-3xl font-semibold tabular-nums" data-degrees>68 °F</b><span className="text-muted tabular-nums" data-chirps>28 chirps in 14 seconds</span></span><input className="range" type="range" min="52" max="92" defaultValue="68" aria-label="Temperature in Fahrenheit" data-warmth /></label>
    </div>
  )
}
