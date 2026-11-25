import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Cover from '@/components/Cover'
import { External } from '@/components/Icons'
import { getProject, getProjects } from '@/lib/projects'
import { renderMarkdown } from '@/lib/markdown'
import { captionFromName, listMedia } from '@/lib/media'

export const dynamicParams = false

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug)
  if (!p) return {}
  const img = p.cover?.kind === 'image' ? p.cover.src : p.coverPoster
  return {
    title: p.title,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary, ...(img ? { images: [img] } : {}) },
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const all = getProjects()
  const idx = all.findIndex((p) => p.slug === slug)
  const prev = all[idx - 1]
  const next = all[idx + 1]

  const { html, used, figures } = await renderMarkdown(project.body, slug)

  // Anything in the media folder that the text didn't reference goes into a gallery at the end.
  const extras = listMedia(slug).filter((m) => {
    const n = m.name.toLowerCase()
    return n !== 'cover' && !n.endsWith('-poster') && !used.has(n)
  })

  const hasCover = Boolean(project.cover)

  return (
    <article className="wrap">
      <div className="crumbs">
        <Link href="/projects/">work</Link> / {slug}
      </div>
      <header className="project-head">
        <h1>{project.title}</h1>
        <p className="lede">{project.summary}</p>
      </header>

      <section className="tldr" aria-label="Summary">
        <div className="tldr-title">
          <span>TL;DR</span>
          {project.result && <span className="chip chip-accent">{project.result}</span>}
        </div>
        <dl>
          {project.role && (
            <>
              <dt>My role</dt>
              <dd>{project.role}</dd>
            </>
          )}
          {project.where && (
            <>
              <dt>Where</dt>
              <dd>
                {project.where}
                {project.advisor && <> · advised by {project.advisor}</>}
              </dd>
            </>
          )}
          {project.when && (
            <>
              <dt>When</dt>
              <dd>{project.when}</dd>
            </>
          )}
          {project.stack.length > 0 && (
            <>
              <dt>Stack</dt>
              <dd className="chips">
                {project.stack.map((s) => (
                  <span className="chip" key={s}>
                    {s}
                  </span>
                ))}
              </dd>
            </>
          )}
          {project.links.length > 0 && (
            <>
              <dt>Links</dt>
              <dd className="chips">
                {project.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener" className="btn" style={{ padding: '5px 10px', fontSize: '0.85rem' }}>
                    {l.label} <External size={13} />
                  </a>
                ))}
              </dd>
            </>
          )}
        </dl>
      </section>

      {hasCover && (
        <figure className="cover">
          <div className="media">
            <Cover project={project} />
          </div>
        </figure>
      )}

      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />

      {extras.length > 0 && (
        <section className="prose" aria-label="More photos and videos">
          <h2>More from the build</h2>
          <div className="gallery">
            {extras.map((m, i) => (
              <figure key={m.file}>
                {m.kind === 'video' ? (
                  <video src={m.src} muted loop playsInline controls preload="metadata" />
                ) : m.kind === 'youtube' ? (
                  <div className="embed">
                    <iframe src={m.src} title={captionFromName(m.name)} loading="lazy" allowFullScreen />
                  </div>
                ) : (
                  <img src={m.src} alt={captionFromName(m.name)} loading="lazy" decoding="async" />
                )}
                <figcaption>
                  <span className="fig-label">FIG. {String(figures + i + 1).padStart(2, '0')}</span> {captionFromName(m.name)}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav className="pager" aria-label="More projects">
        {prev && (
          <Link href={`/projects/${prev.slug}/`}>
            <span className="dir">← previous</span>
            {prev.title}
          </Link>
        )}
        {next && (
          <Link href={`/projects/${next.slug}/`} className="next">
            <span className="dir">next →</span>
            {next.title}
          </Link>
        )}
      </nav>
    </article>
  )
}
