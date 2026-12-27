/* Plays the events of a sound with the Web Audio API. There are no audio files. */
import { sounds } from '../data/sounds.js'

let audio, air, now
const loudest = 0.32
const start = () => {
  audio ??= new AudioContext()
  if (!air) {
    air = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate)
    const data = air.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  }
  return audio.resume()
}
const plan = (event, begin, out) => {
  const from = begin + event.at, to = from + event.long
  const volume = audio.createGain()
  const top = Math.max(0.0002, event.loud * (event.noise ? 0.7 : event.wave === 'sawtooth' ? 0.5 : 0.8))
  const attack = Math.min(event.attack ?? 0.02, event.long * 0.9)
  volume.gain.setValueAtTime(0.0001, from)
  volume.gain.linearRampToValueAtTime(top, from + attack)
  if (event.ring) volume.gain.exponentialRampToValueAtTime(0.0001, to)
  else { volume.gain.setValueAtTime(top, Math.max(from + attack, to - 0.05)); volume.gain.linearRampToValueAtTime(0.0001, to) }
  let source
  if (event.noise) {
    source = new AudioBufferSourceNode(audio, { buffer: air, loop: true })
    const [floor, roof] = [new BiquadFilterNode(audio, { type: 'highpass', frequency: event.low }), new BiquadFilterNode(audio, { type: 'lowpass', frequency: event.high })]
    source.connect(floor).connect(roof).connect(volume)
    source.start(from, (event.at * 7) % 1.5)
  } else {
    source = new OscillatorNode(audio, { type: event.wave ?? 'sine', frequency: event.pitch[0][1] })
    source.frequency.setValueAtTime(event.pitch[0][1], from)
    for (const [share, hertz] of event.pitch.slice(1)) source.frequency.exponentialRampToValueAtTime(hertz, from + share * event.long)
    source.connect(volume)
    source.start(from)
  }
  source.stop(to + 0.02)
  volume.connect(out)
}

export const stop = () => {
  if (!now) return
  const { out, done, timer } = now
  now = undefined
  cancelAnimationFrame(timer)
  out.gain.setTargetAtTime(0, audio.currentTime, 0.02)
  setTimeout(() => out.disconnect(), 200)
  done()
}
/* step gets the share that has played, from 0 to 1. done runs at the end, or when another sound starts. */
export const play = async (sound, { step, done }) => {
  stop()
  const { events, length } = typeof sound === 'string' ? sounds[sound] : sound
  const out = new GainNode(audio ?? new AudioContext(), { gain: loudest })
  audio ??= out.context
  await start()
  const calm = new DynamicsCompressorNode(audio, { threshold: -12 })
  out.connect(calm).connect(audio.destination)
  const begin = audio.currentTime + 0.06
  for (const event of events) plan(event, begin, out)
  const mine = { out, done }
  now = mine
  const tick = () => {
    if (now !== mine) return
    const share = (audio.currentTime - begin) / length
    if (share >= 1) return stop()
    step(Math.max(0, share))
    mine.timer = requestAnimationFrame(tick)
  }
  tick()
}
