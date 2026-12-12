import { useCallback } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Box } from '../../components/ui/Box'
import { Markdown } from '../../components/ui/Markdown'
import { formatDate, loadPost } from '../../lib/blog'
import { useLoader } from '../../lib/useLoader'
import { LoadError } from '../../components/ui/LoadError'
import styles from './Blog.module.css'

export function BlogPost() {
  const { slug = '' } = useParams()
  const state = useLoader(() => loadPost(slug), slug)
  const base = state.status === 'ok' && state.data ? state.data.base : ''
  const resolve = useCallback((path: string) => base + path, [base])

  if (state.status === 'loading') {
    return (
      <Box title="carregando..." variant="tab">
        <p className={styles.muted}>abrindo o post...</p>
      </Box>
    )
  }

  if (state.status === 'error') {
    return (
      <Box title="ih" variant="tab">
        <LoadError error={state.error} what="posts" />
      </Box>
    )
  }

  if (!state.data) {
    return (
      <Box title="post não encontrado" variant="tab">
        <div className={styles.empty}>
          <p>esse post não existe. ou existiu e o farofa apagou de vergonha.</p>
          <Link to="/blog">voltar pro blog</Link>
        </div>
      </Box>
    )
  }

  const { meta, markdown } = state.data

  return (
    <Box title={meta.titulo} variant="tab">
      <article>
        <p className={styles.meta}>
          <time dateTime={meta.data}>{formatDate(meta.data)}</time>
          {meta.tags.length > 0 && <> ~ {meta.tags.map((t) => `#${t}`).join(' ')}</>}
        </p>
        {meta.capa && <img className={styles.cover} src={resolve(meta.capa)} alt="" />}
        <Markdown source={markdown} resolve={resolve} />
        <p className={styles.back}>
          <Link to="/blog">voltar pro blog</Link>
        </p>
      </article>
    </Box>
  )
}
