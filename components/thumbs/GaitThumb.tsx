'use client'

import { useRef } from 'react'
import { ink, useCanvas } from './useCanvas'

// Approximate able-bodied joint angles over one gait cycle (degrees), as periodic keyframes.
const KNEE: [number, number][] = [[0, 5], [15, 18], [40, 4], [60, 38], [73, 62], [87, 28], [100, 5]]
const ANKLE: [number, number][] = [[0, 0], [8, -6], [45, 10], [62, -18], [75, -2], [100, 0]]
const HIP: [number, number][] = [[0, 28], [50, -10], [62, -5], [85, 32], [100, 28]]

/** Periodic Catmull-Rom through keyframes; p in [0, 100). */
function curve(k: [number, number][], p: number) {
  const n = k.length - 1 // last point duplicates the first (100 ≡ 0)
  let i = 0
  while (i < n - 1 && p > k[i + 1][0]) i++
  const at = (j: number) => k[((j % n) + n) % n]
  const p0 = at(i - 1)[1]
  const p1 = k[i][1]
  const p2 = k[i + 1][1]
  const p3 = at(i + 2)[1]
  const t = (p - k[i][0]) / (k[i + 1][0] - k[i][0])
  return 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t)
}

// The Open-Source Leg panel: a prosthetic knee-ankle stepping through a gait cycle,
// with its joint-angle trajectories plotted live. Move the cursor across to scrub the cycle.
export default function GaitThumb() {
  const s = useRef({ p: 0 })
  const ref = useCanvas(({ ctx, W, H, dt, pointer, c }) => {
    const st = s.current
    // tall panel: leg on top, plot underneath; wide panel: leg left, plot right
    const portrait = H > W * 1.15
    const legW = portrait ? W : Math.min(W * 0.34, 260)
    const plotX = portrait ? 22 : legW + 20
    const plotW = W - plotX - 22
    if (pointer && (portrait || pointer.x > plotX)) st.p = Math.max(0, Math.min(99.9, ((pointer.x - plotX) / plotW) * 100))
    else st.p = (st.p + dt * 85) % 100
    const p = st.p
    const deg = Math.PI / 180

    ctx.clearRect(0, 0, W, H)

    // ── leg ──
    const L = portrait ? Math.min(H * 0.17, W * 0.36) : Math.min(H * 0.31, legW * 0.5)
    const hx = legW * (portrait ? 0.44 : 0.48)
    const hy = H * (portrait ? 0.09 : 0.1)
    const hip = curve(HIP, p) * deg
    const knee = curve(KNEE, p) * deg
    const ankle = curve(ANKLE, p) * deg
    const kx = hx + L * Math.sin(hip)
    const ky = hy + L * Math.cos(hip)
    const sh = hip - knee
    const ax = kx + L * Math.sin(sh)
    const ay = ky + L * Math.cos(sh)
    const fa = ankle - sh // foot angle from horizontal
    const toe = { x: ax + L * 0.42 * Math.cos(fa), y: ay - L * 0.42 * Math.sin(fa) }
    const heel = { x: ax - L * 0.14 * Math.cos(fa), y: ay + L * 0.14 * Math.sin(fa) }

    // floor
    const floorY = hy + 2 * L + 14
    ink(ctx, c.text, 2)
    ctx.setLineDash([6, 5])
    ctx.beginPath()
    ctx.moveTo(10, floorY)
    ctx.lineTo(legW, floorY)
    ctx.stroke()
    ctx.setLineDash([])
    // residual limb (thigh + socket)
    ctx.save()
    ctx.translate(hx, hy)
    ctx.rotate(-hip)
    ctx.fillStyle = c.purple
    ctx.globalAlpha = 0.35
    ctx.beginPath()
    ctx.roundRect(-L * 0.2, -L * 0.18, L * 0.4, L * 0.75, 14)
    ctx.fill()
    ctx.globalAlpha = 1
    ink(ctx, c.text, 2.5)
    ctx.stroke()
    ctx.fillStyle = c.blue
    ctx.beginPath()
    ctx.roundRect(-L * 0.17, L * 0.5, L * 0.34, L * 0.32, 6)
    ctx.fill()
    ctx.stroke()
    ctx.restore()
    // pylon + shank
    ink(ctx, c.text, 8)
    ctx.beginPath()
    ctx.moveTo(kx, ky)
    ctx.lineTo(ax, ay)
    ctx.stroke()
    ink(ctx, c.cyan, 4)
    ctx.stroke()
    // foot
    ctx.fillStyle = c.magenta
    ctx.beginPath()
    ctx.moveTo(heel.x, heel.y)
    ctx.lineTo(toe.x, toe.y)
    ctx.lineTo(ax + L * 0.08 * Math.sin(fa), ay - 10)
    ctx.closePath()
    ctx.fill()
    ink(ctx, c.text, 2.5)
    ctx.stroke()
    // actuated knee and ankle
    for (const [x, y, r] of [[kx, ky, 13], [ax, ay, 9]] as const) {
      ctx.fillStyle = c.magenta
      ctx.beginPath()
      ctx.arc(x, y, r, 0, 7)
      ctx.fill()
      ink(ctx, c.text, 2.5)
      ctx.stroke()
      ctx.fillStyle = c.text
      ctx.beginPath()
      ctx.arc(x, y, 3, 0, 7)
      ctx.fill()
    }

    // ── plot ──
    const top = portrait ? H * 0.58 : H * 0.16
    const ph = portrait ? H * 0.25 : H * 0.6
    const lo = -25
    const hi = 70
    const Y = (v: number) => top + ph - ((v - lo) / (hi - lo)) * ph
    const X = (q: number) => plotX + (q / 100) * plotW
    ink(ctx, c.text, 2)
    ctx.strokeRect(plotX, top, plotW, ph)
    ctx.globalAlpha = 0.35
    ctx.setLineDash([3, 6])
    for (const v of [0, 30, 60]) {
      ctx.beginPath()
      ctx.moveTo(plotX, Y(v))
      ctx.lineTo(plotX + plotW, Y(v))
      ctx.stroke()
    }
    ctx.setLineDash([])
    ctx.globalAlpha = 1
    // stance / swing bands
    ctx.fillStyle = c.blue
    ctx.globalAlpha = 0.08
    ctx.fillRect(X(60), top, X(100) - X(60), ph)
    ctx.globalAlpha = 1
    const trace = (k: [number, number][], col: string) => {
      ink(ctx, col, 3)
      ctx.beginPath()
      for (let q = 0; q <= 100; q += 1) (q ? ctx.lineTo(X(q), Y(curve(k, Math.min(q, 99.9)))) : ctx.moveTo(X(q), Y(curve(k, 0))))
      ctx.stroke()
    }
    trace(KNEE, c.magenta)
    trace(ANKLE, c.blue)
    // phase cursor
    ink(ctx, c.text, 2)
    ctx.beginPath()
    ctx.moveTo(X(p), top - 6)
    ctx.lineTo(X(p), top + ph + 6)
    ctx.stroke()
    for (const [k, col] of [[KNEE, c.magenta], [ANKLE, c.blue]] as const) {
      ctx.fillStyle = col
      ctx.beginPath()
      ctx.arc(X(p), Y(curve(k, p)), 6, 0, 7)
      ctx.fill()
      ink(ctx, c.text, 2)
      ctx.stroke()
    }
    // labels: lay them out left to right with measured widths so they never overlap
    const narrow = plotW < 300
    ctx.font = `${narrow ? 13 : 16}px ${c.font}`
    let lx = plotX + 4
    const label = (txt: string, col: string) => {
      ctx.fillStyle = col
      ctx.fillText(txt, lx, top - 10)
      lx += ctx.measureText(txt).width + 12
    }
    label(`knee ${Math.round(curve(KNEE, p))}°`, c.magenta)
    label(`ankle ${Math.round(curve(ANKLE, p))}°`, c.blue)
    ctx.fillStyle = c.text
    const g = `gait ${Math.round(p)}%`
    const gw = ctx.measureText(g).width
    if (lx + gw < plotX + plotW) ctx.fillText(g, plotX + plotW - gw, top - 10)
    else ctx.fillText(g, plotX + plotW - gw, top + ph + 20)
    if (!narrow) {
      ctx.globalAlpha = 0.7
      ctx.fillText('stance', X(22), top + ph + 20)
      ctx.fillText('swing', X(74), top + ph + 20)
      ctx.globalAlpha = 1
    }
  })

  return <canvas ref={ref} aria-label="A prosthetic leg stepping through a gait cycle with its knee and ankle angles plotted; move the cursor across the plot to scrub" role="img" />
}
