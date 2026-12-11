import { useState } from 'react'
import { readStorage, writeStorage } from '../../lib/storage'
import styles from './Sidebar.module.css'

function nextCount() {
  const previous = Number(readStorage('visitas')) || 4560
  const next = previous + 1 + Math.floor(Math.random() * 7)
  writeStorage('visitas', String(next))
  return next
}

export function VisitorCounter() {
  const [count] = useState(nextCount)
  const digits = String(count).padStart(6, '0').split('')

  return (
    <div className={styles.counter}>
      <p>você é o visitante número...</p>
      <div className={styles.digits} aria-label={`visitante número ${count}`}>
        {digits.map((digit, i) => (
          <span key={i} aria-hidden="true">
            {digit}
          </span>
        ))}
      </div>
      <small>(o contador é de mentira mas o carinho é de verdade)</small>
    </div>
  )
}
