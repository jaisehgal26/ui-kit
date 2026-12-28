/*
  Publishes each package that differs from what is on npm. GitHub runs it: see .github/workflows/publish.yml.
  The last number of the version goes up by one. For a bigger step, such as 0.2.0, set "version" in package.json.
  node scripts/publish.mjs --dry-run   shows what would happen and publishes nothing
*/
import { execSync } from 'node:child_process'
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const dry = process.argv.includes('--dry-run')
// The kit goes first, because the MCP server uses it.
const packages = [{ dir: 'packages/ui-kit', tag: 'v', title: '' }, { dir: 'packages/mcp', tag: 'mcp-v', title: 'MCP server ' }]
const run = (command, options) => execSync(command, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], ...options })?.trim()

/* Every file in a package, as { path: content }. what is a folder, or a name and version on npm. */
const filesOf = (what) => {
  const box = mkdtempSync(join(tmpdir(), 'kit-'))
  try {
    const [{ filename }] = Object.values(JSON.parse(run(`npm pack ${what} --json --prefer-online --ignore-scripts --pack-destination "${box}"`)))
    run(`tar -xzf ${filename.replace('@', '').replace('/', '-')}`, { cwd: box })
    const root = join(box, 'package')
    return Object.fromEntries(readdirSync(root, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => {
      const path = join(f.parentPath, f.name)
      let content = readFileSync(path, 'latin1').replaceAll('\r\n', '\n')
      if (path === join(root, 'package.json')) content = JSON.stringify({ ...JSON.parse(content), version: '' })
      return [path.slice(root.length + 1).replaceAll('\\', '/'), content]
    }))
  } finally { rmSync(box, { recursive: true, force: true }) }
}
const newer = (a, b) => {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number))
  const i = x.findIndex((n, k) => n !== y[k])
  return i >= 0 && x[i] > y[i]
}

/*
  npm takes some minutes to list a new version, and a little longer to serve its file.
  Wait for the last one released, so its number is not used twice.
*/
const liveOf = async (name, released) => {
  for (let i = 0; i < 40; i++) {
    const { version, 'dist.tarball': file } = JSON.parse(run(`npm view ${name} version dist.tarball --json --prefer-online`))
    if ((!released || !newer(released, version)) && (await fetch(file, { method: 'HEAD' })).ok) return version
    console.log(`Waiting for npm to serve ${name} ${released}`)
    await new Promise((done) => setTimeout(done, 15000))
  }
  throw new Error(`npm still does not serve ${name} ${released}. Look at the package on npmjs.com, then run this again.`)
}

for (const { dir, tag, title } of packages) {
  const file = join(dir, 'package.json')
  const info = JSON.parse(readFileSync(file, 'utf8'))
  const last = run(`git tag --list "${tag}[0-9]*" --sort=-v:refname`).split('\n')[0]
  const live = await liveOf(info.name, last.slice(tag.length))
  const [mine, theirs] = [filesOf(`./${dir}`), filesOf(`${info.name}@${live}`)]
  const changed = [...new Set([...Object.keys(mine), ...Object.keys(theirs)])].filter((path) => mine[path] !== theirs[path]).sort()
  if (!changed.length && !newer(info.version, live)) { console.log(`${info.name}: ${live} is up to date`); continue }

  const [major, minor, patch] = live.split('.').map(Number)
  const version = newer(info.version, live) ? info.version : `${major}.${minor}.${patch + 1}`
  console.log(`${info.name}: ${live} to ${version}\n  ${changed.join('\n  ')}`)
  if (dry) continue

  // Only here, not in the repo: npm keeps count of the versions.
  writeFileSync(file, `${JSON.stringify({ ...info, version }, null, 2)}\n`)
  run('npm publish --ignore-scripts', { cwd: dir, stdio: 'inherit' })

  const news = last && run(`git log ${last}..HEAD --format="- %s" -- ${dir}`)
  const install = tag === 'v' ? `npm install ${info.name}@${version}` : `npx -y ${info.name}@${version}`
  run(`gh release create ${tag}${version} --target ${run('git rev-parse HEAD')} --title "${title}${version}" --latest=${tag === 'v'} --notes-file -`, { input: `${news || `${title}${version}`}\n\n\`${install}\`\n`, stdio: ['pipe', 'inherit', 'inherit'] })
}
