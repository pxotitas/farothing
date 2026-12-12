import { useState, type ReactNode } from 'react'
import styles from './XpWindow.module.css'

type Props = {
  title: string
  icon?: ReactNode
  onClose?: () => void
  className?: string
  children: ReactNode
}

export function XpWindow({ title, icon, onClose, className, children }: Props) {
  const [minimized, setMinimized] = useState(false)

  return (
    <section className={`${styles.window} ${className ?? ''}`} aria-label={title}>
      <header className={styles.titlebar}>
        {icon && (
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
        )}
        <h2>{title}</h2>
        <div className={styles.controls}>
          <button
            type="button"
            aria-label={minimized ? 'restaurar' : 'minimizar'}
            aria-expanded={!minimized}
            onClick={() => setMinimized((m) => !m)}
          >
            <span className={minimized ? styles.restore : styles.minimize} />
          </button>
          {onClose && (
            <button type="button" aria-label="fechar" className={styles.close} onClick={onClose}>
              <span className={styles.x} />
            </button>
          )}
        </div>
      </header>
      {!minimized && <div className={styles.body}>{children}</div>}
    </section>
  )
}
