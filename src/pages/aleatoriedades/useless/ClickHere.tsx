import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './ClickHere.module.css'

const STEPS = [
  'verificando se você é humano...',
  'instalando barra de ferramentas do ask.com...',
  'baixando prêmio de 1 milhão...',
  'você é o visitante 1.000.000!!!',
  'preparando sua surpresa...',
  'quase...',
  'PRONTO!!!',
]

export function ClickHere() {
  const navigate = useNavigate()
  const [progress, setProgress] = useState<number | null>(null)

  useEffect(() => {
    if (progress === null) return
    if (progress >= 100) {
      const timer = window.setTimeout(() => navigate('/vai-passar-mal'), 700)
      return () => window.clearTimeout(timer)
    }
    const timer = window.setTimeout(() => setProgress((p) => Math.min((p ?? 0) + 4 + Math.random() * 10, 100)), 300)
    return () => window.clearTimeout(timer)
  }, [progress, navigate])

  if (progress === null) {
    return (
      <div className={styles.wrap}>
        <button type="button" className={styles.button} onClick={() => setProgress(0)}>
          <span>CLIQUE AQUI!!</span>
        </button>
        <small>parabéns! você ganhou um prêmio! (de verdade dessa vez)</small>
      </div>
    )
  }

  const step = STEPS[Math.min(Math.floor((progress / 100) * (STEPS.length - 1)), STEPS.length - 1)]

  return (
    <div className={styles.wrap}>
      <div
        className={styles.bar}
        role="progressbar"
        aria-valuenow={Math.floor(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="resgatando prêmio"
      >
        <span style={{ width: `${progress}%` }} />
      </div>
      <p aria-live="polite">
        {Math.floor(progress)}% ~ {step}
      </p>
    </div>
  )
}
