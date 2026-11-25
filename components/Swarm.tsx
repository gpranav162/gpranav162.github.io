'use client'

import { useEffect, useRef } from 'react'

// A tiny version of the leader-follower swarm from the drone project.
// The leader chases your cursor (or wanders on its own); four followers hold a V formation
// in the leader's body frame using a PD law plus short-range separation, so they never collide.

type Agent = { x: number; y: number; vx: number; vy: number; trail: { x: number; y: number }[] }

const OFFSETS = [
  [-1, -1],
  [-1, 1],
  [-2, -2],
  [-2, 2],
] // in units of spacing, leader frame (x forward)

export default function Swarm() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

    let W = 0
    let H = 0
    let dpr = 1
    const resize = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = r.width
      H = r.height
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const spacing = () => Math.max(26, Math.min(44, W / 14))
    const leader: Agent = { x: W * 0.55, y: H * 0.5, vx: 1, vy: 0, trail: [] }
    let heading = 0
    const followers: Agent[] = OFFSETS.map(([a, b]) => ({ x: leader.x + a * 40, y: leader.y + b * 40, vx: 0, vy: 0, trail: [] }))

    let target: { x: number; y: number } | null = null
    let lastPointer = 0
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      target = { x: e.clientX - r.left, y: e.clientY - r.top }
      lastPointer = performance.now()
    }
    const onLeave = () => (target = null)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerdown', onMove)
    canvas.addEventListener('pointerleave', onLeave)

    let colors = { ink: '#1b1b18', accent: '#2343c4', faint: '#8c897e', line: '#dcd8cc' }
    const readColors = () => {
      const s = getComputedStyle(document.documentElement)
      colors = {
        ink: s.getPropertyValue('--ink').trim() || colors.ink,
        accent: s.getPropertyValue('--accent').trim() || colors.accent,
        faint: s.getPropertyValue('--faint').trim() || colors.faint,
        line: s.getPropertyValue('--line').trim() || colors.line,
      }
    }
    readColors()
    const themeObs = new MutationObserver(readColors)
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const mq = matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', readColors)

    const drawDrone = (x: number, y: number, h: number, color: string, size: number, isLeader: boolean) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(h + Math.PI / 4)
      ctx.strokeStyle = color
      ctx.lineWidth = 1.6
      const arm = size
      ctx.beginPath()
      ctx.moveTo(-arm, -arm)
      ctx.lineTo(arm, arm)
      ctx.moveTo(arm, -arm)
      ctx.lineTo(-arm, arm)
      ctx.stroke()
      for (const [sx, sy] of [
        [-1, -1],
        [1, 1],
        [1, -1],
        [-1, 1],
      ]) {
        ctx.beginPath()
        ctx.arc(sx * arm, sy * arm, size * 0.62, 0, Math.PI * 2)
        ctx.stroke()
      }
      ctx.restore()
      if (isLeader) {
        ctx.beginPath()
        ctx.fillStyle = color
        ctx.arc(x, y, 2.6, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const drawGrid = () => {
      ctx.strokeStyle = colors.line
      ctx.lineWidth = 1
      ctx.globalAlpha = 0.5
      ctx.setLineDash([2, 6])
      for (let x = 40; x < W; x += 40) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, H)
        ctx.stroke()
      }
      for (let y = 40; y < H; y += 40) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(W, y)
        ctx.stroke()
      }
      ctx.setLineDash([])
      ctx.globalAlpha = 1
    }

    let t = 0
    const step = (dt: number) => {
      t += dt
      // leader goal: pointer if recent, else a slow lissajous wander
      const idle = !target || performance.now() - lastPointer > 4000
      const gx = idle ? W * (0.5 + 0.32 * Math.sin(t * 0.37)) : target!.x
      const gy = idle ? H * (0.5 + 0.3 * Math.sin(t * 0.53 + 1.2)) : target!.y
      const ex = gx - leader.x
      const ey = gy - leader.y
      const maxV = 220
      leader.vx += (ex * 3.2 - leader.vx * 2.6) * dt
      leader.vy += (ey * 3.2 - leader.vy * 2.6) * dt
      const sp = Math.hypot(leader.vx, leader.vy)
      if (sp > maxV) {
        leader.vx *= maxV / sp
        leader.vy *= maxV / sp
      }
      leader.x += leader.vx * dt
      leader.y += leader.vy * dt
      if (sp > 12) {
        const want = Math.atan2(leader.vy, leader.vx)
        let d = want - heading
        d = Math.atan2(Math.sin(d), Math.cos(d))
        heading += d * Math.min(1, dt * 5)
      }

      const s = spacing()
      const c = Math.cos(heading)
      const sn = Math.sin(heading)
      followers.forEach((f, i) => {
        const [a, b] = OFFSETS[i]
        const dx = leader.x + (a * s) * c - (b * s * 0.8) * sn
        const dy = leader.y + (a * s) * sn + (b * s * 0.8) * c
        let ax = (dx - f.x) * 9 - f.vx * 4.2
        let ay = (dy - f.y) * 9 - f.vy * 4.2
        // separation from every other agent
        for (const o of [leader, ...followers]) {
          if (o === f) continue
          const rx = f.x - o.x
          const ry = f.y - o.y
          const d2 = rx * rx + ry * ry
          if (d2 < 900 && d2 > 0.01) {
            const k = 2400 / d2
            ax += rx * k
            ay += ry * k
          }
        }
        f.vx += ax * dt
        f.vy += ay * dt
        f.x += f.vx * dt
        f.y += f.vy * dt
      })

      for (const a of [leader, ...followers]) {
        a.trail.push({ x: a.x, y: a.y })
        if (a.trail.length > 36) a.trail.shift()
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      drawGrid()
      // comm links
      ctx.strokeStyle = colors.accent
      ctx.globalAlpha = 0.28
      ctx.setLineDash([3, 4])
      for (const f of followers) {
        ctx.beginPath()
        ctx.moveTo(leader.x, leader.y)
        ctx.lineTo(f.x, f.y)
        ctx.stroke()
      }
      ctx.setLineDash([])
      // trails
      for (const a of [leader, ...followers]) {
        ctx.beginPath()
        a.trail.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)))
        ctx.strokeStyle = a === leader ? colors.accent : colors.faint
        ctx.globalAlpha = 0.35
        ctx.lineWidth = 1
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      followers.forEach((f) => drawDrone(f.x, f.y, Math.atan2(f.vy, f.vx) || heading, colors.ink, 6, false))
      drawDrone(leader.x, leader.y, heading, colors.accent, 7, true)
      // target crosshair
      if (target && performance.now() - lastPointer < 4000) {
        ctx.strokeStyle = colors.accent
        ctx.globalAlpha = 0.6
        ctx.beginPath()
        ctx.arc(target.x, target.y, 9, 0, Math.PI * 2)
        ctx.moveTo(target.x - 14, target.y)
        ctx.lineTo(target.x + 14, target.y)
        ctx.moveTo(target.x, target.y - 14)
        ctx.lineTo(target.x, target.y + 14)
        ctx.stroke()
        ctx.globalAlpha = 1
      }
    }

    // settle into formation before the first paint
    for (let i = 0; i < 240; i++) step(1 / 60)
    draw()

    let raf = 0
    let running = false
    let last = performance.now()
    const loop = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000)
      last = now
      step(dt)
      draw()
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (running || reduce) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()))
    io.observe(canvas)
    const onResize = () => {
      resize()
      draw()
    }
    window.addEventListener('resize', onResize)
    const onVis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', onVis)

    return () => {
      stop()
      io.disconnect()
      themeObs.disconnect()
      mq.removeEventListener('change', readColors)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVis)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerdown', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="swarm" aria-label="Animation: five drones flying a leader-follower formation that follows your cursor" role="img" />
}
