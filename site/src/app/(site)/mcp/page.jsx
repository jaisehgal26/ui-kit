import Code from '@/components/code'
import Rows from '@/components/rows'
import { meta } from '@/lib/react'

const h2 = 'mt-20 mb-6 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl'
const file = '/path/to/ui-kit/packages/mcp/server.js'
const tools = [
  ['Claude Code', 'bash', 'Terminal', `claude mcp add ui-kit -- node ${file}`],
  ['Cursor', 'json', '.cursor/mcp.json', JSON.stringify({ mcpServers: { 'ui-kit': { command: 'node', args: [file] } } }, null, 2)],
  ['VS Code', 'json', '.vscode/mcp.json', JSON.stringify({ servers: { 'ui-kit': { type: 'stdio', command: 'node', args: [file] } } }, null, 2)],
]

export const metadata = meta('MCP', 'Let AI coding tools write UI Kit code with the right classes.')

export default function Page() {
  return (
    <main id="main" className="mx-auto max-w-[1392px] px-4 pt-4 pb-20">
      <header className="cut card primary relative isolate grid grid-cols-1 items-center gap-10 rounded-[2rem] p-6 pt-10 sm:p-10 lg:grid-cols-2 lg:p-14">
        <div>
          <h1 className="max-w-[14ch] text-4xl leading-[1.04] font-semibold tracking-[-0.04em] sm:text-6xl">Your AI tool learns the kit</h1>
          <p className="mt-5 max-w-[46ch] text-lg">The MCP server gives it every class, example and template, so it stops guessing class names.</p>
        </div>
        <div className="grid gap-4 rounded-[1.5rem] bg-surface p-5 text-ink shadow-[0_30px_60px_-30px_#000a] sm:p-6" data-preview="">
          <div className="chat primary mine"><p>Build a row for a team member, with a role badge and an invite button.</p></div>
          <div className="card gap-4 bg-page">
            <div className="flex flex-wrap items-center gap-3"><span className="avatar primary" aria-hidden="true">MT</span><div className="min-w-0 flex-1"><p className="font-medium">Mei Tanaka</p><p className="text-sm text-muted">Joined in March</p></div><span className="badge accent">Owner</span></div>
            <button type="button" className="btn primary">Invite someone</button>
          </div>
          <p className="text-sm text-muted">Made with avatar, badge, card and btn.</p>
        </div>
      </header>
      <div className="alert warning mt-8"><div><strong>Not on npm yet.</strong> For now, run it from a copy of the ui-kit project after <code>npm install</code>. Replace the path with yours.</div></div>

      <h2 className={h2}>Add it to your tool</h2>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {tools.map(([name, lang, label, code]) => <section key={name} className="min-w-0"><h3 className="mb-3 text-lg font-semibold tracking-tight">{name}</h3><Code lang={lang} label={label} code={code} /></section>)}
      </div>

      <h2 className={h2}>Then ask for something</h2>
      <Code lang="text" label="Prompt" code="Use the ui-kit tools to build a team members page with a table, role badges and an invite modal." />

      <h2 className={h2}>Tools</h2>
      <Rows head={['Tool', 'What it returns']} rows={[
        ['get_guide', 'Install steps, class words and themes'],
        ['list_components', 'Every component and its main class'],
        ['get_component', 'Classes, attributes and examples for one component, in HTML or JSX'],
        ['list_charts', 'Every chart and when to use it'],
        ['get_chart', 'Options and examples for one chart, in HTML or JSX'],
        ['list_templates', 'Every page template'],
        ['get_template', 'The full code of one template, in HTML or JSX'],
      ]} />
      <p className="mt-4 text-muted">It only reads the kit's own documentation. It cannot see or change your files.</p>
    </main>
  )
}
