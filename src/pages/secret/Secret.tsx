import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Music } from 'pixelarticons/react'
import { XpWindow } from '../../components/ui/XpWindow'
import { VIDEOS } from '../../config'
import { PrideFlag } from './PrideFlag'
import styles from './Secret.module.css'

export function Secret() {
  const navigate = useNavigate()

  useEffect(() => {
    const title = document.title
    document.title = 'vai passar mal'
    return () => {
      document.title = title
    }
  }, [])

  return (
    <div className={styles.page}>
      <PrideFlag className={styles.flag} />

      <div className={styles.stage}>
        <p className={styles.marquee} aria-hidden="true">
          <span>
            você achou a página secreta ~ vai passar mal ~ foi K.O. ~ não conta pra ninguém ~ você achou a página
            secreta ~ vai passar mal ~ foi K.O. ~ não conta pra ninguém ~
          </span>
        </p>

        <XpWindow title="vai_passar_mal.exe" icon={<Music />} onClose={() => navigate('/')} className={styles.window}>
          <div className={styles.construction} aria-hidden="true" />
          <div className={styles.player}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEOS.secret}?autoplay=1&rel=0`}
              title="pabllo vittar - K.O."
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className={styles.construction} aria-hidden="true" />
          <footer className={styles.status}>
            <span>tocando agora: pabllo vittar - K.O.</span>
            <Link to="/">voltar (covarde)</Link>
          </footer>
        </XpWindow>
      </div>
    </div>
  )
}
