import { useState, type MouseEvent, type ReactNode } from 'react'
import { triggerFoxy } from '../fun/foxy'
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

  const onFrameClick = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement
    const onTitlebar = target.closest('header') === event.currentTarget.firstElementChild
    if ((event.target === event.currentTarget || onTitlebar) && !target.closest('button')) triggerFoxy()
  }

  return (
    <section className={`${styles.window} ${className ?? ''}`} aria-label={title} onClick={onFrameClick}>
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
