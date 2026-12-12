import type { MouseEvent, ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Moon, Sun } from 'pixelarticons/react'
import { Box } from '../ui/Box'
import { useTheme } from '../../theme/context'
import { useCoward } from '../fun/coward'
import { LINKS } from '../../config'
import styles from './Sidebar.module.css'

function Item({ to, children }: { to: string; children: ReactNode }) {
  return (
    <li>
      <NavLink to={to} end className={({ isActive }) => (isActive ? styles.active : undefined)}>
        {children}
      </NavLink>
    </li>
  )
}

export function NavSidebar({ slotRef }: { slotRef: (el: HTMLDivElement | null) => void }) {
  const navigate = useNavigate()
  const { mode, toggle } = useTheme()
  const [coward, setCoward] = useCoward()

  const openSecret = (event: MouseEvent) => {
    if ((event.target as HTMLElement).closest('a, button, input, label')) return
    window.getSelection()?.removeAllRanges()
    navigate('/vai-passar-mal')
  }

  return (
    <aside className={styles.sidebar} onDoubleClick={openSecret}>
      <nav aria-label="principal">
        <Box title="navegação">
          <ul className={styles.nav}>
            <Item to="/">home</Item>
            <Item to="/aleatoriedades">aleatoriedades</Item>
            <Item to="/blog">blog</Item>
            <Item to="/wallpapers">wallpapers hub</Item>
          </ul>
        </Box>
      </nav>

      <Box title="pro blog">
        <ul className={styles.nav}>
          <Item to="/blog/como-postar">como postar</Item>
          <Item to="/blog/editor">editor de post</Item>
        </ul>
      </Box>

      <Box title="fora daqui">
        <ul className={styles.nav}>
          <li>
            <a href={LINKS.portfolio}>portfólio sério</a>
          </li>
          <li>
            <a href={LINKS.github}>github</a>
          </li>
        </ul>
      </Box>

      <Box title="ajustes">
        <button type="button" className={styles.toggle} onClick={toggle}>
          {mode === 'dark' ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
          {mode === 'dark' ? 'tema claro' : 'tema escuro'}
        </button>
        <label className={styles.check}>
          <input type="checkbox" checked={coward} onChange={(e) => setCoward(e.target.checked)} />
          modo covarde
        </label>
      </Box>

      <div ref={slotRef} className={styles.slot} />

      <div className={styles.void} aria-hidden="true">
        <span>aqui não tem nada</span>
      </div>
    </aside>
  )
}
