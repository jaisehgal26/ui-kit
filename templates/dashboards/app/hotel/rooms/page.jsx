import { work } from '@/data/hotel'

export const metadata = { title: 'Hotel, rooms' }

export default function Rooms() {
  return (
    <>
      <header className="mb-8 max-w-3xl">
        <h1 className="display text-4xl leading-tight sm:text-5xl"><span data-unready>{work.slice(0, 3).flatMap((c) => c.cards).length}</span> rooms to make ready</h1>
        <p className="mt-3 text-muted">Drag a room to the next column, or focus it and press Space, then the arrow keys. Rooms with an early guest are marked.</p>
      </header>
      <div className="kanban" data-housekeeping>
        {work.map((column) => (
          <section key={column.name}>
            <h2 className="kanban-title">{column.name} <span data-count>{column.cards.length}</span></h2>
            <ul data-empty={column.empty}>
              {column.cards.map(([room, text, next, soon]) => (
                <li tabIndex="0" key={room}>
                  <div className="flex items-baseline justify-between"><b className="display text-3xl font-normal">{room}</b>{soon && <span className="badge warning">Early guest</span>}</div>
                  <p className="mt-2 text-sm">{text}</p><p className="mt-0.5 text-sm text-muted">{next}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
