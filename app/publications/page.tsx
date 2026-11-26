import type { Metadata } from 'next'
import Link from 'next/link'
import Panel from '@/components/Panel'
import CopyButton from '@/components/CopyButton'
import { publications } from '@/content/site'

export const metadata: Metadata = {
  title: 'Publications',
  description: 'Peer-reviewed papers and preprints.',
}

export default function PublicationsPage() {
  return (
    <div className="comic">
      {publications.map((p, i) => (
        <Panel key={p.slug} id={p.slug} className="c3" caption={`No. ${String(publications.length - i).padStart(2, '0')} · ${p.series ?? p.venue}`} capPos="tr">
          <article className="pub-panel">
            <span className="status">{p.status}</span>
            <h2>{p.title}</h2>
            <p className="pub-meta">
              {p.authors.map((a, j) => (
                <span key={a.name}>
                  {j > 0 && ', '}
                  <span className={a.me ? 'me' : undefined}>{a.name}</span>
                </span>
              ))}
            </p>
            <p className="pub-meta">
              {p.venue}
              {p.series && <> · {p.series}</>} · {p.year}
            </p>

            <h3>In short</h3>
            <p className="read">{p.summary}</p>

            <h3>Key findings</h3>
            <ul className="read">
              {p.findings.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>

            <h3>Keywords</h3>
            <div className="chips">
              {p.keywords.map((k) => (
                <span key={k} className="chip">
                  {k}
                </span>
              ))}
            </div>

            <div className="btn-row">
              {p.links.map((l) => (
                <a key={l.href} className="btn" href={l.href} target="_blank" rel="noopener">
                  {l.label} ↗
                </a>
              ))}
              {p.project && (
                <Link className="btn" href={`/projects/${p.project}/`}>
                  The project behind it →
                </Link>
              )}
              <CopyButton text={p.bibtex} label="Copy BibTeX" />
            </div>
            <details style={{ marginTop: 16 }}>
              <summary style={{ cursor: 'pointer' }}>Show citation</summary>
              <pre className="bib">{p.bibtex}</pre>
            </details>
          </article>
        </Panel>
      ))}
    </div>
  )
}
