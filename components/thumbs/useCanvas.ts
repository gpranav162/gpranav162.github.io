'use client'

import { useEffect, useRef } from 'react'

export type Colors = { font: string; text: string; surface: string; accent: string; magenta: string; purple: string; blue: string; cyan: string; red: string; muted: string }
export type Pointer = { x: number; y: number; t: number } | null
export type Frame = { ctx: CanvasRenderingContext2D; W: number; H: number; dt: number; now: number; pointer: Pointer; active: boolean; c: Colors }

/**
 * Shared plumbing for the live panel thumbnails: sizes the canvas for the device pixel ratio,
 * tracks the pointer over the whole panel (the panel's link overlay sits on top of the canvas),
 * re-reads theme colours, pauses off-screen, and draws a single still frame for reduced motion.
 */
export function useCanvas(draw: (f: Frame) => void, setup?: (W: number, H: number) => void) {
  const ref = useRef<HTMLCanvasElement>(null)
  const drawRef = useRef(draw)
  drawRef.current = draw

  useEffect(() => {
    const cv = ref.current
    if (!cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return
    const host = (cv.closest('.panel') as HTMLElement) ?? cv
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

    let W = 0
    let H = 0
    const size = () => {
      const r = cv.getBoundingClientRect()
      const d = Math.min(devicePixelRatio || 1, 2)
      W = Math.max(1, r.width)
      H = Math.max(1, r.height)
      cv.width = Math.round(W * d)
      cv.height = Math.round(H * d)
      ctx.setTransform(d, 0, 0, d, 0, 0)
      setup?.(W, H)
    }
    size()

    const read = (s: CSSStyleDeclaration, k: string, fb: string) => s.getPropertyValue(k).trim() || fb
    let c = {} as Colors
    const readColors = () => {
      const s = getComputedStyle(document.documentElement)
      c = {
        font: getComputedStyle(document.body).fontFamily || 'cursive',
        text: read(s, '--text', '#0c0a14'),
        surface: read(s, '--surface', '#f7f4fb'),
        accent: read(s, '--accent', '#ff2a5c'),
        magenta: read(s, '--sv-magenta', '#ff2bb8'),
        purple: read(s, '--sv-purple', '#9b3dff'),
        blue: read(s, '--sv-blue', '#3557ff'),
        cyan: read(s, '--sv-cyan', '#31c8ff'),
        red: read(s, '--sv-red', '#ff2a5c'),
        muted: read(s, '--muted', '#5a5368'),
      }
    }
    readColors()

    let pointer: Pointer = null
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect()
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() }
    }
    const leave = () => (pointer = null)
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerdown', move)
    host.addEventListener('pointerleave', leave)

    let raf = 0
    let running = false
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.3, Math.max(0, (now - last) / 1000))
      last = now
      const active = !!pointer && now - pointer.t < 3500
      drawRef.current({ ctx, W, H, dt, now, pointer: active ? pointer : null, active, c })
      if (running) raf = requestAnimationFrame(tick)
    }
    const start = () => {
      if (running || reduce) return
      running = true
      last = performance.now()
      raf = requestAnimationFrame(tick)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }
    // one still frame (also the only frame for reduced motion)
    for (let i = 0; i < 90; i++) drawRef.current({ ctx, W, H, dt: 1 / 60, now: last + i * 16, pointer: null, active: false, c })

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()))
    io.observe(cv)
    const ro = new ResizeObserver(() => {
      size()
      if (!running) drawRef.current({ ctx, W, H, dt: 0, now: performance.now(), pointer: null, active: false, c })
    })
    ro.observe(cv)
    const mo = new MutationObserver(readColors)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const mq = matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', readColors)
    const vis = () => (document.hidden ? stop() : start())
    document.addEventListener('visibilitychange', vis)

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      mo.disconnect()
      mq.removeEventListener('change', readColors)
      document.removeEventListener('visibilitychange', vis)
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerdown', move)
      host.removeEventListener('pointerleave', leave)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return ref
}

export function ink(ctx: CanvasRenderingContext2D, color: string, w = 2.5) {
  ctx.strokeStyle = color
  ctx.lineWidth = w
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
}

/** Two-link inverse kinematics. Returns the knee position. bend = +1 / -1 picks the knee side. */
export function ik2(hx: number, hy: number, fx: number, fy: number, L1: number, L2: number, bend: number) {
  let dx = fx - hx
  let dy = fy - hy
  let d = Math.hypot(dx, dy)
  const dmax = (L1 + L2) * 0.999
  const dmin = Math.abs(L1 - L2) + 1
  if (d > dmax) {
    dx *= dmax / d
    dy *= dmax / d
    d = dmax
  }
  if (d < dmin) {
    dx *= dmin / d
    dy *= dmin / d
    d = dmin
  }
  const a = Math.atan2(dy, dx)
  const cosK = (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)
  const off = Math.acos(Math.max(-1, Math.min(1, cosK))) * bend
  return { kx: hx + L1 * Math.cos(a + off), ky: hy + L1 * Math.sin(a + off), fx: hx + dx, fy: hy + dy }
}
