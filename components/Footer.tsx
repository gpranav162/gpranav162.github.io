import { site } from '@/content/site'

export default function Footer() {
  // Stamped at build time, so it always shows when the site was last deployed.
  const now = new Date()
  const drawn = now.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'America/Detroit' })
  return (
    <footer className="foot">
      <span>
        © {now.getFullYear()} {site.name}
      </span>
      <span>Last drawn · {drawn}</span>
    </footer>
  )
}
