import { Link } from 'react-router-dom'
import { BranchError } from '../../lib/github'
import styles from './LoadError.module.css'

export function LoadError({ error, what }: { error: unknown; what: string }) {
  if (error instanceof BranchError && error.reason === 'missing') {
    return (
      <div className={styles.empty}>
        <p>a branch ainda não existe no repositório. sem branch, sem {what}.</p>
        <Link to="/blog/como-postar">ver como criar</Link>
      </div>
    )
  }
  return (
    <p className={styles.muted}>
      o github não respondeu (talvez o limite de 60 consultas por hora tenha estourado). espera um pouquinho e
      recarrega.
    </p>
  )
}
