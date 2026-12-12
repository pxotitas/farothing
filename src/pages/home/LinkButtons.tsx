import styles from './Home.module.css'

type LinkButton = { label: string; sub: string; small?: string; href?: string }

const BUTTONS: LinkButton[] = [
  { label: 'farofa', sub: 'de areia', href: '#/' },
  { label: 'feito no vim', sub: '(mentira)' },
  { label: 'best viewed', sub: 'em 800x600' },
  { label: 'm3', sub: 'tonal spot', href: 'https://m3.material.io/' },
  { label: 'evangelion', sub: 'entra no robô', small: 'caralho' },
  { label: 'segredo', sub: 'não clica aq, porra', href: '#/vai-passar-mal' },
]

export function LinkButtons() {
  return (
    <ul className={styles.buttons}>
      {BUTTONS.map((button) => {
        const content = (
          <>
            <strong>{button.label}</strong>
            <span>
              {button.sub}
              {button.small && <small> {button.small}</small>}
            </span>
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
