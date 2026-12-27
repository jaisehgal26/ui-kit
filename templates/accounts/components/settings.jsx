/* A heading on the left, its settings on the right */
export function Section({ title, text, children }) {
  return (
    <section className="grid gap-x-16 gap-y-6 border-t border-line py-10 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <div><h2 className="text-2xl">{title}</h2>{text && <p className="mt-2 text-sm text-muted">{text}</p>}</div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

export function Dialog({ id, title, children, className = '' }) {
  return <dialog className={`modal ${className}`} id={id} closedby="any" aria-labelledby={`${id}-title`}><h2 className="modal-title" id={`${id}-title`}>{title}</h2>{children}</dialog>
}
