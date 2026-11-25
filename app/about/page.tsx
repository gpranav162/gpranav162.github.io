import type { Metadata } from 'next'
import Link from 'next/link'
import { about, honors, leadership, researchInterests, site, skills } from '@/content/site'
import { FileText, Mail } from '@/components/Icons'

export const metadata: Metadata = {
  title: 'About',
  description: `About ${site.name}: background, research interests, honors, and skills.`,
}

export default function AboutPage() {
  return (
    <div className="wrap">
      <section className="about-top">
        <figure className="portrait" style={{ margin: 0 }}>
          <img src="/media/about/headshot.jpg" alt={`Portrait of ${site.name}`} width={800} height={1000} />
          <figcaption>FIG. 01 · the author, minus a robot</figcaption>
        </figure>
        <div>
          <p className="eyebrow">About</p>
          <h1>Hi, I&rsquo;m {site.shortName}.</h1>
          <div className="prose">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {about.personal.length > 0 && (
              <>
                <h2>Outside the lab</h2>
                <ul>
                  {about.personal.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <div className="btn-row" style={{ marginTop: 22 }}>
            <a className="btn btn-primary" href={site.links.resume} target="_blank" rel="noopener">
              <FileText /> Resume (PDF)
            </a>
            <a className="btn" href={`mailto:${site.email}`}>
              <Mail /> {site.email}
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Research interests</h2>
        </div>
        <div className="btn-row">
          {researchInterests.map((r) => (
            <span key={r} className="chip" style={{ fontSize: '0.82rem', padding: '6px 12px' }}>
              {r}
            </span>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Skills</h2>
          <span className="eyebrow">linked ones point to the proof</span>
        </div>
        <div className="skills">
          {skills.map((g) => (
            <div key={g.group}>
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s.name}>
                    {s.project ? (
                      <Link className="chip" href={`/projects/${s.project}/`}>
                        {s.name}
                      </Link>
                    ) : (
                      <span className="chip">{s.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Honors</h2>
        </div>
        <ul className="list-plain">
          {honors.map((h) => (
            <li key={h.title}>
              <span className="t">{h.title}</span>
              <span className="w">{h.when}</span>
              <span className="d">{h.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Leadership</h2>
        </div>
        <ul className="list-plain">
          {leadership.map((h) => (
            <li key={h.title}>
              <span className="t">
                {h.title} · <span style={{ fontWeight: 400 }}>{h.org}</span>
              </span>
              <span className="w">{h.when}</span>
              <span className="d">{h.text}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
