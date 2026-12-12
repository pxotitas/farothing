import { Mail } from 'pixelarticons/react'
import { Box } from '../ui/Box'
import { VisitorCounter } from './VisitorCounter'
import { LINKS, asset } from '../../config'
import { useState } from 'react'
import styles from './Sidebar.module.css'

export function ProfileSidebar({ slotRef }: { slotRef: (el: HTMLDivElement | null) => void }) {
  const [hasPhoto, setHasPhoto] = useState(true)

  return (
    <aside className={styles.sidebar}>
      <div className={styles.photoFrame}>
        {hasPhoto ? (
          <img src={asset('home/shinji.jpg')} alt="shinji ikari, o representante oficial deste site" onError={() => setHasPhoto(false)} />
        ) : (
          <p className={styles.photoMissing}>
            cadê o shinji?
            <br />
            coloca em <code>public/home/shinji.jpg</code>
          </p>
        )}
      </div>

      <Box title="um recadinho">
        <p>bem-vindo ao meu cantinho!! juro que vou atualizar sempre (não vou)</p>
        <p>se perder, volta pra home. se perder de novo, aí é com você.</p>
        <a className={styles.mail} href={`mailto:${LINKS.email}`}>
          <Mail aria-hidden="true" />
          me manda um email
        </a>
      </Box>

      <VisitorCounter />
      <div ref={slotRef} className={styles.slot} />
    </aside>
  )
}
