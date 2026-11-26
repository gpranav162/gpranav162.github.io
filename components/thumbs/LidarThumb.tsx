'use client'

import { useRef } from 'react'
import { ink, useCanvas } from './useCanvas'

type Seg = [number, number, number, number]

// A spinning single-beam LiDAR mapping a room. The robot drives toward your cursor
// (and won't drive through walls); returns fade out after a couple of seconds.
export default function LidarThumb() {
  const s = useRef({ x: 0, y: 0, th: 0, ang: 0, pts: [] as { x: number; y: number; t: number }[], trail: [] as { x: number; y: number }[], segs: [] as Seg[], init: false })

  const ref = useCanvas(
    ({ ctx, W, H, dt, now, pointer, c }) => {
      const st = s.current
      if (!st.init) {
        st.x = W * 0.5
        st.y = H * 0.55
        st.init = true
      }
      const ray = (ox: number, oy: number, dx: number, dy: number) => {
        let best = Infinity
        for (const [x1, y1, x2, y2] of st.segs) {
          const ex = x2 - x1
          const ey = y2 - y1
          const den = dx * ey - dy * ex
          if (Math.abs(den) < 1e-9) continue
          const t = ((x1 - ox) * ey - (y1 - oy) * ex) / den
          const u = ((x1 - ox) * dy - (y1 - oy) * dx) / den
          if (t > 0 && u >= 0 && u <= 1 && t < best) best = t
        }
        return best
      }
      const goal = pointer ?? { x: W * (0.5 + 0.3 * Math.cos(now / 3800)), y: H * (0.52 + 0.27 * Math.sin(now / 2900)) }
      const dx = goal.x - st.x
      const dy = goal.y - st.y
      const d = Math.hypot(dx, dy)
      const step = Math.min(0.05, dt)
      if (d > 5) {
        const want = Math.atan2(dy, dx)
        st.th += Math.atan2(Math.sin(want - st.th), Math.cos(want - st.th)) * Math.min(1, step * 5)
        const v = Math.min(120, d * 2) * step
        const vx = Math.cos(st.th) * v
        const vy = Math.sin(st.th) * v
        const clear = (mx: number, my: number) => {
          const m = Math.hypot(mx, my)
          return m < 1e-6 || ray(st.x, st.y, mx / m, my / m) > m + 9
        }
        if (clear(vx, vy)) {
          st.x += vx
          st.y += vy
        } else if (clear(vx, 0)) st.x += vx
        else if (clear(0, vy)) st.y += vy
      }
      const lt = st.trail[st.trail.length - 1]
      if (!lt || Math.hypot(lt.x - st.x, lt.y - st.y) > 4) {
        st.trail.push({ x: st.x, y: st.y })
        if (st.trail.length > 120) st.trail.shift()
      }
      // spin the beam ~1.4 rev/s; ray count follows real elapsed time so slow frames still map
      const n = Math.round((Math.PI * 2 * 1.6 * dt) / 0.012)
      for (let k = 0; k < n; k++) {
        st.ang += 0.012
        const a = st.th + st.ang
        const r = ray(st.x, st.y, Math.cos(a), Math.sin(a))
        if (r < Infinity) {
          const e = (Math.random() - 0.5) * 2.2
          st.pts.push({ x: st.x + Math.cos(a) * (r + e), y: st.y + Math.sin(a) * (r + e), t: now })
        }
      }
      st.pts = st.pts.filter((p) => now - p.t < 3200)

      ctx.clearRect(0, 0, W, H)
      ink(ctx, c.blue, 1)
      ctx.globalAlpha = 0.18
      for (let r = 30; r < Math.max(W, H); r += 30) {
        ctx.beginPath()
        ctx.arc(st.x, st.y, r, 0, 7)
        ctx.stroke()
      }
      ctx.globalAlpha = 0.6
      ink(ctx, c.blue, 1.5)
      ctx.setLineDash([3, 4])
      ctx.beginPath()
      st.trail.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)))
      ctx.stroke()
      ctx.setLineDash([])
      for (const p of st.pts) {
        ctx.globalAlpha = 1 - (now - p.t) / 3200
        ctx.fillStyle = p.t % 2 < 1 ? c.magenta : c.purple
        ctx.fillRect(p.x - 1.6, p.y - 1.6, 3.2, 3.2)
      }
      ctx.globalAlpha = 1
      const ba = st.th + st.ang
      const br = Math.min(ray(st.x, st.y, Math.cos(ba), Math.sin(ba)), Math.max(W, H))
      const gr = ctx.createLinearGradient(st.x, st.y, st.x + Math.cos(ba) * br, st.y + Math.sin(ba) * br)
      gr.addColorStop(0, c.cyan)
      gr.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.strokeStyle = gr
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(st.x, st.y)
      ctx.lineTo(st.x + Math.cos(ba) * br, st.y + Math.sin(ba) * br)
      ctx.stroke()
      ctx.save()
      ctx.translate(st.x, st.y)
      ctx.rotate(st.th)
      ctx.fillStyle = c.magenta
      ctx.beginPath()
      ctx.moveTo(13, 0)
      ctx.lineTo(-8, 9)
      ctx.lineTo(-4, 0)
      ctx.lineTo(-8, -9)
      ctx.closePath()
      ctx.fill()
      ink(ctx, c.text, 2)
      ctx.stroke()
      ctx.restore()
    },
    (W, H) => {
      const box = (x: number, y: number, w: number, h: number): Seg[] => [
        [x, y, x + w, y],
        [x + w, y, x + w, y + h],
        [x + w, y + h, x, y + h],
        [x, y + h, x, y],
      ]
      const segs: Seg[] = [...box(0.05, 0.07, 0.9, 0.86), ...box(0.2, 0.22, 0.14, 0.16), ...box(0.64, 0.62, 0.18, 0.12), [0.52, 0.07, 0.52, 0.34], [0.05, 0.64, 0.32, 0.64]]
      s.current.segs = segs.map(([a, b, cc, d]) => [a * W, b * H, cc * W, d * H])
      s.current.init = false
    }
  )

  return <canvas ref={ref} aria-label="Animated 2D LiDAR scan of a room; the robot drives toward your cursor" role="img" />
}
