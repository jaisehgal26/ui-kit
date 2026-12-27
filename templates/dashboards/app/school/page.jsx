import { Classroom } from '@/components/classroom'
import { Icon } from '@/components/icons'
import { hints, pupils } from '@/data/school'

export const metadata = { title: 'School, register' }

export default function Register() {
  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div><h1 className="display text-4xl font-bold sm:text-5xl">7B, <span data-here-count>{pupils.length}</span> of {pupils.length} here</h1><p className="mt-3 text-muted">Tuesday, 10:15, Lab 1. Select a pupil once for late, twice for away.</p></div>
        <div className="flex flex-wrap gap-2"><button className="btn" type="button" data-pick-pupil><Icon name="dice" />Pick someone</button><button className="btn" type="button" data-all-here>Everyone is here</button><button className="btn primary" type="button" data-save-register>Save register</button></div>
      </header>
      <div className="mt-10 grid gap-12 2xl:grid-cols-[minmax(0,1fr)_17rem]">
        <Classroom />
        <section><h2 className="display text-xl font-bold">Good to know</h2><ul className="mt-3 grid gap-3 sm:max-2xl:grid-cols-3">{Object.entries(hints).map(([id, text]) => <li key={id}><b className="font-medium">{pupils[id].name}</b><span className="block text-sm text-muted">{text}</span></li>)}</ul></section>
      </div>
      <p className="sr-only" role="status" data-register-say />
    </>
  )
}
