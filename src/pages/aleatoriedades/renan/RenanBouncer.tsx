import { useCallback, useEffect, useRef, useState } from 'react'
import { renanPhotos } from './photos'
import styles from './RenanBouncer.module.css'


const WIDTH = 150
const HEIGHT = 150
const SPEED = 2.6
const COOLDOWN_MS = 300

type Bouncer = { id: number; src: string; x: number; y: number; vx: number; vy: number; hue: number }

function spawn(id: number): Bouncer {
  const angle = Math.PI / 6 + Math.random() * (Math.PI / 6)
  return {
    id,
    src: renanPhotos[Math.floor(Math.random() * renanPhotos.length)],
    x: Math.random() * Math.max(window.innerWidth - WIDTH, 0),
    y: Math.random() * Math.max(window.innerHeight - HEIGHT, 0),
    vx: Math.cos(angle) * SPEED * (Math.random() < 0.5 ? -1 : 1),
    vy: Math.sin(angle) * SPEED * (Math.random() < 0.5 ? -1 : 1),
    hue: 0,
  }
}

export function RenanBouncer() {
  const bouncers = useRef<Bouncer[]>([])
  const nodes = useRef(new Map<number, HTMLButtonElement>())
  const lastSpawn = useRef(0)
  const nextId = useRef(0)
  const [ids, setIds] = useState<Bouncer[]>([])

  const add = useCallback(() => {
    const now = performance.now()
    if (renanPhotos.length === 0 || now - lastSpawn.current < COOLDOWN_MS) return
    lastSpawn.current = now
    const bouncer = spawn(nextId.current++)
    bouncers.current.push(bouncer)
    setIds([...bouncers.current])
  }, [])

  useEffect(() => {
    add()
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0

    const tick = () => {
      const maxX = window.innerWidth - WIDTH
      const maxY = window.innerHeight - HEIGHT
      for (const b of bouncers.current) {
        if (!still) {
          b.x += b.vx
          b.y += b.vy
        }
        if (b.x <= 0 || b.x >= maxX) {
          b.vx = b.x <= 0 ? Math.abs(b.vx) : -Math.abs(b.vx)
          b.hue = (b.hue + 70) % 360
        }
        if (b.y <= 0 || b.y >= maxY) {
          b.vy = b.y <= 0 ? Math.abs(b.vy) : -Math.abs(b.vy)
          b.hue = (b.hue + 70) % 360
        }
        b.x = Math.min(Math.max(b.x, 0), Math.max(maxX, 0))
        b.y = Math.min(Math.max(b.y, 0), Math.max(maxY, 0))
        const node = nodes.current.get(b.id)
        if (node) {
          node.style.transform = `translate(${b.x}px, ${b.y}px)`
          node.style.filter = `hue-rotate(${b.hue}deg)`
        }
      }
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [add])

  if (ids.length === 0) return null

  return (
    <div className={styles.layer} aria-hidden="true">
      {ids.map((b) => (
        <button
          key={b.id}
          type="button"
          tabIndex={-1}
          className={styles.renan}
          style={{ width: WIDTH, height: HEIGHT }}
          ref={(node) => {
            if (node) nodes.current.set(b.id, node)
            else nodes.current.delete(b.id)
          }}
          onClick={add}
        >
          <img src={b.src} alt="" draggable={false} />
        </button>
      ))}
    </div>
  )
}
