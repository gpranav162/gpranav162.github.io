import Link from 'next/link'
import Swarm from '@/components/Swarm'
import ProjectCard from '@/components/ProjectCard'
import { Arrow, FileText, GitHub, LinkedIn, Mail } from '@/components/Icons'
import { experience, now, publications, site } from '@/content/site'
import { getFeatured } from '@/lib/projects'

export default function Home() {
  const featured = getFeatured()
  const updated = new Date(now.updated + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', year: 'numeric' })

  return (
    <div className="wrap">
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <p className="eyebrow">MS Robotics · University of Michigan</p>
          <h1 id="hero-title">{site.name}</h1>
          <p className="tagline">
            I build robots end to end: <mark>the board, the firmware, the estimator, and the policy.</mark>
          </p>
          <p className="intro">{site.intro}</p>
          <div className="btn-row">
            <a className="btn btn-primary" href={site.links.resume} target="_blank" rel="noopener">
              <FileText /> Resume
            </a>
            <a className="btn" href={site.links.github} target="_blank" rel="noopener">
              <GitHub /> GitHub
            </a>
            <a className="btn" href={site.links.linkedin} target="_blank" rel="noopener">
              <LinkedIn /> LinkedIn
            </a>
            <a className="btn" href={`mailto:${site.email}`}>
              <Mail /> Email
            </a>
          </div>
        </div>
        <figure className="figure-frame" style={{ margin: 0 }}>
          <Swarm />
          <figcaption className="figure-caption">
            <span>
              <span className="fig-label">FIG. 00</span> Leader-follower swarm. You&rsquo;re the leader.
            </span>
            <Link href="/projects/drone-swarm/">how it works →</Link>
          </figcaption>
        </figure>
      </section>

      <section className="section" aria-labelledby="now-title" style={{ paddingTop: 24 }}>
        <h2 id="now-title" className="eyebrow" style={{ marginBottom: 10 }}>
          Now
        </h2>
        <dl className="now">
          {now.items.map((i) => (
            <div key={i.label}>
              <dt>{i.label}</dt>
              <dd>{i.text}</dd>
            </div>
          ))}
          <div className="now-foot">
            <span className="pulse" aria-hidden="true" /> updated {updated}
          </div>
        </dl>
      </section>

      <section className="section" aria-labelledby="work-title">
        <div className="section-head">
          <h2 id="work-title">Selected work</h2>
          <Link href="/projects/" className="mono" style={{ fontSize: '0.85rem' }}>
            all projects →
          </Link>
        </div>
        <div className="grid">
          {featured.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i + 1} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="exp-title">
        <div className="section-head">
          <h2 id="exp-title">Experience</h2>
          <span className="eyebrow">research · industry · school</span>
        </div>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.org + e.when}>
              <div className="tl-when">{e.when}</div>
              <div>
                <div className="tl-org">
                  {e.org}
                  {e.lab && <span className="lab"> · {e.lab}</span>}
                </div>
                <div className="tl-role">
                  {e.role} · {e.place}
                  {e.advisor && <> · {e.advisor}</>}
                </div>
                <p className="tl-sum">
                  {e.summary}{' '}
                  {e.project && (
                    <Link href={`/projects/${e.project}/`} aria-label={`Project page for ${e.org}`}>
                      project →
                    </Link>
                  )}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="pub-title">
        <div className="section-head">
          <h2 id="pub-title">Publication</h2>
        </div>
        {publications.map((p) => (
          <article className="pub" key={p.title}>
            <h3>{p.title}</h3>
            <div className="authors">
              <strong>Pranav G.</strong>
              {p.authors.replace('Pranav G.', '')}
            </div>
            <div className="venue">
              {p.venue} · {p.status}
            </div>
            <p>{p.takeaway}</p>
            <div className="btn-row">
              {p.links.map((l) => (
                <a key={l.href} className="btn" href={l.href} target="_blank" rel="noopener">
                  {l.label}
                </a>
              ))}
              {p.project && (
                <Link className="btn" href={`/projects/${p.project}/`}>
                  Project page <Arrow />
                </Link>
              )}
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
