import { Link } from 'react-router-dom'
import { Heart, Music } from 'pixelarticons/react'
import styles from './Banner.module.css'

export function Banner() {
  return (
    <header className={styles.banner}>
      <Link to="/" className={styles.title}>
        <Music className={styles.note} aria-hidden="true" />
        farofa's cantinho
        <Heart className={styles.heart} aria-hidden="true" />
      </Link>
      <p className={styles.marquee} aria-hidden="true">
        <span>
          site em construção desde sempre ~ melhor visualizado em 800x600 e com fé ~ não repara a bagunça ~ assina o
          livro de visitas (não tem livro de visitas) ~
        </span>
      </p>
      <small className={styles.copy}>copyright © 2026 farofa. todos os direitos reservados (mentira)</small>
    </header>
  )
}
