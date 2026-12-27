/* Next.js shows this while a page loads. In plain HTML, copy the shapes you need. */
export default function Loading() {
  return (
    <div className="px-5 py-8 sm:px-8" role="status" aria-label="Loading">
      <h1 className="sr-only">Loading</h1>
      <div className="skeleton h-9 w-72 max-w-full" />
      <div className="skeleton mt-3 h-4 w-96 max-w-full" />
      <div className="skeleton mt-10 h-56 w-full" />
      <div className="mt-8 grid gap-4">
        {Array.from({ length: 5 }, (_, i) => (
          <div className="flex items-center gap-4" key={i}>
            <div className="skeleton circle size-10" />
            <div className="grid flex-1 gap-2"><div className="skeleton h-4 w-1/3" /><div className="skeleton h-3.5 w-1/2" /></div>
            <div className="skeleton h-6 w-20" />
          </div>
        ))}
      </div>
    </div>
  )
}
