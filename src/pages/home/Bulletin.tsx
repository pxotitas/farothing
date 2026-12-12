import styles from './Home.module.css'

const NOTES = [
  {
    date: '11/12/2026',
    text: 'site novo no ar!! foi feito com muito amor e pouquíssimo sono. se achar bug, finge que é feature.',
  },
  {
    date: '10/12/2026',
    text: 'descobri que dá pra centralizar div com grid. a vida nunca mais foi a mesma.',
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
