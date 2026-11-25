import type { Project } from '@/lib/projects'
import { isDev } from '@/lib/media'
import AutoVideo from './AutoVideo'

// Shows public/media/<slug>/cover.* if it exists, otherwise a clean "plate" with the project glyph.
export default function Cover({ project, index }: { project: Project; index?: number }) {
  const c = project.cover
  if (c?.kind === 'video') return <AutoVideo src={c.src} poster={project.coverPoster} label={project.title} />
  if (c?.kind === 'image') return <img src={c.src} alt={project.title} loading="lazy" decoding="async" />
  if (c?.kind === 'youtube')
    return (
      <div className="embed" style={{ border: 0, borderRadius: 0, height: '100%' }}>
        <iframe src={c.src} title={project.title} loading="lazy" allowFullScreen />
      </div>
    )
  return (
    <div className="plate" aria-hidden="true">
      <span className="plate-corner tl">{index !== undefined ? `FIG. ${String(index).padStart(2, '0')}` : project.slug}</span>
      <span className="plate-glyph">{project.glyph ?? project.title.slice(0, 2)}</span>
      <span className="plate-corner br">{isDev ? `drop media/${project.slug}/cover.mp4` : project.where?.split(',')[0]}</span>
    </div>
  )
}
