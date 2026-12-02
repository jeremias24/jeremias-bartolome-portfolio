/**
 * A 3D sphere of product logos, drawn on a canvas (Magic UI "Icon Cloud"
 * style, no extra dependency - the logos are Simple Icons path data).
 *
 * - Spins slowly on its own; drag (or swipe sideways) to spin it by hand.
 * - Hover a logo for its name; click / tap it to bring it to the front and
 *   make it the focused skill (reported through onFocusChange).
 * - Arrow keys step the focus through the skills when the canvas has focus.
 * - Reduced motion: no auto-spin and no fling, focus still animates.
 *
 * The canvas is decorative for assistive tech: the parent renders the same
 * skills as a visually hidden list.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import type { Icon } from '@phosphor-icons/react'

export interface CloudItem {
  name: string
  group: string
  /** SVG path in a 24x24 viewBox, from Simple Icons. */
  path?: string
  /** Brand hex without '#', or undefined to use the text colour. */
  color?: string
  /** Shown, in the accent colour, when there is no logo. */
  fallback?: Icon
}

interface Props {
  items: CloudItem[]
  focused: number | null
  onFocusChange: (index: number | null) => void
}

const TILE = 44 // logo tile diameter at the front, in CSS px
const AUTO_SPIN = 0.0025 // radians per frame
const TAU = Math.PI * 2

/** Even spread of n points over a unit sphere (golden-angle spiral). */
function fibonacciSphere(n: number) {
  const pts: [number, number, number][] = []
  const golden = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < n; i++) {
    const y = n === 1 ? 0 : 1 - (i / (n - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const t = golden * i
    pts.push([Math.cos(t) * r, y, Math.sin(t) * r])
  }
  return pts
}

/** Yaw (around Y) then pitch (around X). +z faces the viewer. */
function rotate([x, y, z]: [number, number, number], yaw: number, pitch: number) {
  const x1 = x * Math.cos(yaw) + z * Math.sin(yaw)
  const z1 = -x * Math.sin(yaw) + z * Math.cos(yaw)
  const y2 = y * Math.cos(pitch) - z1 * Math.sin(pitch)
  const z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch)
  return [x1, y2, z2] as const
}

/** Shortest signed angle from a to b. */
function angleTo(a: number, b: number) {
  return ((((b - a) % TAU) + TAU + Math.PI) % TAU) - Math.PI
}

/**
 * Brand colour that reads on the current theme: near-black / near-white
 * marks use the text colour; in dark mode dark brand colours are mixed
 * toward white.
 */
function logoColor(hex: string | undefined, dark: boolean, fallback: string) {
  if (!hex) return fallback
  const n = parseInt(hex, 16)
  let [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  const luma = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  if (luma < 0.18 || luma > 0.85) return fallback
  if (dark && luma < 0.55) {
    const t = Math.min(0.6, (0.55 - luma) * 1.6)
    const lift = (c: number) => Math.round(c + (255 - c) * t)
    ;[r, g, b] = [lift(r), lift(g), lift(b)]
  }
  return `rgb(${r} ${g} ${b})`
}

/** Depth (-1 back .. 1 front) to opacity: the back half fades out fast, so
 *  the front reads clearly and the sphere doesn't look cluttered. A small
 *  set (one filter) isn't cluttered, so it fades less. */
function depthAlpha(z: number, count: number) {
  return count < 20
    ? 0.35 + 0.65 * ((z + 1) / 2)
    : 0.06 + 0.94 * Math.pow((z + 1) / 2, 1.8)
}

/** A black SVG image recoloured to `color` on a small offscreen canvas. */
function tint(img: HTMLImageElement, color: string) {
  const c = document.createElement('canvas')
  c.width = c.height = 96
  const g = c.getContext('2d')!
  g.drawImage(img, 0, 0, 96, 96)
  g.globalCompositeOperation = 'source-in'
  g.fillStyle = color
  g.fillRect(0, 0, 96, 96)
  return c
}

export function IconCloud({ items, focused, onFocusChange }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const tipRef = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState<number | null>(null)

  // Everything the animation loop touches lives in a ref, so a frame never
  // re-renders React; state is only set when the hovered item changes.
  const s = useRef({
    yaw: 0,
    pitch: -0.3,
    vYaw: AUTO_SPIN,
    vPitch: 0,
    target: null as null | { yaw: number; pitch: number },
    drag: null as null | { x: number; y: number; moved: number; id: number },
    hoverIndex: -1,
    projected: [] as { i: number; x: number; y: number; z: number; k: number }[],
    appear: 0,
  })
  const itemsRef = useRef(items)
  const focusRef = useRef(focused)
  const onFocusRef = useRef(onFocusChange)
  const paths = useRef(new Map<string, Path2D>())

  // Fallback icons are React components: render each once, hidden, turn the
  // SVG into an image, and tint it with the theme's accent when drawing.
  const fallbacks = useMemo(
    () => [...new Set(items.map((it) => it.fallback).filter((f): f is Icon => !!f))],
    [items],
  )
  const hiddenRef = useRef<HTMLDivElement>(null)
  const fallbackImgs = useRef(new Map<Icon, HTMLImageElement>())
  const tinted = useRef(new Map<Icon, { color: string; canvas: HTMLCanvasElement }>())
  useEffect(() => {
    const nodes = hiddenRef.current?.children
    fallbacks.forEach((F, idx) => {
      const svg = nodes?.[idx]?.querySelector('svg')
      if (!svg || fallbackImgs.current.has(F)) return
      const img = new Image()
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`
      img.onload = () => fallbackImgs.current.set(F, img)
    })
  }, [fallbacks])

  useEffect(() => {
    itemsRef.current = items
    s.current.appear = 0 // grow in when the set changes (filter)
  }, [items])
  useEffect(() => {
    onFocusRef.current = onFocusChange
  }, [onFocusChange])

  // Rotate so the focused point faces the viewer.
  useEffect(() => {
    focusRef.current = focused
    if (focused == null) return
    const pts = fibonacciSphere(itemsRef.current.length)
    const [x, y, z] = pts[focused] ?? [0, 0, 1]
    const yaw = Math.atan2(-x, z)
    const pitch = Math.atan2(y, Math.hypot(x, z))
    s.current.target = { yaw, pitch }
  }, [focused, items])

  useEffect(() => {
    const canvas = canvasRef.current!
    const wrap = wrapRef.current!
    const ctx = canvas.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    let visible = true
    let size = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      size = Math.min(wrap.clientWidth, 520)
      canvas.width = size * dpr
      canvas.height = size * dpr
      canvas.style.width = `${size}px`
      canvas.style.height = `${size}px`
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting)
      if (visible) raf ||= requestAnimationFrame(frame)
    })
    io.observe(canvas)

    const pathFor = (d: string) => {
      let p = paths.current.get(d)
      if (!p) paths.current.set(d, (p = new Path2D(d)))
      return p
    }

    function frame() {
      raf = 0
      if (!visible) return
      const st = s.current
      const list = itemsRef.current
      const css = getComputedStyle(canvas)
      const dark = document.documentElement.classList.contains('dark')
      const fg = css.getPropertyValue('--foreground').trim() || '#000'
      const card = css.getPropertyValue('--card').trim() || '#fff'
      const border = css.getPropertyValue('--border').trim() || '#ccc'
      const brand = css.getPropertyValue('--brand').trim() || '#1d64a8'

      // Motion: ease toward a focus target, else coast / auto-spin.
      if (st.target && !st.drag) {
        const dy = angleTo(st.yaw, st.target.yaw)
        const dp = st.target.pitch - st.pitch
        const ease = reduce.matches ? 1 : 0.12
        st.yaw += dy * ease
        st.pitch += dp * ease
        if (Math.abs(dy) < 0.001 && Math.abs(dp) < 0.001) {
          st.yaw = st.target.yaw
          st.pitch = st.target.pitch
          st.target = null
          st.vYaw = 0
          st.vPitch = 0
        }
      } else if (!st.drag) {
        const idle = focusRef.current == null && !reduce.matches ? AUTO_SPIN : 0
        st.vYaw += (idle - st.vYaw) * 0.02
        st.vPitch *= 0.95
        if (reduce.matches) st.vYaw = st.vPitch = 0
        st.yaw += st.vYaw
        st.pitch = Math.max(-1.3, Math.min(1.3, st.pitch + st.vPitch))
      }
      st.appear = Math.min(1, st.appear + (reduce.matches ? 1 : 0.05))

      // Project and sort back to front.
      // Fewer logos sit on a smaller sphere, so a single filter isn't sparse.
      const fill = Math.min(1, 0.5 + list.length / 50)
      const R = (size / 2 - TILE * 0.75) * fill * (0.75 + 0.25 * st.appear)
      const cx = size / 2
      const pts = fibonacciSphere(list.length)
      st.projected = pts
        .map((p, i) => {
          const [x, y, z] = rotate(p, st.yaw, st.pitch)
          const k = 0.55 + 0.45 * ((z + 1) / 2) // depth scale, 0.55..1
          return { i, x: cx + x * R, y: cx + y * R, z, k }
        })
        .sort((a, b) => a.z - b.z)

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, size, size)
      for (const { i, x, y, z, k } of st.projected) {
        const item = list[i]
        if (!item) continue
        const isFocus = focusRef.current === i
        const d = TILE * k * (isFocus ? 1.6 : 1)
        const isHover = st.hoverIndex === i
        ctx.globalAlpha = (isFocus ? 1 : depthAlpha(z, list.length)) * st.appear
        // Tile
        ctx.beginPath()
        ctx.arc(x, y, d / 2, 0, TAU)
        ctx.fillStyle = card
        ctx.fill()
        ctx.lineWidth = isFocus || isHover ? 2 : 1
        ctx.strokeStyle = isFocus || isHover ? brand : border
        ctx.stroke()
        // Logo, or the group's icon when there is none
        if (item.path) {
          const scale = (d * 0.56) / 24
          ctx.save()
          ctx.translate(x - 12 * scale, y - 12 * scale)
          ctx.scale(scale, scale)
          ctx.fillStyle = logoColor(item.color, dark, fg)
          ctx.fill(pathFor(item.path))
          ctx.restore()
        } else if (item.fallback) {
          const img = fallbackImgs.current.get(item.fallback)
          if (img) {
            let t = tinted.current.get(item.fallback)
            if (!t || t.color !== brand) {
              t = { color: brand, canvas: tint(img, brand) }
              tinted.current.set(item.fallback, t)
            }
            const w = d * 0.58
            ctx.drawImage(t.canvas, x - w / 2, y - w / 2, w, w)
          }
        }
      }
      ctx.globalAlpha = 1

      // Keep the hover tooltip glued to its moving logo.
      if (st.hoverIndex >= 0) {
        const p = st.projected.find((q) => q.i === st.hoverIndex)
        if (p && tipRef.current) {
          tipRef.current.style.left = `${p.x}px`
          tipRef.current.style.top = `${p.y - (TILE * p.k) / 2}px`
        }
      }

      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  /** Front-most logo under a point, or -1. */
  const hitTest = (x: number, y: number) => {
    const list = s.current.projected
    for (let j = list.length - 1; j >= 0; j--) {
      const p = list[j]
      if (!p) continue
      if (p.z < -0.2) break // back half: not clickable
      if (Math.hypot(x - p.x, y - p.y) <= (TILE * p.k) / 2) return p.i
    }
    return -1
  }

  const local = (e: React.PointerEvent) => {
    const r = canvasRef.current!.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  const setHoverIndex = (i: number) => {
    if (s.current.hoverIndex === i) return
    s.current.hoverIndex = i
    setHover(i < 0 ? null : i)
  }

  return (
    <div ref={wrapRef} className="icon-cloud">
      <div ref={hiddenRef} hidden>
        {fallbacks.map((F, idx) => (
          <span key={idx}>
            <F size={96} weight="duotone" color="#000" />
          </span>
        ))}
      </div>
      <div className="relative">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          role="application"
          aria-roledescription="3D skill cloud"
          aria-label="Skill cloud. Drag to spin, use left and right arrow keys to move between skills."
          className="icon-cloud-canvas"
          style={{ cursor: hover != null ? 'pointer' : 'grab' }}
          onPointerDown={(e) => {
            const { x, y } = local(e)
            s.current.drag = { x, y, moved: 0, id: e.pointerId }
            s.current.target = null
            canvasRef.current!.setPointerCapture(e.pointerId)
          }}
          onPointerMove={(e) => {
            const { x, y } = local(e)
            const d = s.current.drag
            if (d && d.id === e.pointerId) {
              const dx = x - d.x
              const dy = y - d.y
              d.moved += Math.abs(dx) + Math.abs(dy)
              s.current.vYaw = dx * 0.006
              s.current.vPitch = e.pointerType === 'mouse' ? dy * 0.006 : 0
              s.current.yaw += s.current.vYaw
              s.current.pitch = Math.max(
                -1.3,
                Math.min(1.3, s.current.pitch + s.current.vPitch),
              )
              d.x = x
              d.y = y
              if (d.moved > 6) setHoverIndex(-1)
              return
            }
            if (e.pointerType === 'mouse') setHoverIndex(hitTest(x, y))
          }}
          onPointerUp={(e) => {
            const d = s.current.drag
            s.current.drag = null
            if (!d || d.moved > 6) return // a drag, not a click
            const { x, y } = local(e)
            const i = hitTest(x, y)
            if (i >= 0) {
              onFocusRef.current(i === focusRef.current ? null : i)
            } else onFocusRef.current(null)
          }}
          onPointerCancel={() => (s.current.drag = null)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setHoverIndex(-1)}
          onKeyDown={(e) => {
            const n = itemsRef.current.length
            if (!n) return
            const cur = focusRef.current ?? -1
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
              e.preventDefault()
              onFocusRef.current((cur + 1) % n)
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
              e.preventDefault()
              onFocusRef.current((cur - 1 + n) % n)
            } else if (e.key === 'Escape') {
              onFocusRef.current(null)
            }
          }}
        />
        {hover != null && items[hover] && (
          <div ref={tipRef} className="skill-tip icon-cloud-tip">
            {items[hover].name}
          </div>
        )}
      </div>
    </div>
  )
}
