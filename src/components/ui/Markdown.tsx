import { useMemo } from 'react'
import { renderMarkdown } from '../../lib/markdown'
import styles from './Markdown.module.css'

type Props = { source: string; resolve: (path: string) => string }

export function Markdown({ source, resolve }: Props) {
  const html = useMemo(() => renderMarkdown(source, resolve), [source, resolve])
  return <div className={styles.prose} dangerouslySetInnerHTML={{ __html: html }} />
}
