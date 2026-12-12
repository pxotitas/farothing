import type { ButtonHTMLAttributes } from 'react'
import styles from './Button.module.css'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'primary' | 'tertiary' }

export function Button({ tone = 'primary', className, type = 'button', ...props }: Props) {
  return <button type={type} className={`${styles.button} ${styles[tone]} ${className ?? ''}`} {...props} />
}
