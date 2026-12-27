import { dayName, rooms } from '@/data/hotel'

const words = { in: 'lights on', coming: 'arrives today', empty: 'free', closed: 'closed' }

/* The hotel from the street. Every window is a room, and a radio button, so the arrow keys work too. */
export function Facade({ chosen, still }) {
  return (
    <div className="streetside">
      <div className="facade" role={still ? undefined : 'radiogroup'} aria-label={still ? undefined : 'Rooms'}>
        <div className="roof" /><p className="display sign">Hotel Aurelio</p>
        {[4, 3, 2, 1].map((floor) => (
          <div className="floor" key={floor}>
            {rooms.filter((r) => r.floor === floor).map((r) => {
              const inside = <><span className="pane" /><small>{r.room}</small></>
              return still ? <div className="roomwindow cursor-auto" data-state={r.state} key={r.room}>{inside}</div> : (
                <label className="roomwindow" data-state={r.state} data-kind={r.kind} data-guest={r.stay?.guest ?? ''} data-until={r.stay ? dayName(r.stay.from + r.stay.nights) : ''} data-wish={r.stay?.wish ?? ''} data-why={r.why} key={r.room}>
                  <input type="radio" name="room" value={r.room} defaultChecked={r.room === chosen} aria-label={`Room ${r.room}, ${words[r.state]}${r.stay ? `, ${r.stay.guest}` : ''}`} />{inside}
                </label>
              )
            })}
          </div>
        ))}
        <div className="street"><span className="awning left" /><span className="awning right" /><span className="shop" /><span className="door" /><span className="shop" /></div>
      </div>
    </div>
  )
}
