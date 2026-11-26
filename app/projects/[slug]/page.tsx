import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Panel from '@/components/Panel'
import { Art } from '@/components/Art'
import MediaReel from '@/components/MediaReel'
import { getProject, getProjects } from '@/lib/projects'
import { renderMarkdown } from '@/lib/markdown'
import { isDev, listReel } from '@/lib/media'

export const dynamicParams = false

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug)
  if (!p) return {}
  const img = p.cover?.kind === 'image' ? p.cover.src : undefined
  return { title: p.title, description: p.summary, openGraph: { title: p.title, description: p.summary, ...(img ? { images: [img] } : {}) } }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const all = getProjects()
  const idx = all.findIndex((p) => p.slug === slug)
  const prev = all[idx - 1]
  const next = all[idx + 1]
  const { html } = await renderMarkdown(project.body, slug)
  const reel = listReel(slug)

  return (
    <div className="comic">
      {/* photos and videos, played one after another */}
      <Panel
        className="c3"
        caption={project.result}
        capPos="tr"
        style={{ minHeight: 'clamp(240px, 42vw, 460px)' }}
        fill={reel.length ? <MediaReel items={reel} title={project.title} /> : <Art glyph={project.glyph ?? project.title.slice(0, 2)} i={idx} hint={isDev ? `drop photos/videos in public/media/${slug}/ (01-….mp4, 02-….jpg, …)` : undefined} />}
      />

      <Panel className="c3">
        <article className="article">
          <p className="crumb">
            <Link href={`/projects/#${slug}`}>← all projects</Link>
          </p>
          <h1>{project.title}</h1>
          <p className="lede">{project.summary}</p>
          <div className="facts">
            {project.role && (
              <span className="sketch-box sketch">
                <b>MY ROLE</b>
                {project.role}
              </span>
            )}
            {project.where && (
              <span className="sketch-box sketch">
                <b>WHERE</b>
                {project.where}
                {project.advisor && <> · {project.advisor}</>}
              </span>
            )}
            {project.when && (
              <span className="sketch-box sketch">
                <b>WHEN</b>
                {project.when}
              </span>
            )}
            {project.stack.length > 0 && (
              <span className="sketch-box sketch">
                <b>STACK</b>
                {project.stack.join(', ')}
              </span>
            )}
            {project.links.length > 0 && (
              <span className="sketch-box sketch wide">
                <b>LINKS</b>
                {project.links.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && ' · '}
                    <a href={l.href} target="_blank" rel="noopener">
                      {l.label} ↗
                    </a>
                  </span>
                ))}
              </span>
            )}
          </div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
          <div className="btn-row" style={{ justifyContent: 'space-between', marginTop: 34 }}>
            {prev ? (
              <Link className="btn" href={`/projects/${prev.slug}/`}>
                ← {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link className="btn" href={`/projects/${next.slug}/`}>
                {next.title} →
              </Link>
            )}
          </div>
        </article>
      </Panel>
    </div>
  )
}
