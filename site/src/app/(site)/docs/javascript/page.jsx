import '@jaisehgal26/ui-kit/maps.js'
import { chart } from '@jaisehgal26/ui-kit/charts.js'
import Article from '@/components/article'
import Code from '@/components/code'
import Link from '@/components/link'
import Rows from '@/components/rows'
import { meta } from '@/lib/react'
import { docs } from '@/lib/links'

const h2 = 'mt-16 mb-5 text-3xl font-semibold tracking-[-0.03em]'

export const metadata = meta('JavaScript', 'The components are CSS. One small file covers the few things CSS cannot do, and another draws the charts.')

export default function Page() {
  return (
    <Article path="/docs/javascript/" title="JavaScript" description="The components are CSS. One small file covers the few things CSS cannot do, and another draws the charts." links={docs} label="Docs">
      <h2 className={h2}>Import it once</h2>
      <Code lang="js" label="main.js" code="import '@jaisehgal26/ui-kit/ui-kit.js'" />
      <h2 className={h2}>When you need it</h2>
      <Rows head={['Component', 'Without the file', 'With the file']} rows={[
        ['tabs', 'Radio tabs and page links work', 'Tabs that switch panels work too, with arrow keys'],
        ['toast', 'You add and remove the markup yourself', 'toast() and data-toast show messages'],
        ['modal, drawer', 'Opens in browsers that support the command attribute', 'Also opens in older browsers'],
        ['calendar, combobox, command, wizard, split, toolbar, kanban', 'Shows the markup, but does not respond', 'Work fully, with the keyboard too'],
        ['tags, dropzone', 'A plain input and a plain file field', 'Tags, and a list of files you can remove'],
        ['compare, tilt, countdown, swatches', 'Stay still', 'Move'],
        ['wheels', 'Lists you can scroll and click', 'Wheels that turn, and choose the word in the middle'],
        ['spotlight, magnet, marquee, tally', 'Stay still, and show everything', 'Move'],
        ['scratch, confetti', 'Shows what is under it, and a plain button', 'A layer to rub away, and flying paper'],
        ['Everything else', 'Works', 'No change'],
      ]} />
      <h2 className={h2} id="charts">Draw charts</h2>
      <p className="mb-4 max-w-[68ch] text-muted">Charts have their own file, so pages without charts do not load it. Maps come separately because the countries take up space.</p>
      <Code lang="js" label="main.js" code={`import '@jaisehgal26/ui-kit/charts.js'
import '@jaisehgal26/ui-kit/maps.js' // only for the map and the globe`} />
      <p className="mt-6 mb-4 max-w-[68ch] text-muted">To draw one again with new numbers, or to get its HTML on a server:</p>
      <Code lang="js" label="JavaScript" code={`import { chart, setChart } from '@jaisehgal26/ui-kit/charts.js'

setChart(document.querySelector('#sales'), { labels, series })

const html = chart('line', { labels, series }) // with the chart element around it`} />
      <p className="mt-6 max-w-[68ch] text-muted">In React, use the <code>Chart</code> component from <code>@jaisehgal26/ui-kit/react</code>. Each page under <Link className="link" href="/charts/">Charts</Link> has the code for both.</p>
      <h2 className={h2} id="toast">Show a message</h2>
      <Code lang="js" label="JavaScript" code={`import { toast } from '@jaisehgal26/ui-kit/ui-kit.js'

toast('Order saved', { color: 'success' })

toast('Order archived', {
  action: { label: 'Undo', onClick: () => restoreOrder() },
  duration: 8000, // milliseconds; 0 stays until closed
})`} />
      <p className="mt-6 max-w-[68ch] text-muted"><strong className="font-medium text-ink">React, Vue and similar:</strong> tags, dropzone, wizard and toolbar change the page directly. If your framework already holds that data, use the classes and keep the behavior in your own code.</p>
      <p className="mt-6 max-w-[68ch] text-muted">The file listens on the whole page, so content added later works without any setup. Importing it during server rendering is safe.</p>
    </Article>
  )
}
