/*
  Heddle, a small language for woven cloth. This file is the whole language: it reads the text,
  finds mistakes, and draws the cloth. It runs while the site is built and again in the browser.

  weave(text)               the cloth as numbers, or a list of problems
  clothSvg(cloth, options)  a picture of the cloth
  draftSvg(cloth)           the drawing a weaver works from
  upgrade(text)             version 2 text in, version 3 text out
*/

/* The first three follow the theme of the page. The others are always the same color. */
export const yarns = {
  main: 'var(--ui-primary)', metal: 'var(--ui-accent)', deep: 'var(--ui-secondary)',
  white: '#f3f0ea', black: '#211f24', indigo: '#2c3f78', madder: '#a53a30', weld: '#d8ae36', moss: '#66763d', walnut: '#63473a',
}
export const weaves = {
  plain: { thread: [1, 2], tie: [[1], [2]], tread: [1, 2] },
  twill: { thread: [1, 2, 3, 4], tie: [[1, 2], [2, 3], [3, 4], [4, 1]], tread: [1, 2, 3, 4] },
  basket: { thread: [1, 1, 2, 2], tie: [[1], [2]], tread: [1, 1, 2, 2] },
  satin: { thread: [1, 2, 3, 4, 5], tie: [[2, 3, 4, 5], [1, 3, 4, 5], [1, 2, 4, 5], [1, 2, 3, 5], [1, 2, 3, 4]], tread: [1, 3, 5, 2, 4] },
}
export const words = ['use', 'yarn', 'warp', 'weft', 'thread', 'tie', 'tread', 'sett']
const longest = 1024, biggest = 40000

const steps = (a, b) => {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) row = row.reduce((next, _, j) => [...next, j ? Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])) : i], [])
  return row.at(-1)
}
/* The nearest word, if it is near enough to be a slip of the finger. */
export const nearest = (word, list) => list.map((one) => [[...word.toLowerCase()].sort().join() === [...one].sort().join() ? 1 : steps(word.toLowerCase(), one), one]).sort((a, b) => a[0] - b[0]).find(([far]) => far <= Math.max(1, Math.floor(word.length / 3)))?.[1]
const maybe = (word, list) => { const near = nearest(word, list); return near ? `Did you mean ${near}?` : `Use one of these: ${list.join(', ')}.` }

const divide = (a, b) => (b ? divide(b, a % b) : a)
const both = (a, b) => (a * b) / divide(a, b)

/* 1 2 3, 1..8, (1 2)*4: reads a row of values. single() turns one word into a value. */
const rowOf = (tokens, single, stop) => {
  const read = (inside) => {
    const row = []
    while (tokens.length) {
      const token = tokens.shift()
      let part
      if (token === ')') { if (inside) return row; stop('bracket', 'There is a ) without a (.', 'Remove it, or add ( where the group starts.') }
      if (token === '(') { part = read(true) }
      else if (/^\*/.test(token)) stop('number', `${token} has nothing in front of it to repeat.`, 'Write the value first, like white*8.')
      else part = single(token)
      if (/^\*/.test(tokens[0] ?? '')) {
        const times = Number(tokens.shift().slice(1))
        if (!times) stop('number', 'A repeat needs a number above 0.', 'Write how many times after the star, like white*8.')
        if (part.length * times > longest) stop('too-big', `This row is longer than ${longest} threads.`, 'Write one repeat only. Cloth repeats by itself.')
        part = Array.from({ length: times }, () => part).flat()
      }
      row.push(...part)
      if (row.length > longest) stop('too-big', `This row is longer than ${longest} threads.`, 'Write one repeat only. Cloth repeats by itself.')
    }
    if (inside) stop('bracket', 'A ( is never closed.', 'Add ) where the group ends.')
    return row
  }
  return read(false)
}

export const weave = (text) => {
  const problems = []
  const own = {}
  const found = {}
  const lines = text.split('\n').map((line, i) => ({ line: i + 1, tokens: line.replace(/\/\/.*$/, '').match(/[()]|\*\s*\d*|\d+\.\.\d+|\d+(?:\+\d+)+|[\w#.+-]+|\S/g)?.map((one) => one.replace(/\s/g, '')) ?? [] })).filter(({ tokens }) => tokens.length)

  const reader = {
    use: (tokens, stop) => {
      const [name] = tokens
      if (!Object.hasOwn(weaves, name)) stop('unknown-weave', `There is no weave called ${name}.`, maybe(name, Object.keys(weaves)))
      return name
    },
    yarn: ([name, color], stop) => {
      if (!/^[a-z][\w-]*$/i.test(name)) stop('unknown-yarn', `${name} cannot be a yarn name.`, 'Start with a letter, then use letters, numbers or -.')
      if (!/^#([\da-f]{3}|[\da-f]{6})$/i.test(color ?? '')) stop('number', `${name} needs a color.`, 'Write it like #2c3f78.')
      own[name] = color
      return name
    },
    sett: ([value], stop) => { if (!/^\d+$/.test(value) || !Number(value) || value > 200) stop('number', 'sett needs a number from 1 to 200.', 'It is how many threads lie side by side in one inch.'); return Number(value) },
    colors: (tokens, stop) => rowOf(tokens, (name) => {
      if (!Object.hasOwn(own, name) && !Object.hasOwn(yarns, name)) stop('unknown-yarn', `There is no yarn called ${name}.`, maybe(name, [...Object.keys(own), ...Object.keys(yarns)]))
      return [name]
    }, stop),
    numbers: (tokens, stop) => rowOf(tokens, (token) => {
      const [, from, to] = token.match(/^(\d+)\.\.(\d+)$/) ?? []
      if (from) {
        const [a, b] = [Number(from), Number(to)]
        if (!a || !b || Math.max(a, b) > 32) stop('number', `${token} is outside 1 to 32.`, 'Heddle looms have up to 32 shafts and treadles.')
        return Array.from({ length: Math.abs(b - a) + 1 }, (_, i) => a + (b > a ? i : -i))
      }
      if (!/^\d+$/.test(token) || !Number(token) || Number(token) > 32) stop('number', `${token} should be a number from 1 to 32.`, 'Heddle looms have up to 32 shafts and treadles.')
      return [Number(token)]
    }, stop),
    ties: (tokens, stop) => tokens.map((token) => {
      const shafts = token.split('+').map(Number)
      if (!/^\d+(\+\d+)*$/.test(token) || shafts.some((one) => !one || one > 32)) stop('number', `${token} should be shaft numbers joined with +.`, 'Write 1+2 for a treadle that lifts shafts 1 and 2.')
      return [...new Set(shafts)]
    }),
  }
  const kinds = { warp: 'colors', weft: 'colors', thread: 'numbers', tread: 'numbers', tie: 'ties' }

  /* Yarns first, so a yarn can be used above the line that names it. */
  for (const { line, tokens } of [...lines.filter(({ tokens }) => tokens[0] === 'yarn'), ...lines.filter(({ tokens }) => tokens[0] !== 'yarn')]) {
    const [word, ...rest] = tokens
    const stop = (code, message, help) => { throw { code, line, message, help } }
    try {
      if (!words.includes(word)) stop('unknown-word', `${word} is not a Heddle word.`, maybe(word, words))
      if (word !== 'yarn' && found[word]) stop('twice', `${word} is already on line ${found[word].line}.`, 'Keep one of them.')
      if (!rest.length) stop('empty', `${word} has nothing after it.`, 'Add a value, or remove the line.')
      const value = reader[kinds[word] ?? word](rest, stop)
      if (word !== 'yarn') found[word] = { line, value }
    } catch (problem) {
      if (!problem.code) throw problem
      problems.push(problem)
      if (word !== 'yarn' && words.includes(word)) found[word] ??= { line, value: undefined }
    }
  }
  problems.sort((a, b) => a.line - b.line)
  if (problems.length) return { ok: false, problems, warnings: [] }

  const base = weaves[found.use?.value ?? 'plain']
  const get = (word, other) => found[word]?.value ?? other
  const [warp, weft, thread, tie, tread, sett] = [get('warp', ['white']), get('weft', ['main']), get('thread', base.thread), get('tie', base.tie), get('tread', base.tread), get('sett', 24)]
  const shafts = Math.max(...thread)
  const treadle = tread.find((one) => one > tie.length)
  if (treadle) problems.push({ code: 'no-treadle', line: found.tread?.line ?? found.tie?.line ?? 1, message: `Treadle ${treadle} is not tied to anything.`, help: `tie has ${tie.length} ${tie.length === 1 ? 'treadle' : 'treadles'}. Add another group to it.` })
  const shaft = tie.flat().find((one) => one > shafts)
  if (shaft) problems.push({ code: 'no-shaft', line: found.tie?.line ?? found.thread?.line ?? 1, message: `Shaft ${shaft} has no threads on it.`, help: `thread uses shafts 1 to ${shafts}. Put a thread on ${shaft}, or take it out of tie.` })
  const wide = both(warp.length, thread.length), tall = both(weft.length, tread.length)
  if (wide * tall > biggest) problems.push({ code: 'too-big', line: found.warp?.line ?? found.weft?.line ?? 1, message: `One repeat is ${wide} by ${tall} threads.`, help: 'Make the color row and the thread row the same length, or let one divide the other.' })
  if (problems.length) return { ok: false, problems, warnings: [] }

  const up = (end, pick) => tie[tread[pick % tread.length] - 1].includes(thread[end % thread.length])
  /* How far one thread runs without being caught. Counted around the edge, because cloth repeats. */
  const run = (length, free) => {
    const caught = Array.from({ length }, (_, i) => i).filter((i) => !free(i))
    return caught.length ? Math.max(...caught.map((at, i) => (i + 1 < caught.length ? caught[i + 1] : caught[0] + length) - at - 1)) : Infinity
  }
  const ends = thread.map((_, end) => Math.max(run(tread.length, (pick) => up(end, pick)), run(tread.length, (pick) => !up(end, pick))))
  const picks = tread.map((_, pick) => Math.max(run(thread.length, (end) => up(end, pick)), run(thread.length, (end) => !up(end, pick))))
  const loose = ends.indexOf(Infinity), slack = picks.indexOf(Infinity)
  const float = Math.max(...ends, ...picks)
  const warnings = []
  if (loose >= 0 || slack >= 0) warnings.push({ code: 'loose-thread', line: found.tie?.line ?? found.thread?.line ?? 1, message: loose >= 0 ? `Lengthwise thread ${loose + 1} is never woven in.` : `Crosswise thread ${slack + 1} is never woven in.`, help: 'It would fall out of the cloth. Every shaft must be lifted at least once and stay down at least once.' })
  else if (float > 7) warnings.push({ code: 'long-float', line: found.tie?.line ?? found.thread?.line ?? 1, message: `The longest float is ${float} threads.`, help: 'It may catch on buttons and rings.' })
  return { ok: true, problems, warnings, warp, weft, thread, tie, tread, sett, yarns: { ...yarns, ...own }, shafts, repeat: { wide, tall }, float, up }
}

/* One repeat as SVG shapes, 10 units for each thread. */
export const tileOf = ({ warp, weft, yarns, repeat: { wide, tall }, up }) => {
  const paths = {}
  const add = (color, d) => { paths[color] = (paths[color] ?? '') + d }
  let gaps = ''
  for (let pick = 0; pick < tall; pick++) add(`a${weft[pick % weft.length]}`, `M0 ${pick * 10 + 1}h${wide * 10}v8h-${wide * 10}z`)
  for (let end = 0; end < wide; end++) {
    for (let pick = 0; pick < tall; pick++) {
      if (!up(end, pick)) continue
      const from = pick
      while (pick + 1 < tall && up(end, pick + 1)) pick++
      const long = (pick - from + 1) * 10
      gaps += `M${end * 10} ${from * 10}h10v${long}h-10z`
      add(`b${warp[end % warp.length]}`, `M${end * 10 + 1} ${from * 10}h8v${long}h-8z`)
    }
  }
  const draw = (letter) => Object.entries(paths).filter(([key]) => key[0] === letter).map(([key, d]) => `<path style="fill:${yarns[key.slice(1)]}" d="${d}"/>`).join('')
  return { width: wide * 10, height: tall * 10, inside: `<rect class="gap" width="${wide * 10}" height="${tall * 10}"/>${draw('a')}<path class="gap" d="${gaps}"/>${draw('b')}` }
}
/* size is how many pixels wide one thread is. id must be different for every picture on a page. */
export const clothSvg = (cloth, { id = 'cloth', size = 8 } = {}) => {
  const { width, height, inside } = tileOf(cloth)
  return `<svg class="cloth-svg" width="100%" height="100%" role="img" aria-label="Woven cloth. The pattern repeats every ${cloth.repeat.wide} by ${cloth.repeat.tall} threads."><defs><pattern id="${id}" width="${width}" height="${height}" patternUnits="userSpaceOnUse" patternTransform="scale(${size / 10})">${inside}</pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg>`
}

/* Threading on top, tie-up in the corner, treadling at the side, cloth in the middle. */
export const draftSvg = ({ warp, weft, thread, tie, tread, yarns, shafts, repeat, up }) => {
  const wide = Math.min(32, Math.max(16, repeat.wide)), tall = Math.min(32, Math.max(16, repeat.tall))
  const box = 10, gap = 8
  const [left, top] = [wide * box + gap, shafts * box + gap]
  const grid = (x, y, w, h) => `<path class="grid" d="${Array.from({ length: w + 1 }, (_, i) => `M${x + i * box} ${y}v${h * box}`).join('')}${Array.from({ length: h + 1 }, (_, i) => `M${x} ${y + i * box}h${w * box}`).join('')}"/>`
  const cells = (list) => `<path class="mark" d="${list.map(([x, y]) => `M${x + 1} ${y + 1}h8v8h-8z`).join('')}"/>`
  const row = (n) => Array.from({ length: n }, (_, i) => i)
  const color = (x, y, w, h, yarn) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${yarns[yarn]}"/>`
  const width = left + tie.length * box + gap + 6, height = top + tall * box
  return `<svg class="draft-svg" viewBox="-1 -15 ${width + 2} ${height + 16}" role="img" aria-label="Draft: threading on top, tie-up in the corner, treadling on the right and the cloth in the middle.">
${row(wide).map((end) => color(end * box + 1, -14, 8, 6, warp[end % warp.length])).join('')}${row(tall).map((pick) => color(left + tie.length * box + gap, top + pick * box + 1, 6, 8, weft[pick % weft.length])).join('')}
${cells(row(wide).map((end) => [end * box, (shafts - thread[end % thread.length]) * box]))}${grid(0, 0, wide, shafts)}
${cells(tie.flatMap((lift, i) => lift.map((shaft) => [left + i * box, (shafts - shaft) * box])))}${grid(left, 0, tie.length, shafts)}
${cells(row(tall).map((pick) => [left + (tread[pick % tread.length] - 1) * box, top + pick * box]))}${grid(left, top, tie.length, tall)}
${row(tall).map((pick) => {
    const line = row(wide).map((end) => (up(end, pick) ? warp[end % warp.length] : weft[pick % weft.length]))
    return line.map((yarn, end) => (yarn === line[end - 1] ? '' : color(end * box, top + pick * box, (line.slice(end).findIndex((one) => one !== yarn) + 1 || wide - end + 1) * box - box, box, yarn))).join('')
  }).join('')}${grid(0, top, wide, tall)}
</svg>`
}

const renamed = { navy: 'indigo', red: 'madder', gold: 'weld', green: 'moss', brown: 'walnut' }
export const upgrade = (text) => text.split('\n').map((line) => {
  const [, space, word, rest] = line.match(/^(\s*)(\w+)\s*:\s*(.*)$/) ?? []
  if (/^\s*#/.test(line)) return line.replace(/#\s*/, '// ')
  const color = line.match(/^\s*color\s+([\w-]+)\s*=\s*(#[\da-f]{3,6})\s*$/i)
  if (color) return `yarn ${renamed[color[1]] ?? color[1]} ${color[2]}`
  if (!word) return line
  const list = rest.split(/\s*,\s*|\s+(?!x\d)/).filter(Boolean)
  const colors = () => list.map((one) => one.replace(/^([\w-]+)(?:\s*x(\d+))?$/, (_, name, times) => `${renamed[name] ?? name}${times ? `*${times}` : ''}`)).join(' ')
  const now = { warp: () => `warp ${colors()}`, weft: () => `weft ${colors()}`, shafts: () => `thread ${list.join(' ')}`, tieup: () => `tie ${list.map((one) => [...one].join('+')).join(' ')}`, picks: () => `tread ${list.join(' ')}`, density: () => `sett ${rest}` }[word]
  return now ? space + now() : line
}).join('\n')
