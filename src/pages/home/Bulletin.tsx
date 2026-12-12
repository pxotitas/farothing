import styles from './Home.module.css'

const NOTES = [
  {
    date: '11/12/2026',
    text: 'fiz mais uma merda aki, gostaram???',
  },
  {
    date: '10/12/2026',
    text: 'descobri que dá pra centralizar div com grid. lifechanging....',
  },
]

export function Bulletin() {
  return (
    <div className={styles.bulletinFrame}>
      <div className={styles.bulletin}>
        <h3>mural do farofa</h3>
        {NOTES.map((note) => (
          <article key={note.date}>
            <time>{note.date}</time>
            <p>{note.text}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
