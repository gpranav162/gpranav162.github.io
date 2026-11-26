'use client'

import { useRef } from 'react'
import { ink, useCanvas } from './useCanvas'

type A = { x: number; y: number; vx: number; vy: number; trail: { x: number; y: number }[] }
const OFF = [
  [-1, -1],
  [-1, 1],
  [-2, -2],
  [-2, 2],
]

// Leader-follower formation: the leader chases your cursor, four followers hold a V in the
// leader's body frame with a PD law plus short-range separation so they never collide.
export default function SwarmThumb() {
  const s = useRef({ L: null as A | null, F: [] as A[], hd: 0 })

  const ref = useCanvas(({ ctx, W, H, dt, now, pointer, c }) => {
    const st = s.current
    const mk = (): A => ({ x: W / 2, y: H / 2, vx: 0, vy: 0, trail: [] })
    if (!st.L) {
      st.L = mk()
      st.F = OFF.map(mk)
    }
    const L = st.L
    const h = Math.min(0.033, dt)
    const g = pointer ?? { x: W * (0.5 + 0.32 * Math.sin(now / 2300)), y: H * (0.5 + 0.3 * Math.sin(now / 1700 + 1)) }
    L.vx += ((g.x - L.x) * 3.2 - L.vx * 2.6) * h
    L.vy += ((g.y - L.y) * 3.2 - L.vy * 2.6) * h
    L.x += L.vx * h
    L.y += L.vy * h
    if (Math.hypot(L.vx, L.vy) > 10) {
      const w = Math.atan2(L.vy, L.vx)
      st.hd += Math.atan2(Math.sin(w - st.hd), Math.cos(w - st.hd)) * Math.min(1, h * 5)
    }
    const sp = Math.max(22, Math.min(34, W / 9))
    const cs = Math.cos(st.hd)
    const sn = Math.sin(st.hd)
    st.F.forEach((f, i) => {
      const [a, b] = OFF[i]
      const dx = L.x + a * sp * cs - b * sp * 0.8 * sn
      const dy = L.y + a * sp * sn + b * sp * 0.8 * cs
      let ax = (dx - f.x) * 9 - f.vx * 4.2
      let ay = (dy - f.y) * 9 - f.vy * 4.2
      for (const o of [L, ...st.F]) {
        if (o === f) continue
        const rx = f.x - o.x
        const ry = f.y - o.y
        const d2 = rx * rx + ry * ry
        if (d2 < 700 && d2 > 0.01) {
          ax += (rx * 1800) / d2
          ay += (ry * 1800) / d2
        }
      }
      f.vx += ax * h
      f.vy += ay * h
      f.x += f.vx * h
      f.y += f.vy * h
    })
    for (const a of [L, ...st.F]) {
      a.trail.push({ x: a.x, y: a.y })
      if (a.trail.length > 30) a.trail.shift()
    }

    ctx.clearRect(0, 0, W, H)
    // comm links
    ink(ctx, c.purple, 1.5)
    ctx.setLineDash([3, 5])
    ctx.globalAlpha = 0.7
    for (const f of st.F) {
      ctx.beginPath()
      ctx.moveTo(L.x, L.y)
      ctx.lineTo(f.x, f.y)
      ctx.stroke()
    }
    ctx.setLineDash([])
    const cols = [c.magenta, c.blue, c.purple, c.cyan, c.red]
    ;[L, ...st.F].forEach((a, i) => {
      ink(ctx, cols[i], 2)
      ctx.globalAlpha = 0.45
      ctx.beginPath()
      a.trail.forEach((p, j) => (j ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)))
      ctx.stroke()
    })
    ctx.globalAlpha = 1
    ;[L, ...st.F].forEach((a, i) => {
      const r = i ? 6 : 8
      ctx.save()
      ctx.translate(a.x, a.y)
      ctx.rotate(st.hd + Math.PI / 4)
      ink(ctx, c.text, 2.5)
      ctx.beginPath()
      ctx.moveTo(-r, -r)
      ctx.lineTo(r, r)
      ctx.moveTo(r, -r)
      ctx.lineTo(-r, r)
      ctx.stroke()
      for (const [sx, sy] of [[-1, -1], [1, 1], [1, -1], [-1, 1]]) {
        ctx.fillStyle = cols[i]
        ctx.beginPath()
        ctx.arc(sx * r, sy * r, r * 0.65, 0, 7)
        ctx.fill()
        ctx.stroke()
      }
      ctx.restore()
    })
  })

  return <canvas ref={ref} aria-label="Five drones flying a leader-follower formation that follows your cursor" role="img" />
}
