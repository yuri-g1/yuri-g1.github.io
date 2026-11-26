import { useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

const CHARS = '01{}<>/=;:()[]*&$#abcdef0123456789'
const SIZE = 18

export function CodeField({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    let cols = 0
    let rows = 0
    let cells: { c: string; a: number }[] = []
    let raf = 0
    let last = 0
    const pointer = { x: -999, y: -999 }
    const pick = () => CHARS[(Math.random() * CHARS.length) | 0]

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(width / SIZE)
      rows = Math.ceil(height / SIZE)
      cells = Array.from({ length: cols * rows }, () => ({ c: pick(), a: Math.random() * 0.14 }))
      draw()
    }

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, width, height)
      ctx.font = `12px "Geist Mono Variable", ui-monospace, monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const cell = cells[y * cols + x]
          const px = x * SIZE + SIZE / 2
          const py = y * SIZE + SIZE / 2
          const d = Math.hypot(px - pointer.x, py - pointer.y)
          const boost = d < 140 ? (1 - d / 140) * 0.7 : 0
          ctx.fillStyle = `rgba(242,242,240,${Math.min(1, cell.a + boost)})`
          ctx.fillText(cell.c, px, py)
        }
      }
    }

    const tick = (t: number) => {
      raf = requestAnimationFrame(tick)
      if (t - last < 60) return
      last = t
      for (let i = 0; i < cells.length * 0.02; i++) {
        const cell = cells[(Math.random() * cells.length) | 0]
        cell.c = pick()
        cell.a = Math.random() < 0.06 ? 0.45 : Math.random() * 0.14
      }
      for (const cell of cells) if (cell.a > 0.14) cell.a *= 0.92
      draw()
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      pointer.x = e.clientX - r.left
      pointer.y = e.clientY - r.top
    }
    const onLeave = () => {
      pointer.x = -999
      pointer.y = -999
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    if (!reduce) {
      raf = requestAnimationFrame(tick)
      window.addEventListener('pointermove', onMove)
      document.addEventListener('pointerleave', onLeave)
    }
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [reduce])

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
