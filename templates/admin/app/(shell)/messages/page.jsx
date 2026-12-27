import Link from 'next/link'
import { Icon } from '@/components/icons'
import { Avatar } from '@/components/parts'
import { conversations, customerOf } from '@/data/people'

export const metadata = { title: 'Messages' }

const replies = ['It is on its way today.', 'Yes, we can change that.', 'I will send you a label.']

export default function Messages() {
  return (
    <div className="tile grid grid-cols-1 overflow-hidden lg:h-[calc(100dvh-9rem)] lg:grid-cols-[19rem_minmax(0,1fr)]">
      <div className="flex min-h-0 min-w-0 flex-col border-line max-lg:border-b lg:border-e">
        <div className="p-4">
          <h1 className="mb-3 px-1 text-3xl font-semibold tracking-tight">Messages</h1>
          <input className="input sm" type="search" placeholder="Search messages" aria-label="Search messages" data-search="conversations" />
        </div>
        <ul className="grid min-h-0 grid-cols-1 content-start gap-0.5 overflow-y-auto px-2 pb-3 max-lg:max-h-56" id="conversations" data-panel-buttons>
          {conversations.map(({ id, customer, time, unread, messages }, i) => {
            const person = customerOf(customer)
            return (
              <li key={id}>
                <button className="flex w-full items-start gap-3 rounded-2xl p-2.5 text-start hover:bg-hover aria-[current=true]:bg-hover" data-open-panel={`talk-${id}`} aria-current={i === 0}>
                  <Avatar person={person} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-2"><span className="truncate font-medium">{person.name}</span><span className="ms-auto shrink-0 text-xs text-muted">{time}</span></span>
                    <span className="block truncate text-sm text-muted">{messages.at(-1)[1]}</span>
                  </span>
                  {unread && i > 0 && <span className="status primary mt-1.5 shrink-0" role="img" aria-label="Unread" data-unread />}
                </button>
              </li>
            )
          })}
        </ul>
        <p className="px-5 pb-6 text-sm text-muted" id="conversations-none" hidden>No message has those words.</p>
      </div>
      <div className="flex min-h-[28rem] min-w-0 flex-col lg:min-h-0">
        {conversations.map(({ id, customer, order, messages }, i) => {
          const person = customerOf(customer)
          return (
            <section className="flex min-h-0 flex-1 flex-col [&[hidden]]:hidden" id={`talk-${id}`} data-panel hidden={i > 0} aria-label={person.name} key={id}>
              <header className="flex items-center gap-3 border-b border-line px-5 py-3">
                <Avatar person={person} />
                <div className="min-w-0 flex-1"><h2 className="truncate font-medium">{person.name}</h2><p className="truncate text-sm text-muted">{person.city}</p></div>
                <Link className="btn sm" href={`/orders/${order}`}><Icon name="bag" />{order}</Link>
                <Link className="btn sm icon ghost" href={`/customers/${person.id}`} aria-label={`About ${person.name}`}><Icon name="person" /></Link>
              </header>
              <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-5" data-log role="log" aria-label={`Messages with ${person.name}`} tabIndex={0}>
                {messages.map(([from, text, time]) => (
                  <div className={`chat ${from === 'me' ? 'mine primary' : ''}`} key={text}>
                    {from === 'them' && <span className={`avatar ${person.color} sm`} aria-hidden="true">{person.name[0]}</span>}
                    <p>{text}</p>
                    <small>{time}</small>
                  </div>
                ))}
              </div>
              <form className="grid gap-3 border-t border-line p-4" data-send>
                <div className="flex gap-2">
                  <input className="input flex-1" name="message" placeholder={`Write to ${person.name.split(' ')[0]}`} aria-label={`Write to ${person.name}`} autoComplete="off" list="replies" />
                  <button className="btn primary">Send</button>
                </div>
              </form>
            </section>
          )
        })}
        <datalist id="replies">{replies.map((text) => <option value={text} key={text} />)}</datalist>
      </div>
    </div>
  )
}
