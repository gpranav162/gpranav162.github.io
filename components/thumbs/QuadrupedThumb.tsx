'use client'

import { useRef } from 'react'
import { ik2, ink, useCanvas } from './useCanvas'

// A side-view quadruped trotting over rough ground, walking toward your cursor.
// The strip at the top plots the two knee angles: the joint history a blind policy "feels".
export default function QuadrupedThumb() {
  const s = useRef({ x: 0, vx: 0, face: 1, phase: 0, hist: [] as [number, number][], init: false })

  const ref = useCanvas(({ ctx, W, H, dt, now, pointer, c }) => {
    const st = s.current
    if (!st.init) {
      st.x = W * 0.5
      st.init = true
    }
    const groundBase = H * 0.76
    const ground = (x: number) => groundBase - 10 * Math.sin(x * 0.045) - 7 * Math.sin(x * 0.11 + 1.3) - 14 * Math.exp(-(((x - W * 0.78) / 18) ** 2)) - 10 * Math.exp(-(((x - W * 0.2) / 14) ** 2))

    const bodyL = Math.min(W * 0.56, 180)
    const L1 = Math.min(H * 0.14, W * 0.25, 80)
    const L2 = L1 * 0.95
    // walk toward the pointer, or pace back and forth when idle
    const goal = pointer ? pointer.x : W * (0.5 + 0.28 * Math.sin(now / 3200))
    const margin = bodyL * 0.6 + 12
    const target = Math.max(margin, Math.min(W - margin, goal))
    const err = target - st.x
    st.vx += (Math.max(-70, Math.min(70, err * 1.6)) - st.vx) * Math.min(1, dt * 3)
    st.x += st.vx * dt
    if (Math.abs(st.vx) > 4) st.face = st.vx > 0 ? 1 : -1
    const stride = L1 * 0.9
    st.phase = (st.phase + (Math.abs(st.vx) * dt) / (stride * 2) + (Math.abs(st.vx) < 4 ? 0 : 0)) % 1

    const hipF = st.x + (st.face * bodyL) / 2
    const hipH = st.x - (st.face * bodyL) / 2
    const standH = (L1 + L2) * 0.78
    const yF = ground(hipF) - standH
    const yH = ground(hipH) - standH
    const moving = Math.abs(st.vx) > 4

    const foot = (hipX: number, ph: number) => {
      // trot: stance for the first 60% of the cycle, swing for the rest
      const p = (ph + 1) % 1
      const sx = moving ? stride * 0.55 : 0
      let fx: number
      let lift = 0
      if (p < 0.6) fx = hipX + st.face * (sx - (2 * sx * p) / 0.6)
      else {
        const u = (p - 0.6) / 0.4
        fx = hipX + st.face * (-sx + 2 * sx * u)
        lift = moving ? Math.sin(u * Math.PI) * L1 * 0.45 : 0
      }
      return { fx, fy: ground(fx) - lift }
    }

    ctx.clearRect(0, 0, W, H)

    // ground: hatched hill
    ctx.beginPath()
    ctx.moveTo(0, H)
    for (let x = 0; x <= W; x += 4) ctx.lineTo(x, ground(x))
    ctx.lineTo(W, H)
    ctx.closePath()
    const g = ctx.createLinearGradient(0, groundBase - 30, 0, H)
    g.addColorStop(0, c.purple)
    g.addColorStop(1, c.blue)
    ctx.fillStyle = g
    ctx.globalAlpha = 0.35
    ctx.fill()
    ctx.globalAlpha = 1
    ink(ctx, c.text, 2.5)
    ctx.beginPath()
    for (let x = 0; x <= W; x += 4) (x ? ctx.lineTo(x, ground(x)) : ctx.moveTo(x, ground(x)))
    ctx.stroke()

    const legs: { hx: number; hy: number; ph: number; near: boolean }[] = [
      { hx: hipF, hy: yF, ph: st.phase + 0.5, near: false },
      { hx: hipH, hy: yH, ph: st.phase, near: false },
      { hx: hipF, hy: yF, ph: st.phase, near: true },
      { hx: hipH, hy: yH, ph: st.phase + 0.5, near: true },
    ]
    const knees: number[] = []
    const drawLeg = (l: (typeof legs)[number]) => {
      const f = foot(l.hx, l.ph)
      const k = ik2(l.hx, l.hy, f.fx, f.fy, L1, L2, st.face) // knees point backward
      if (l.near) {
        const d = Math.atan2(k.fy - k.ky, k.fx - k.kx) - Math.atan2(k.ky - l.hy, k.kx - l.hx)
        knees.push(Math.abs(Math.atan2(Math.sin(d), Math.cos(d))))
      }
      ink(ctx, l.near ? c.text : c.muted, l.near ? 7 : 6)
      ctx.beginPath()
      ctx.moveTo(l.hx, l.hy)
      ctx.lineTo(k.kx, k.ky)
      ctx.lineTo(k.fx, k.fy)
      ctx.stroke()
      ink(ctx, l.near ? c.magenta : c.purple, l.near ? 3.5 : 3)
      ctx.stroke()
      ctx.fillStyle = c.text
      ctx.beginPath()
      ctx.arc(k.kx, k.ky, 4.5, 0, 7)
      ctx.arc(k.fx, k.fy, 4, 0, 7)
      ctx.fill()
    }
    legs.filter((l) => !l.near).forEach(drawLeg)

    // body
    const ang = Math.atan2(yF - yH, hipF - hipH)
    ctx.save()
    ctx.translate((hipF + hipH) / 2, (yF + yH) / 2)
    ctx.rotate(ang)
    const bw = Math.abs(hipF - hipH) + 30
    const bh = L1 * 0.62
    const bg = ctx.createLinearGradient(-bw / 2, 0, bw / 2, 0)
    bg.addColorStop(0, c.blue)
    bg.addColorStop(0.5, c.purple)
    bg.addColorStop(1, c.magenta)
    ctx.fillStyle = bg
    ctx.beginPath()
    ctx.roundRect(-bw / 2, -bh / 2 - 4, bw, bh, 9)
    ctx.fill()
    ink(ctx, c.text, 3)
    ctx.stroke()
    // head sensor on the front end
    const hxp = (bw / 2) * (st.face === 1 ? 1 : -1)
    ctx.fillStyle = c.cyan
    ctx.beginPath()
    ctx.roundRect(hxp - 8 + st.face * 4, -bh / 2 - 2, 14, bh - 6, 4)
    ctx.fill()
    ctx.stroke()
    ctx.restore()

    legs.filter((l) => l.near).forEach(drawLeg)

    // proprioception strip: knee-angle history
    if (knees.length === 2) {
      st.hist.push([knees[0], knees[1]])
      if (st.hist.length > 140) st.hist.shift()
    }
    const top = 50
    const ph = Math.min(90, H * 0.16)
    ctx.fillStyle = c.surface
    ctx.globalAlpha = 0.85
    ctx.fillRect(12, top, W - 24, ph)
    ctx.globalAlpha = 1
    ink(ctx, c.text, 1.5)
    ctx.strokeRect(12, top, W - 24, ph)
    ;[c.magenta, c.blue].forEach((col, j) => {
      ink(ctx, col, 2)
      ctx.beginPath()
      st.hist.forEach((v, i) => {
        const x = 14 + ((W - 28) * i) / 139
        const y = top + ph - 6 - ((v[j] - 0.2) / 1.5) * (ph - 24)
        i ? ctx.lineTo(x, Math.max(top + 2, Math.min(top + ph - 2, y))) : ctx.moveTo(x, y)
      })
      ctx.stroke()
    })
    ctx.fillStyle = c.text
    ctx.font = `14px ${c.font}`
    ctx.fillText('knee angles, felt not seen', 18, top + ph - 6)
  })

  return <canvas ref={ref} aria-label="Animated quadruped walking over rough ground toward your cursor" role="img" />
}
