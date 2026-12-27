import { PageHead, Wrap } from '@/components/parts'
import { incidents, services } from '@/data/company'

export const metadata = { title: 'Status' }

const look = { slow: 'bg-warning', down: 'bg-danger' }
const words = { slow: 'slow for a while', down: 'did not work for a while' }

export default function Status() {
  return (
    <>
      <PageHead title="Everything works" text="Last checked a minute ago. We check each part every 30 seconds, from four countries." />
      <Wrap className="pb-28">
        <div className="mb-3 flex justify-between text-sm text-muted"><span>90 days ago</span><span>Today</span></div>
        <ul className="border-b border-line">
          {services.map(([name, share, trouble]) => (
            <li className="border-t border-line py-7" key={name}>
              <div className="mb-4 flex items-baseline justify-between gap-4"><h2 className="text-2xl">{name}</h2><span className="tabular-nums">{share}% of the time</span></div>
              <div className="flex h-9 gap-px sm:gap-[3px]" role="img" aria-label={trouble.length ? `Trouble on ${trouble.length} of 90 days: ${trouble.map(([ago, how]) => `${ago} days ago, ${words[how]}`).join('; ')}` : 'No trouble in 90 days'}>
                {Array.from({ length: 90 }, (_, i) => { const day = trouble.find(([ago]) => ago === 89 - i); return <i className={`flex-1 rounded-[2px] ${day ? look[day[1]] : 'bg-success'} ${i < 45 ? 'max-sm:hidden' : ''}`} title={`${89 - i} days ago: ${day ? words[day[1]] : 'fine'}`} key={i} /> })}
              </div>
            </li>
          ))}
        </ul>
        <h2 className="mt-24 mb-8 text-4xl sm:text-5xl">What went wrong</h2>
        <ol>{incidents.map(([date, title, text]) => <li className="grid gap-x-16 gap-y-2 border-t border-line py-8 lg:grid-cols-[16rem_minmax(0,1fr)]" key={date}><time className="text-muted">{date}</time><div><h3 className="font-display text-2xl font-medium tracking-tight">{title}</h3><p className="mt-3 max-w-[60ch] text-muted">{text}</p></div></li>)}</ol>
      </Wrap>
    </>
  )
}
