import { useEffect, useRef, useState } from 'react'
import { asset } from '../../config'
import { readStorage, writeStorage } from '../../lib/storage'
import { isCoward } from './coward'
import { onFoxy } from './foxy'
import styles from './FoxyJumpscare.module.css'

const MIN_DELAY = 60_000
const MAX_DELAY = 360_000
const CLIP_MS = 2_000

export function FoxyJumpscare() {
  const [shot, setShot] = useState(0)
  const counter = useRef(0)
  const video = useRef<HTMLVideoElement>(null)

  useEffect(
    () =>
      onFoxy(() => {
        if (!isCoward()) setShot(++counter.current)
      }),
    [],
  )

  useEffect(() => {
    if (readStorage('foxy', sessionStorage)) return
    let timer: number | undefined

    const arm = () => {
      window.removeEventListener('pointerdown', arm)
      window.removeEventListener('keydown', arm)
      const delay = MIN_DELAY + Math.random() * (MAX_DELAY - MIN_DELAY)
      timer = window.setTimeout(() => {
        if (isCoward() || document.hidden) return
        writeStorage('foxy', '1', sessionStorage)
        setShot(++counter.current)
      }, delay)
    }

    window.addEventListener('pointerdown', arm)
    window.addEventListener('keydown', arm)
    return () => {
      window.removeEventListener('pointerdown', arm)
      window.removeEventListener('keydown', arm)
      window.clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    const el = video.current
    if (!shot || !el) return
    el.currentTime = 0
    el.play().catch(() => setShot(0))
    const stop = window.setTimeout(() => setShot(0), CLIP_MS)
    return () => window.clearTimeout(stop)
  }, [shot])

  if (!shot) return null

  return (
    <div className={styles.overlay} role="presentation">
      <video ref={video} src={asset('foxy.mp4')} playsInline preload="auto" />
    </div>
  )
}
