/*
  Every sound is a short list of events. The page draws them and the browser plays them, so a picture
  always matches what you hear. Times are in seconds, pitch is in hertz, loud goes from 0 to 1.

  tone(at, long, pitch, loud)       pitch is one number, or a list of [share of the time, hertz]
  noise(at, long, low, high, loud)  a rush of air between two pitches
  Extras: wave (sine, triangle, sawtooth), ring (true fades like a bell), attack (seconds), mark (second color)
*/
const tone = (at, long, pitch, loud, more) => ({ at, long, loud, pitch: Array.isArray(pitch) ? pitch : [[0, pitch], [1, pitch]], ...more })
const noise = (at, long, low, high, loud, more) => ({ at, long, low, high, loud, noise: true, ...more })
const times = (n, make) => Array.from({ length: n }, (_, i) => make(i)).flat()

/* The same "random" numbers every time, so the server, the browser and the picture agree. */
export const seeded = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }

const chirp = (at, long, high, low, loud, more) => tone(at, long, times(9, (i) => [[i / 8, low + (high - low) * (1 - i / 8) ** 3]]), loud, { attack: 0.004, ring: true, ...more })
const strike = (at, loud) => [[110, 5, 0.75, true], [220, 3.4, 0.6], [264, 2.8, 0.65], [330, 1.8, 0.35], [440, 1.6, 0.6], [660, 0.9, 0.3], [880, 0.7, 0.25], [1330, 0.4, 0.18], [1870, 0.25, 0.14]].map(([hz, long, part, mark]) => tone(at, long, hz * 1.5, part * loud, { attack: 0.004, ring: true, mark })).concat(noise(at, 0.05, 1500, 7000, 0.4 * loud))
const tick = (at, loud) => [tone(at, 0.05, [[0, 1400], [1, 900]], loud, { attack: 0.002, ring: true, wave: 'triangle' }), noise(at, 0.02, 1800, 6000, loud * 0.5)]
const wheel = (at, loud) => [noise(at, 0.11, 90, 420, loud, { ring: true }), tone(at, 0.12, 190, loud * 0.6, { ring: true, attack: 0.003 }), noise(at, 0.05, 1800, 4800, loud * 0.35, { ring: true })]
export const crickets = (perMinute, long) => {
  const gap = 60 / perMinute
  return times(Math.floor(long / gap), (i) => times(3, (p) => tone(0.15 + i * gap + p * Math.min(0.045, gap / 5), Math.min(0.03, gap / 7), 4300, 0.42, { attack: 0.006, wave: 'triangle' })))
}

const fall = seeded(11)
const drops = times(90, () => { const at = 0.2 + fall() * 6.5, big = fall(); return big > 0.45 ? [noise(at, 0.05, 260 + fall() * 300, 1100 + fall() * 900, 0.25 + big * 0.45, { ring: true, mark: big > 0.8 })] : [noise(at, 0.03, 2200, 5200, 0.3, { ring: true })] })

export const sounds = {
  ice: { name: 'A crack in lake ice, heard from far away', length: 7, events: [
    noise(0.4, 0.02, 2500, 9000, 0.5), chirp(0.4, 0.55, 8200, 260, 0.9), chirp(0.98, 0.5, 6400, 230, 0.4), tone(0.5, 1.6, 62, 0.6, { ring: true }),
    chirp(2.3, 0.75, 9000, 190, 1, { mark: true }), chirp(3.02, 0.6, 7000, 200, 0.5), chirp(3.6, 0.5, 5200, 220, 0.25), tone(2.4, 2.4, 55, 0.7, { ring: true }),
    chirp(4.8, 0.35, 7400, 400, 0.45), chirp(5.1, 0.6, 8800, 210, 0.8), chirp(5.7, 0.5, 6000, 230, 0.35), tone(5.2, 1.6, 60, 0.5, { ring: true }) ] },
  'ice-near': { name: 'The crack, right beside you', length: 1.6, events: [noise(0.3, 0.05, 400, 9500, 1, { ring: true }), tone(0.3, 0.09, 180, 0.7, { ring: true })] },
  'ice-far': { name: 'The same crack from across the lake', length: 1.6, events: [chirp(0.3, 0.9, 9000, 190, 1)] },

  fridge: { name: 'A kitchen fridge starting and stopping', length: 8, events: [
    noise(0.4, 0.04, 200, 2600, 0.6), tone(0.45, 6.6, [[0, 96], [0.05, 120], [1, 120]], 0.95, { attack: 0.3, mark: true }), tone(0.5, 6.5, 60, 0.4, { attack: 0.3 }), tone(0.6, 6.4, 240, 0.4, { attack: 0.5 }), tone(0.7, 6.3, 360, 0.24, { attack: 0.6 }), tone(0.8, 6.2, 480, 0.12, { attack: 0.7 }),
    noise(0.6, 6.4, 500, 2400, 0.07, { attack: 0.8 }), ...times(4, (i) => noise(7.05 + i * 0.11, 0.06, 90, 700, 0.6 - i * 0.13, { ring: true })) ] },
  'fridge-120': { name: '120 hertz, the North American hum', length: 2.4, events: [tone(0.2, 2, 120, 0.9, { attack: 0.1 }), tone(0.2, 2, 240, 0.3, { attack: 0.1 })] },
  'fridge-100': { name: '100 hertz, the European hum', length: 2.4, events: [tone(0.2, 2, 100, 0.9, { attack: 0.1 }), tone(0.2, 2, 200, 0.3, { attack: 0.1 })] },

  foghorn: { name: 'A diaphone foghorn, with its grunt', length: 9, events: [
    tone(0.4, 2.7, 175, 0.85, { wave: 'sawtooth', attack: 0.12 }), tone(3.1, 0.6, [[0, 175], [0.25, 92], [1, 84]], 1, { wave: 'sawtooth', attack: 0.02, mark: true }), noise(0.4, 3.2, 200, 1600, 0.12, { attack: 0.2 }),
    tone(4.7, 2.4, 175, 0.2, { wave: 'sawtooth', attack: 0.4 }), tone(7.1, 0.6, [[0, 175], [0.25, 92], [1, 84]], 0.22, { wave: 'sawtooth', attack: 0.05 }), noise(0.1, 8.6, 300, 1500, 0.035, { attack: 1 }) ] },
  'foghorn-grunt': { name: 'Only the grunt', length: 1.4, events: [tone(0.3, 0.75, [[0, 175], [0.25, 92], [1, 84]], 1, { wave: 'sawtooth', attack: 0.02 })] },

  bell: { name: 'A church bell, struck twice', length: 10, events: [...strike(0.4, 1), ...strike(4.9, 0.85)] },
  'bell-hum': { name: 'Only the hum', length: 4, events: [tone(0.2, 3.6, 165, 0.9, { ring: true })] },
  'bell-third': { name: 'The prime and the minor third', length: 3.2, events: [tone(0.2, 2.8, 330, 0.7, { ring: true }), tone(0.2, 2.8, 396, 0.7, { ring: true, mark: true })] },
  'bell-all': { name: 'Everything together', length: 5, events: strike(0.2, 1) },

  blackbird: { name: 'A blackbird, two phrases', length: 7, events: [
    tone(0.3, 0.32, [[0, 1900], [0.4, 2250], [1, 2100]], 0.8), tone(0.68, 0.4, [[0, 2100], [0.3, 1650], [1, 1750]], 0.85), tone(1.14, 0.3, [[0, 2300], [0.5, 2650], [1, 2050]], 0.75), tone(1.5, 0.44, [[0, 1700], [0.6, 1950], [1, 1500]], 0.8),
    ...times(7, (i) => tone(2.05 + i * 0.075, 0.06, [[0, 5200 + (i % 3) * 700], [0.5, 7400], [1, 4600 + (i % 2) * 900]], 0.28, { mark: true })),
    tone(3.7, 0.36, [[0, 2050], [0.5, 1800], [1, 2350]], 0.8), tone(4.14, 0.24, [[0, 2500], [1, 2100]], 0.75), tone(4.44, 0.5, [[0, 1600], [0.3, 1850], [0.6, 1700], [1, 1950]], 0.85), tone(5.0, 0.3, [[0, 2200], [1, 1750]], 0.75),
    ...times(9, (i) => tone(5.42 + i * 0.068, 0.055, [[0, 6100 - (i % 3) * 600], [0.5, 4500], [1, 7200 - (i % 2) * 1000]], 0.26, { mark: true })) ] },
  'bird-park': { name: 'A phrase as it is sung in a forest', length: 1.8, events: [tone(0.2, 0.4, [[0, 1700], [0.5, 1950], [1, 1500]], 0.8), tone(0.7, 0.4, [[0, 1900], [0.4, 1500], [1, 1650]], 0.8), tone(1.2, 0.3, [[0, 1500], [1, 1850]], 0.8)] },
  'bird-street': { name: 'The same phrase beside a busy road', length: 1.8, events: [noise(0, 1.8, 80, 900, 0.22, { attack: 0.3 }), tone(0.2, 0.3, [[0, 2500], [0.5, 2850], [1, 2300]], 0.9, { mark: true }), tone(0.6, 0.3, [[0, 2800], [0.4, 2300], [1, 2500]], 0.9, { mark: true }), tone(1, 0.24, [[0, 2300], [1, 2750]], 0.9, { mark: true })] },

  crossing: { name: 'A street crossing, waiting and then walking', length: 8, events: [...times(4, (i) => tick(0.4 + i, 0.6)), tone(4.2, 0.2, [[0, 2600], [1, 500]], 0.8, { ring: true, attack: 0.004, mark: true }), ...times(27, (i) => tick(4.45 + i * 0.125, 0.75))] },
  'crossing-wait': { name: 'Wait: one tick a second', length: 3.4, events: times(3, (i) => tick(0.3 + i, 0.6)) },
  'crossing-walk': { name: 'Walk: eight ticks a second', length: 2.4, events: times(16, (i) => tick(0.2 + i * 0.125, 0.75)) },

  train: { name: 'Carriages crossing rail joints', length: 7, events: [noise(0, 7, 90, 700, 0.12, { attack: 0.6 }), ...times(6, (i) => { const at = 0.4 + i * 1.08; return [...wheel(at, 0.85), ...wheel(at + 0.13, 0.95), ...wheel(at + 0.42, 0.8), ...wheel(at + 0.55, 0.9)] })] },
  'train-welded': { name: 'The same carriages on welded rail', length: 3, events: [noise(0, 3, 90, 700, 0.24, { attack: 0.4 }), noise(0, 3, 900, 2800, 0.09, { attack: 0.4 })] },

  kettle: { name: 'A kettle, from first steam to full whistle', length: 9, events: [noise(0.1, 8.7, 300, 2600, 0.24, { attack: 4 }), tone(3, 5.8, [[0, 1150], [0.25, 1500], [0.55, 2150], [1, 2400]], 0.75, { attack: 2.6, mark: true }), tone(4.2, 4.6, [[0, 2700], [0.4, 4300], [1, 4800]], 0.24, { attack: 2.4 }), noise(4, 4.8, 3500, 9000, 0.1, { attack: 2 })] },
  'kettle-early': { name: 'Early on, a rush with a note inside', length: 2.6, events: [noise(0.1, 2.4, 500, 2600, 0.25, { attack: 0.4 }), tone(0.4, 2, [[0, 1150], [1, 1220]], 0.25, { attack: 0.6 })] },

  modem: { name: 'A modem calling another modem', length: 10, events: [
    tone(0.2, 1.1, 350, 0.45), tone(0.2, 1.1, 440, 0.45), ...[[770, 1336], [697, 1209], [852, 1477], [697, 1336], [941, 1336], [770, 1209], [852, 1336]].flatMap(([low, high], i) => [tone(1.5 + i * 0.13, 0.08, low, 0.45), tone(1.5 + i * 0.13, 0.08, high, 0.45)]),
    tone(3, 1.3, 2100, 0.6, { mark: true }), tone(4.4, 0.3, 1200, 0.5), tone(4.4, 0.3, 2400, 0.4), tone(4.75, 0.22, 600, 0.5), tone(4.75, 0.22, 3000, 0.3), ...times(6, (i) => tone(5.05 + i * 0.09, 0.07, i % 2 ? 1800 : 980, 0.5)),
    noise(5.65, 0.7, 900, 1500, 0.4), noise(6.4, 0.5, 2000, 2800, 0.4), tone(6.95, 0.5, [[0, 420], [1, 330]], 0.6, { ring: true, mark: true }), tone(7.35, 0.5, [[0, 420], [1, 330]], 0.5, { ring: true, mark: true }), noise(7.8, 2, 300, 3400, 0.42, { attack: 0.05 }) ] },
  'modem-dial': { name: 'Dial tone: 350 and 440 hertz', length: 1.8, events: [tone(0.2, 1.4, 350, 0.5), tone(0.2, 1.4, 440, 0.5)] },
  'modem-answer': { name: 'The answer tone: 2,100 hertz', length: 1.8, events: [tone(0.2, 0.45, 2100, 0.6), tone(0.66, 0.45, 2100, 0.6), tone(1.12, 0.45, 2100, 0.6)] },

  rain: { name: 'Rain on a tent', length: 7, events: [noise(0, 7, 900, 9500, 0.13, { attack: 0.8 }), noise(0, 7, 200, 700, 0.07, { attack: 0.8 }), ...drops] },
  drop: { name: 'One drop into still water', length: 1.2, events: [noise(0.2, 0.01, 2000, 7000, 0.15), tone(0.24, 0.16, [[0, 1500], [0.4, 1750], [1, 2700]], 0.7, { attack: 0.004, ring: true })] },

  snow: { name: 'Five steps in deep, cold snow', length: 7, events: times(5, (i) => { const r = seeded(31 + i); return times(16, (k) => noise(0.5 + i * 1.25 + k * 0.018 + r() * 0.02, 0.035, 700 + r() * 900, 2200 + r() * 2600, 0.12 + 0.4 * Math.sin((k / 15) * Math.PI), { ring: true, mark: i === 2 })) }) },
  'snow-clap': { name: 'A clap in an empty street', length: 1.8, events: [noise(0.2, 0.05, 500, 5000, 0.9, { ring: true }), ...times(7, (i) => noise(0.32 + i * 0.13, 0.12, 400, 3600 - i * 350, 0.4 * 0.72 ** i, { ring: true }))] },
  'snow-clap-after': { name: 'The same clap after 10 centimeters of snow', length: 1.8, events: [noise(0.2, 0.05, 400, 3400, 0.7, { ring: true }), noise(0.33, 0.1, 300, 900, 0.07, { ring: true })] },

  cricket: { name: 'A snowy tree cricket at 68 °F', length: 6, events: crickets(120, 5.8) },
}
