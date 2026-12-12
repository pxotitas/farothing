import { useEffect, useRef } from 'react'

const STRIPES = ['#e40303', '#ff8c00', '#ffed00', '#008026', '#24408e', '#732982']
const SLICE = 4

export function PrideFlag({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = canvas.current
    const ctx = el?.getContext('2d')
    if (!el || !ctx) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      el.width = el.clientWidth * dpr
      el.height = el.clientHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time: number) => {
      const width = el.clientWidth
      const height = el.clientHeight
      const amplitude = height * 0.04
      const margin = amplitude * 2
      const stripe = (height - margin * 2) / STRIPES.length
      const t = time / 1000

      ctx.clearRect(0, 0, width, height)
      for (let x = 0; x < width; x += SLICE) {
        const phase = x * 0.008 - t * 2.4
        const lift = (x / width) * 0.8 + 0.2
        const offset = Math.sin(phase) * amplitude * lift
        const light = Math.cos(phase) * 0.22 * lift

        STRIPES.forEach((color, i) => {
          ctx.fillStyle = color
          ctx.fillRect(x, margin + offset + i * stripe, SLICE + 1, stripe + 1)
        })
        ctx.fillStyle = light > 0 ? `rgba(255,255,255,${light})` : `rgba(0,0,0,${-light})`
        ctx.fillRect(x, margin + offset, SLICE + 1, stripe * STRIPES.length)
      }

      if (!still) frame = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvas} className={className} aria-hidden="true" />
}
