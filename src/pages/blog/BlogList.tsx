import { Link } from 'react-router-dom'
import { Box } from '../../components/ui/Box'
import { formatDate, listPosts } from '../../lib/blog'
import { rawUrl } from '../../lib/github'
import { useLoader } from '../../lib/useLoader'
import { LoadError } from '../../components/ui/LoadError'
import styles from './Blog.module.css'

export function BlogList() {
  const state = useLoader(listPosts, 'lista')

  return (
    <Box title="blog: textos que ninguém pediu" variant="tab">
      {state.status === 'loading' && <p className={styles.muted}>buscando os posts no github...</p>}
      {state.status === 'error' && <LoadError error={state.error} what="posts" />}
      {state.status === 'ok' && state.data.posts.length === 0 && (
        <div className={styles.empty}>
          <p>nenhum post ainda. o farofa tá com bloqueio criativo.</p>
          <Link to="/blog/editor">escrever o primeiro post</Link>
        </div>
      )}
      {state.status === 'ok' && state.data.posts.length > 0 && (
        <ul className={styles.list}>
          {state.data.posts.map((post) => (
            <li key={post.slug}>
              {post.capa && (
                <img src={rawUrl(state.data.commit, `posts/${post.slug}/${post.capa}`)} alt="" loading="lazy" />
              )}
              <div>
                <h3>
                  <Link to={`/blog/${post.slug}`}>{post.titulo}</Link>
                </h3>
                <p className={styles.meta}>
                  <time dateTime={post.data}>{formatDate(post.data)}</time>
                  {post.tags.length > 0 && <> ~ {post.tags.map((t) => `#${t}`).join(' ')}</>}
                </p>
                {post.resumo && <p>{post.resumo}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Box>
  )
}
