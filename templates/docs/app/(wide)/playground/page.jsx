import { Cloth } from '@/components/cloth'
import { examples } from '@/data/examples'
import { editor } from '@/lib/blocks'
import { weave } from '@/lib/heddle'

export const metadata = { title: 'Playground', description: 'Write a pattern and see it woven.' }
const { code } = examples.find((one) => one.id === 'tartan')

export default function Playground() {
  const cloth = weave(code)
  return (
    <div className="bench" data-loom data-view="cloth" data-size="8" data-id="bench" data-go="/reference/errors" data-playground="true">
      <div className="bench-side">
        <h1 className="text-3xl font-bold tracking-tight">Playground</h1>
        <label className="field">Start from<select className="select" data-example defaultValue="tartan"><option value="">Your own</option>{examples.map((one) => <option value={one.id} data-text={one.code} key={one.id}>{one.name}</option>)}</select></label>
        <div className="bench-code" dangerouslySetInnerHTML={{ __html: editor(code) }} />
        <p className="loom-note" role="status" data-note hidden />
        <dl className="facts"><div><dt>Repeat</dt><dd data-fact="repeat">{cloth.repeat.wide} by {cloth.repeat.tall}</dd></div><div><dt>Shafts</dt><dd data-fact="shafts">{cloth.shafts}</dd></div><div><dt>Longest float</dt><dd data-fact="float">{cloth.float}</dd></div><div><dt>Repeat width</dt><dd data-fact="width">{(cloth.repeat.wide / cloth.sett).toFixed(2)} in</dd></div></dl>
        <div className="flex flex-wrap gap-2"><button className="btn primary" type="button" data-share>Copy a link</button><button className="btn" type="button" data-download>Download SVG</button></div>
      </div>
      <div className="bench-main">
        <div className="bench-tools">
          <div className="tabs" role="radiogroup" aria-label="Show">{[['cloth', 'Cloth'], ['draft', 'Draft']].map(([value, name], i) => <label className="tab" key={value}><input type="radio" name="view" value={value} defaultChecked={i === 0} />{name}</label>)}</div>
          <label className="flex items-center gap-3 text-sm" data-size-box="true">Thread size<input className="range w-32" type="range" min="3" max="24" defaultValue="8" data-size-pick /></label>
        </div>
        <Cloth code={code} id="bench" size={8} className="bench-cloth" data-cloth="true" />
      </div>
    </div>
  )
}
