import { Icon } from './icons'
import { sounds } from '@/data/sounds'
import { topicOf } from '@/data/site'
import { drawingOf } from '@/lib/draw'

/* The picture of a sound. It fills its box. */
export function Picture({ sound }) {
  const { width, height, tone, toneMark, noise, noiseMark } = drawingOf(sounds[sound])
  return (
    <svg className="picture" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true">
      {noise && <path className="air" d={noise} />}
      {noiseMark && <path className="air mark" d={noiseMark} />}
      {tone && <path d={tone} />}
      {toneMark && <path className="mark" d={toneMark} />}
    </svg>
  )
}

/* The picture with a play button. Give it a height. */
export function Sound({ sound, topic, className = '', size = '' }) {
  const { name, length } = sounds[sound]
  return (
    <figure className={`sound ground-${topicOf(topic)?.ground ?? topic} ${className}`} data-sound={sound}>
      <Picture sound={sound} />
      <i className="hand" />
      <button className={`btn icon playbtn ${size}`} type="button" aria-pressed="false" aria-label={`Play: ${name}`} data-play><Icon name="play" solid /><Icon name="stop" solid /></button>
      <figcaption className="sr-only">{name}, {length} seconds</figcaption>
    </figure>
  )
}

/* Inside an article: the picture, with its name beside it */
export function Clip({ sound, topic }) {
  return (
    <div className="clip">
      <Sound sound={sound} topic={topic} className="h-24" size="sm" />
      <p>{sounds[sound].name}</p>
    </div>
  )
}
