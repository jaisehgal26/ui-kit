import { Fragment } from 'react'
import { PageHead } from '@/components/parts'
import { permissions, roles, team } from '@/data/store'
import { plural } from '@/lib/format'

export const metadata = { title: 'Roles' }

export default function Roles() {
  return (
    <form data-done="Roles saved">
      <PageHead back={['/team', 'Team']} title="Roles" text="Choose what each role can do. An owner can always do everything.">
        <button className="btn primary">Save roles</button>
      </PageHead>
      <div className="relative overflow-x-auto border-t border-line sm:px-3">
        <table className="table">
          <thead>
            <tr><th className="min-w-48">Can</th>{roles.map((role) => <th className="text-center" key={role}>{role}<span className="block font-normal text-muted">{plural(team.filter((p) => p.role === role).length, 'person', 'people')}</span></th>)}</tr>
          </thead>
          <tbody>
            {permissions.map(([area, list]) => (
              <Fragment key={area}>
                <tr><th className="pt-6 text-start font-semibold text-ink" colSpan={5} scope="colgroup">{area}</th></tr>
                {list.map(([name, allowed]) => (
                  <tr key={name}>
                    <th className="text-start font-normal text-ink" scope="row">{name}</th>
                    {roles.map((role, i) => <td className="text-center" key={role}><input className="checkbox" type="checkbox" name={`${role}: ${name}`} defaultChecked={Boolean(allowed[i])} disabled={i === 0} aria-label={`${role}: ${name}`} /></td>)}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </form>
  )
}
