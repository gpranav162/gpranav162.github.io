'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import ThemeToggle from './ThemeToggle'
import { site } from '@/content/site'

const links = [
  { href: '/projects/', label: 'Work' },
  { href: '/about/', label: 'About' },
]

export default function Nav() {
  const path = usePathname() ?? '/'
  return (
    <header className="nav">
      <div className="wrap">
        <Link href="/" className="brand" aria-label={`${site.name}, home`}>
          <span className="brand-mark">PGR</span>
          <span className="brand-name">{site.name}</span>
        </Link>
        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path.startsWith(l.href) ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
          <a href={site.links.resume} target="_blank" rel="noopener">
            Resume
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
