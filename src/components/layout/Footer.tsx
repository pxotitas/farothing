import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <p>feito com react, typescript e zero supervisão adulta</p>
      <p>
        ícones <a href="https://pixelarticons.com">pixelarticons</a> ~ xadrez com{' '}
        <a href="https://github.com/nmrugg/stockfish.js">stockfish.js</a> (GPLv3)
      </p>
    </footer>
  )
}
