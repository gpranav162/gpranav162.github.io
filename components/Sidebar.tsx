'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Wordmark from './Wordmark'
import ThemeToggle from './ThemeToggle'
import { GitHub, LinkedIn, Mail } from './Icons'
import { site } from '@/content/site'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'About' },
  { href: '/projects/', label: 'Projects' },
  { href: '/publications/', label: 'Publications' },
]

export default function Sidebar() {
  const path = usePathname() ?? '/'
  const active = (href: string) => (href === '/' ? path === '/' : path.startsWith(href))
  return (
    <aside className="side">
      <Wordmark />
      <nav aria-label="Main">
        <ul className="nav">
          {links.map((l) => (
            <li key={l.href} className="rule-b">
              <Link href={l.href} aria-current={active(l.href) ? 'page' : undefined}>
                {l.label} <span className="ar">→</span>
              </Link>
            </li>
          ))}
          <li>
            <a href={site.links.resume} target="_blank" rel="noopener">
              Resume <span className="ar">→</span>
            </a>
          </li>
        </ul>
      </nav>
      <div className="social">
        <a className="icon" href={site.links.github} target="_blank" rel="noopener" aria-label="GitHub">
          <GitHub />
        </a>
        <a className="icon" href={site.links.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
          <LinkedIn />
        </a>
        <a className="icon" href={`mailto:${site.email}`} aria-label="Email">
          <Mail />
        </a>
        <ThemeToggle />
      </div>
    </aside>
  )
}
