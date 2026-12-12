import styles from './Home.module.css'

const BUTTONS = [
  { label: 'farofa', sub: "'s cantinho", href: '#/' },
  { label: 'feito no vim', sub: '(mentira)', href: undefined },
  { label: 'best viewed', sub: 'em 800x600', href: undefined },
  { label: 'm3', sub: 'tonal spot', href: 'https://m3.material.io/' },
  { label: 'evangelion', sub: 'entra no robô caralho', href: undefined },
  { label: 'segredo', sub: 'não clica aq, porra', href: 'https://pxotitas.github.io/farothing/vai-passar-mal'  },
]

export function LinkButtons() {
  return (
    <ul className={styles.buttons}>
      {BUTTONS.map((button) => {
        const content = (
          <>
            <strong>{button.label}</strong>
            <span>{button.sub}</span>
          </>
        )
        return (
          <li key={button.label}>
            {button.href ? <a href={button.href}>{content}</a> : <span>{content}</span>}
          </li>
        )
      })}
    </ul>
  )
}
