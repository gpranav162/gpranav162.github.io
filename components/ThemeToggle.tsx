'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from './Icons'

// Cycles light/dark. The initial theme is set before paint by the inline script in layout.tsx.
export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null)

  useEffect(() => {
    const explicit = document.documentElement.dataset.theme
    setDark(explicit ? explicit === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches)
  }, [])

  function toggle() {
    const next = !dark
    setDark(next)
    document.documentElement.dataset.theme = next ? 'dark' : 'light'
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {}
  }

  return (
    <button className="icon-btn" onClick={toggle} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title="Toggle theme">
      {dark ? <Sun /> : <Moon />}
    </button>
  )
}
