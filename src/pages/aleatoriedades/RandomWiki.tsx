import { useCallback, useEffect, useState } from 'react'
import { Button } from '../../components/ui/Button'
import styles from './Windows.module.css'

type Summary = {
  title: string
  extract: string
  thumbnail?: { source: string }
  content_urls: { desktop: { page: string } }
}

const ENDPOINT = 'https://pt.wikipedia.org/api/rest_v1/page/random/summary'

export function RandomWiki() {
  const [page, setPage] = useState<Summary | null>(null)
  const [state, setState] = useState<'loading' | 'ok' | 'error'>('loading')

  const fetchPage = useCallback(() => {
    fetch(ENDPOINT, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: Summary) => {
        setPage(data)
        setState('ok')
      })
      .catch(() => setState('error'))
  }, [])

  useEffect(fetchPage, [fetchPage])

  const load = () => {
    setState('loading')
    fetchPage()
  }

  return (
    <div className={styles.stack}>
      {state === 'error' && <p>a wikipédia não quis papo agora. tenta de novo.</p>}
      {state === 'loading' && <p className={styles.muted}>sorteando um artigo aleatório...</p>}
      {state === 'ok' && page && (
        <article className={styles.wiki}>
          {page.thumbnail && <img src={page.thumbnail.source} alt="" loading="lazy" />}
          <h3>{page.title}</h3>
          <p>{page.extract}</p>
          <a href={page.content_urls.desktop.page} target="_blank" rel="noreferrer">
            ler na wikipédia
          </a>
        </article>
      )}
      <Button onClick={load}>me dá outro</Button>
    </div>
  )
}
