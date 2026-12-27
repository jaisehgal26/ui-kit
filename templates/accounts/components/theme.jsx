import { Icon } from './icons'

const themes = ['wine', 'royal', 'emerald', 'amethyst', 'peacock', 'onyx']

export function Theme({ className = '' }) {
  return (
    <>
      <button className={`btn icon ghost ${className}`} type="button" popoverTarget="look" aria-label="Theme"><Icon name="drop" className="size-4.5" /></button>
      <div className="dropdown end card w-72 gap-4" id="look" popover="auto">
        <fieldset className="swatches" data-theme-pick>
          <legend className="sr-only">Theme</legend>
          {themes.map((name) => <label data-theme={name} key={name}><input type="radio" name="theme" value={name} />{name[0].toUpperCase() + name.slice(1)}</label>)}
        </fieldset>
        <fieldset className="swatches" data-theme-pick>
          <legend className="sr-only">Brightness</legend>
          <label data-mode="light"><input type="radio" name="mode" value="light" />Light</label>
          <label data-mode="dark"><input type="radio" name="mode" value="dark" />Dark</label>
        </fieldset>
      </div>
    </>
  )
}
