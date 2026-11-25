'use client'

import { useState, type ReactNode } from 'react'

// Filter chips for /projects. The cards themselves are rendered on the server and passed in.
export default function ProjectFilter({ tags, items }: { tags: string[]; items: { key: string; tags: string[]; node: ReactNode }[] }) {
  const [active, setActive] = useState<string | null>(null)
  const shown = active ? items.filter((i) => i.tags.includes(active)) : items
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects by area">
        <button aria-pressed={active === null} onClick={() => setActive(null)}>
          All ({items.length})
        </button>
        {tags.map((t) => {
          const n = items.filter((i) => i.tags.includes(t)).length
          if (!n) return null
          return (
            <button key={t} aria-pressed={active === t} onClick={() => setActive(active === t ? null : t)}>
              {t} ({n})
            </button>
          )
        })}
      </div>
      <div className="grid grid-3">
        {shown.map((i) => (
          <div key={i.key} style={{ display: 'contents' }}>
            {i.node}
          </div>
        ))}
      </div>
    </>
  )
}
