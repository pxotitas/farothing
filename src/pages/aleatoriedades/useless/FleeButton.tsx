import { useRef, useState } from 'react'
import { Button } from '../../../components/ui/Button'
import styles from '../Windows.module.css'

const TAUNTS = ['quase!', 'nem chegou perto', 'tenta de novo kkkk', 'tá lento hoje hein', 'o mouse tá bom?']

export function FleeButton() {
  const arena = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ left: 30, top: 50 })
  const [escapes, setEscapes] = useState(0)
  const [won, setWon] = useState(false)

  const flee = () => {
    const box = arena.current?.getBoundingClientRect()
    if (!box) return
    setPos({ left: Math.random() * Math.max(box.width - 110, 0), top: Math.random() * Math.max(box.height - 34, 0) })
    setEscapes((n) => n + 1)
  }

  return (
    <div className={styles.stack}>
      <div ref={arena} className={styles.arena}>
        <Button tone="tertiary" style={{ left: pos.left, top: pos.top }} onPointerEnter={flee} onClick={() => setWon(true)}>
          me clica
        </Button>
      </div>
      <p className={styles.muted} aria-live="polite">
        {won
          ? 'ok você conseguiu. provavelmente usou o teclado, trapaceiro.'
          : escapes > 0
            ? `${TAUNTS[escapes % TAUNTS.length]} (${escapes} fugas)`
            : 'é só clicar no botão. fácil.'}
      </p>
    </div>
  )
}
