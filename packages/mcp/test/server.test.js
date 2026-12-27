import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { charts, components } from '@jaisehgal26/ui-kit/docs'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'

const client = new Client({ name: 'test', version: '1.0.0' })
const call = async (name, args = {}) => (await client.callTool({ name, arguments: args })).content[0].text
before(() => client.connect(new StdioClientTransport({ command: process.execPath, args: [`${import.meta.dirname}/../server.js`] })))
after(() => client.close())

test('offers the seven documented tools', async () => {
  const { tools } = await client.listTools()
  assert.deepEqual(tools.map((t) => t.name), ['get_guide', 'list_components', 'get_component', 'list_charts', 'get_chart', 'list_templates', 'get_template'])
})

test('returns a component in HTML and JSX', async () => {
  const html = await call('get_component', { id: 'button' })
  assert.match(html, /<button class="btn primary">/)
  assert.match(html, /aria-busy/)
  assert.match(await call('get_component', { id: 'button', format: 'jsx' }), /<button className="btn primary">/)
})

test('returns every chart in HTML and JSX', async () => {
  assert.equal((await call('list_charts')).split('\n').length, charts.length)
  for (const { id } of charts) assert.match(await call('get_chart', { id }), new RegExp(`data-chart="${id}"`))
  assert.match(await call('get_chart', { id: 'line', format: 'jsx' }), /<Chart\n {2}type="line"/)
  assert.match(await call('get_chart', { id: 'map' }), /maps\.js/)
})

test('returns the guide, lists and templates', async () => {
  assert.match(await call('get_guide'), /@import "@jaisehgal26\/ui-kit"/)
  assert.equal((await call('list_components')).split('\n').length, components.length)
  assert.match(await call('list_templates'), /pricing/)
  assert.match(await call('get_template', { id: 'pricing' }), /Growth/)
})

test('rejects an unknown component', async () => {
  const result = await client.callTool({ name: 'get_component', arguments: { id: 'nope' } }).catch((error) => ({ isError: true, error }))
  assert.ok(result.isError)
})
