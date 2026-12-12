import { useState } from 'react'
import { Box } from '../../components/ui/Box'
import { LoadError } from '../../components/ui/LoadError'
import { useLoader } from '../../lib/useLoader'
import { listWallpapers } from '../../lib/wallpapers'
import { Viewer } from './Viewer'
import styles from './Wallpapers.module.css'

export function Wallpapers() {
  const state = useLoader(listWallpapers, 'wallpapers')
  const [open, setOpen] = useState<number | null>(null)

  return (
    <Box title="wallpapers hub" variant="tab">
      <p>wallpapers bonitos pra deixar seu pc mais bonito que você. clica pra ver grande e baixar.</p>
      {state.status === 'loading' && <p className={styles.muted}>buscando wallpapers no github...</p>}
      {state.status === 'error' && <LoadError error={state.error} what="wallpapers" />}
      {state.status === 'ok' && state.data.length === 0 && (
        <p className={styles.empty}>nenhum wallpaper ainda. a galeria tá tão vazia quanto minha geladeira.</p>
      )}
      {state.status === 'ok' && state.data.length > 0 && (
        <>
          <ul className={styles.grid}>
            {state.data.map((wallpaper, i) => (
              <li key={wallpaper.path}>
                <button type="button" onClick={() => setOpen(i)}>
                  <img
                    src={wallpaper.thumb}
                    alt=""
                    loading="lazy"
                    onError={(e) => {
                      if (e.currentTarget.src !== wallpaper.url) e.currentTarget.src = wallpaper.url
                    }}
                  />
                  <span>{wallpaper.nome}</span>
                </button>
              </li>
            ))}
          </ul>
          {open !== null && (
            <Viewer wallpapers={state.data} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
          )}
        </>
      )}
    </Box>
  )
}
