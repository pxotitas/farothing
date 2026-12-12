import { asset } from '../../config'
import styles from './Windows.module.css'

export function Skeleton() {
  return (
    <div className={styles.stack}>
      <img className={styles.gif} src={asset('aleatoriedades/esqueleto.gif')} alt="esqueleto dançando" loading="lazy" />
      <p className={styles.muted}>ele tá aqui desde 2003. ninguém sabe por quê.</p>
    </div>
  )
}
