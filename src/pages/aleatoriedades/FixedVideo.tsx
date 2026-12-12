import { VIDEOS } from '../../config'
import styles from './Windows.module.css'

export function FixedVideo() {
  return (
    <div className={styles.stack}>
      <div className={styles.video}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEOS.aleatorio}?rel=0`}
          title="vídeo aleatório (que não é aleatório)"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
      <p className={styles.muted}>vídeo aleatório. escolhido aleatoriamente uma vez só, pra sempre.</p>
    </div>
  )
}
