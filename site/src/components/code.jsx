import Highlight from './highlight'

export default function Code({ code, lang, label }) {
  return (
    <div className="code card relative gap-0 p-0" data-code-block="">
      <div className="flex items-center justify-between gap-3 border-b border-line py-2 pr-2 pl-5">
        <span className="text-sm text-muted">{label}</span>
        <button className="btn sm ghost" data-copy="">Copy</button>
      </div>
      <Highlight code={code} lang={lang} />
    </div>
  )
}
