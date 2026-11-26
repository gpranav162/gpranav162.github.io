import { findMedia, isDev } from '@/lib/media'
import AutoVideo from './AutoVideo'

const PAIRS: [string, string][] = [
  ['var(--sv-magenta)', 'var(--sv-blue)'],
  ['var(--sv-blue)', 'var(--sv-purple)'],
  ['var(--sv-purple)', 'var(--sv-cyan)'],
  ['var(--sv-red)', 'var(--sv-blue)'],
  ['var(--sv-cyan)', 'var(--sv-magenta)'],
  ['var(--sv-purple)', 'var(--sv-red)'],
]
const SPOTS = ['35% 40%', '62% 35%', '45% 60%', '30% 30%', '60% 55%', '50% 40%']

/** Comic placeholder: coloured speed lines + halftone + a big glyph. */
export function Art({ glyph, i = 0, hint }: { glyph: string; i?: number; hint?: string }) {
  const [c1, c2] = PAIRS[i % PAIRS.length]
  const [x, y] = SPOTS[i % SPOTS.length].split(' ')
  return (
    <div className="art" style={{ ['--c1' as string]: c1, ['--c2' as string]: c2, ['--x' as string]: x, ['--y' as string]: y }} aria-hidden="true">
      <span className="art-glyph">{glyph}</span>
      {isDev && hint && <span className="art-hint">{hint}</span>}
    </div>
  )
}

/**
 * A photo/video from public/media/<folder>/<name>.<ext> with the colour-halftone treatment,
 * or the comic placeholder until that file exists.
 */
export function Photo({ folder, name, glyph, i = 0, alt = '' }: { folder: string; name: string; glyph: string; i?: number; alt?: string }) {
  const m = findMedia(folder, name)
  if (m?.kind === 'image')
    return (
      <div className="fill-abs ht">
        <img src={m.src} alt={alt} loading="lazy" decoding="async" />
      </div>
    )
  if (m?.kind === 'video')
    return (
      <div className="fill-abs ht">
        <AutoVideo src={m.src} label={alt} />
      </div>
    )
  return <Art glyph={glyph} i={i} hint={`media/${folder}/${name}.jpg`} />
}
