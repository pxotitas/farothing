import { useState } from 'react'
import { Button } from '../../../components/ui/Button'
import { readStorage, writeStorage } from '../../../lib/storage'
import styles from '../Windows.module.css'

const MILESTONES: [number, string][] = [
  [1000, 'mil cliques em nada. isso vai no seu currículo?'],
  [500, 'você tá bem? pisca duas vezes.'],
  [100, 'cem! nada aconteceu, de novo, parabéns.'],
  [50, 'você sabe que não acontece nada né'],
  [10, 'tá gostando de nada?'],
  [1, 'nada aconteceu. como prometido.'],
]

export function NothingClicker() {
  const [clicks, setClicks] = useState(() => Number(readStorage('nada')) || 0)

  const click = () => {
    const next = clicks + 1
    setClicks(next)
    writeStorage('nada', String(next))
  }

  const message = MILESTONES.find(([min]) => clicks >= min)?.[1] ?? 'esse botão não faz nada.'

  return (
    <div className={styles.stack}>
      <p className={styles.big}>{clicks}</p>
      <Button onClick={click}>clique aqui pra nada</Button>
      <p className={styles.muted} aria-live="polite">
        {message}
      </p>
    </div>
  )
}
