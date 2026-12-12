import { useEffect, useState } from 'react'
import { Button } from '../../../components/ui/Button'
import styles from '../Windows.module.css'

const STEPS = [
  'conectando no servidor de ram...',
  'negociando com a nuvem...',
  'pedindo ram emprestada pro vizinho...',
  'desfragmentando seus sentimentos...',
  'quase lá...',
  'quase lá mesmo...',
  'juro que tá quase...',
]

export function RamDownload() {
  const [progress, setProgress] = useState<number | null>(null)

  useEffect(() => {
    if (progress === null) return
    const timer = window.setTimeout(() => {
      setProgress((p) => {
        if (p === null) return p
        return p < 90 ? p + 3 + Math.random() * 9 : p + (99.99 - p) * 0.12
      })
    }, 380)
    return () => window.clearTimeout(timer)
  }, [progress])

  if (progress === null) {
    return (
      <div className={styles.stack}>
        <p>seu pc tá lento? baixa mais ram. 100% grátis, 0% vírus*</p>
        <Button onClick={() => setProgress(0)}>baixar 16gb de ram</Button>
        <small className={styles.muted}>*pode conter vírus</small>
      </div>
    )
  }

  const step = STEPS[Math.min(Math.floor(progress / 15), STEPS.length - 1)]

  return (
    <div className={styles.stack}>
      <div className={styles.progress} role="progressbar" aria-valuenow={Math.floor(progress)} aria-valuemin={0} aria-valuemax={100}>
        <span style={{ width: `${progress}%` }} />
      </div>
      <p className={styles.muted}>
        {progress.toFixed(progress < 99 ? 0 : 3)}% ~ {step}
      </p>
    </div>
  )
}
