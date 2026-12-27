import { packable, packableBags, packed } from '@/data/shop'
import { colorOf, productOf } from '@/data/products'
import { liters } from '@/lib/format'
import { Art } from './art'

/*
  A bag you can fill. Press or drag a thing and it goes in, until the bag is full. lib/app.js does the packing.
  bags: which ones can be chosen. inside: what is in it at the start.
*/
export function Packer({ bags = packableBags, things = packable, inside = packed, heading, name = 'packer', color }) {
  const first = productOf(bags[0])
  const start = { [first.id]: color }
  const half = Math.ceil(things.length / 2)
  const Thing = (id, i) => {
    const thing = productOf(id)
    return (
      <button className="thing" type="button" aria-pressed={inside.includes(id)} data-thing={id} data-color={thing.colors[i % thing.colors.length]} style={{ '--size': thing.drawing.beside, '--c': colorOf(thing.colors[i % thing.colors.length]) }} key={id}>
        <Art id={id} /><span>{thing.name}<small>{liters(thing.liters)}</small></span>
      </button>
    )
  }
  return (
    <div className="packer" data-packer={first.id} data-inside={inside.join(' ')} style={{ '--c': colorOf(start[first.id] ?? first.colors[0]) }}>
      <div className="packer-head">
        {heading}
        {bags.length > 1 && (
          <div className="packer-bags" role="radiogroup" aria-label="Which bag">
            {bags.map((id, i) => { const bag = productOf(id); const own = start[id] ?? bag.colors[0]; return <label key={id}><input className="sr-only" type="radio" name={name} value={id} data-hex={colorOf(own)} data-color={own} defaultChecked={i === 0} /><Art id={id} color={colorOf(own)} /><span>{bag.name}<small>{liters(bag.holds)}</small></span></label> })}
          </div>
        )}
      </div>
      <div className="packer-table">
        <div className="things">{things.slice(0, half).map(Thing)}</div>
        <div className="holder" data-holder={first.id} data-drop><div className="holder-goods" data-goods /><Art id={first.id} /></div>
        <div className="things">{things.slice(half).map((id, i) => Thing(id, i + half))}</div>
      </div>
      <div className="packer-foot">
        <div className="packer-room"><p aria-live="polite" data-room /><div className="room-bar"><i data-room-bar /></div></div>
        <button className="btn neutral xl" type="button" data-add-packed>Add to bag</button>
      </div>
    </div>
  )
}
