import { site } from '@/content/site'

export default function Footer() {
  // Stamped at build time, so it always shows when the site was last deployed.
  const built = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'America/Detroit' })
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <div>
            © {new Date().getFullYear()} {site.name} · Ann Arbor, MI
          </div>
          <div className="stamp">last build {built} · hand-tuned, not autotuned</div>
        </div>
        <div className="links">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.links.github} target="_blank" rel="noopener">
            GitHub
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <a href={site.links.resume} target="_blank" rel="noopener">
            Resume
          </a>
        </div>
      </div>
    </footer>
  )
}
