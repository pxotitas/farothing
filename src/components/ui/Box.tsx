import type { ReactNode } from 'react'
import styles from './Box.module.css'

type Props = {
  title?: ReactNode
  variant?: 'gingham' | 'tab'
  className?: string
  children: ReactNode
}

export function Box({ title, variant = 'gingham', className, children }: Props) {
  return (
    <section className={`${styles.box} ${className ?? ''}`}>
      {title && (
        <h2 className={variant === 'gingham' ? styles.gingham : styles.tab}>
          <span>{title}</span>
        </h2>
      )}
      <div className={styles.body}>{children}</div>
    </section>
  )
}
