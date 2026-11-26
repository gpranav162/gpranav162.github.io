'use client'

import { useEffect, useRef, useState } from 'react'
import type { ReelItem } from '@/lib/media'

const IMAGE_MS = 4500

// Plays a project's photos and videos one after another: each photo stays up for a few
// seconds, each video plays to its end, then it moves on and loops. Prev/next to skip.
export default function MediaReel({ items, title }: { items: ReelItem[]; title: string }) {
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true)
  const vids = useRef<(HTMLVideoElement | null)[]>([])
  const n = items.length
  const cur = items[i]

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false)
  }, [])

  useEffect(() => {
    vids.current.forEach((v, j) => {
      if (!v) return
      if (j === i && auto) {
        v.currentTime = 0
        v.play().catch(() => {})
      } else v.pause()
    })
    if (!auto || n < 2 || cur?.kind !== 'image') return
    const t = setTimeout(() => setI((k) => (k + 1) % n), IMAGE_MS)
    return () => clearTimeout(t)
  }, [i, auto, n, cur?.kind])

  const go = (d: number) => setI((k) => (k + d + n) % n)

  return (
    <div className="reel" aria-roledescription="carousel" aria-label={`${title}: photos and videos`}>
      {items.map((m, j) => (
        <div key={m.src} className={`reel-item ${j === i ? 'on' : ''}`} aria-hidden={j !== i}>
          {m.kind === 'video' ? (
            <video
              ref={(el) => {
                vids.current[j] = el
              }}
              src={m.src}
              poster={m.poster}
              muted
              playsInline
              preload={j === i ? 'auto' : 'metadata'}
              controls={!auto}
              loop={n === 1}
              onEnded={() => n > 1 && auto && go(1)}
            />
          ) : m.kind === 'youtube' ? (
            j === i ? <iframe src={m.src} title={m.caption || title} allowFullScreen loading="lazy" /> : null
          ) : (
            <img src={m.src} alt={m.caption || title} loading={j === 0 ? 'eager' : 'lazy'} decoding="async" />
          )}
        </div>
      ))}
      <div className="reel-cap">
        <span>{cur?.caption || title}</span>
        {n > 1 && (
          <span className="reel-ctrl">
            <button onClick={() => go(-1)} aria-label="Previous">
              ‹
            </button>
            <span className="reel-dots" aria-label={`${i + 1} of ${n}`}>
              {items.map((m, j) => (
                <i key={m.src} className={j === i ? 'on' : ''} />
              ))}
            </span>
            <button onClick={() => go(1)} aria-label="Next">
              ›
            </button>
            <button onClick={() => setAuto((a) => !a)} aria-label={auto ? 'Pause' : 'Play'}>
              {auto ? '❚❚' : '▶'}
            </button>
          </span>
        )}
      </div>
    </div>
  )
}
