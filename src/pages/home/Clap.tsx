import { useState } from 'react'
import { Hand } from 'pixelarticons/react'
import { readStorage, writeStorage } from '../../lib/storage'
import styles from './Home.module.css'

const REACTIONS = ['obrigado!!', 'de novo?', 'tá bom já', 'você não tem o que fazer?', 'ok eu te amo']

export function Clap() {
  const [count, setCount] = useState(() => Number(readStorage('palminhas')) || 0)

  const clap = () => {
    const next = count + 1
    setCount(next)
    writeStorage('palminhas', String(next))
  }

  return (
    <p className={styles.clap}>
      gostou do site? dá uma palminha (eu leio todas juro veyr)
      <button type="button" onClick={clap}>
        <Hand aria-hidden="true" />
        palminha
      </button>
      {count > 0 && (
        <span aria-live="polite">
          {count}x ~ {REACTIONS[Math.min(count - 1, REACTIONS.length - 1)]}
        </span>
      )}
    </p>
  )
}
