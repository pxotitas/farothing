import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Close, ExternalLink } from 'pixelarticons/react'
import { Button } from '../../components/ui/Button'
import type { Wallpaper } from '../../lib/wallpapers'
import styles from './Wallpapers.module.css'

type Props = {
  wallpapers: Wallpaper[]
  index: number
  onIndex: (index: number) => void
  onClose: () => void
}

export function Viewer({ wallpapers, index, onIndex, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const wallpaper = wallpapers[index]
  const step = (delta: number) => onIndex((index + delta + wallpapers.length) % wallpapers.length)

  useEffect(() => {
    const el = dialog.current
    el?.showModal()
    return () => el?.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      className={styles.viewer}
      aria-label={wallpaper.nome}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1)
        if (e.key === 'ArrowRight') step(1)
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <header>
        <h2>{wallpaper.nome}</h2>
        <button type="button" aria-label="fechar" onClick={onClose}>
          <Close aria-hidden="true" />
        </button>
      </header>
      <img src={wallpaper.url} alt={wallpaper.nome} />
      <footer>
        <span>{wallpaper.autor ? `por ${wallpaper.autor}` : 'autor desconhecido (foi o vento)'}</span>
        <div>
          {wallpapers.length > 1 && (
            <>
              <Button onClick={() => step(-1)} aria-label="anterior">
                <ChevronLeft aria-hidden="true" />
              </Button>
              <Button onClick={() => step(1)} aria-label="próximo">
                <ChevronRight aria-hidden="true" />
              </Button>
            </>
          )}
          <a className={styles.original} href={wallpaper.url} target="_blank" rel="noreferrer">
            <ExternalLink aria-hidden="true" />
            abrir original
          </a>
        </div>
      </footer>
    </dialog>
  )
}
