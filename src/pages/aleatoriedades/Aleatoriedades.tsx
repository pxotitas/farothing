import { useEffect, useState, type ReactNode } from 'react'
import { Chess, Laugh, Globe, Video, Zap, Download, Cancel, Image, Skull, Gift } from 'pixelarticons/react'
import { XpWindow } from '../../components/ui/XpWindow'
import { asset } from '../../config'
import { ChessGame } from './chess/ChessGame'
import { Jokes } from './Jokes'
import { RandomWiki } from './RandomWiki'
import { FixedVideo } from './FixedVideo'
import { FleeButton } from './useless/FleeButton'
import { RamDownload } from './useless/RamDownload'
import { NothingClicker } from './useless/NothingClicker'
import { Skeleton } from './Skeleton'
import { ClickHere } from './useless/ClickHere'
import { RenanBouncer } from './renan/RenanBouncer'
import { renanPhotos } from './renan/photos'
import { SidebarPortal } from '../../components/layout/SidebarPortal'
import styles from './Aleatoriedades.module.css'

type WindowDef = {
  id: string
  title: string
  icon: ReactNode
  content: ReactNode
  wide?: boolean
  side?: 'left' | 'right'
}

const WINDOWS: WindowDef[] = [
  { id: 'xadrez', title: 'xadrez.exe', icon: <Chess />, wide: true, content: <ChessGame /> },
  { id: 'piadas', title: 'piadas_ruins.txt', icon: <Laugh />, content: <Jokes /> },
  { id: 'wiki', title: 'wikipédia aleatória', icon: <Globe />, content: <RandomWiki /> },
  { id: 'video', title: 'vídeo.avi', icon: <Video />, content: <FixedVideo /> },
  { id: 'fuga', title: 'botão fujão', icon: <Zap />, content: <FleeButton /> },
  { id: 'ram', title: 'baixar mais ram', icon: <Download />, content: <RamDownload /> },
  { id: 'nada', title: 'clique pra nada', icon: <Cancel />, content: <NothingClicker /> },
  { id: 'esqueleto', title: 'esqueleto.gif', icon: <Skull />, side: 'left', content: <Skeleton /> },
  { id: 'premio', title: 'PARABÉNS!!!.exe', icon: <Gift />, side: 'right', content: <ClickHere /> },
]

function usePageBackground() {
  useEffect(() => {
    const body = document.body
    body.dataset.page = 'aleatoriedades'
    const background = new URL(asset('aleatoriedades/bliss.jpg'), document.baseURI)
    body.style.setProperty('--page-bg', `url("${background.href}")`)
    return () => {
      delete body.dataset.page
      body.style.removeProperty('--page-bg')
    }
  }, [])
}

export function Aleatoriedades() {
  usePageBackground()
  const [closed, setClosed] = useState<string[]>([])
  const open = WINDOWS.filter((w) => !closed.includes(w.id))
  const hidden = WINDOWS.filter((w) => closed.includes(w.id))

  return (
    <>
      <div className={styles.desktop}>
        {open.map((w) => {
          const frame = (
            <XpWindow
              key={w.id}
              title={w.title}
              icon={w.icon}
              className={w.wide ? styles.wide : w.side ? styles[w.side] : undefined}
              onClose={() => setClosed((c) => [...c, w.id])}
            >
              {w.content}
            </XpWindow>
          )
          return w.side ? (
            <SidebarPortal key={w.id} side={w.side}>
              {frame}
            </SidebarPortal>
          ) : (
            frame
          )
        })}
        {renanPhotos.length === 0 && (
          <XpWindow title="renan.exe" icon={<Image />}>
            <p>o renan ainda não chegou. coloca as fotos dele em <code>src/assets/renan/</code> e ele aparece.</p>
          </XpWindow>
        )}
      </div>

      {hidden.length > 0 && (
        <nav className={styles.taskbar} aria-label="janelas fechadas">
          <span>janelas fechadas:</span>
          {hidden.map((w) => (
            <button key={w.id} type="button" onClick={() => setClosed((c) => c.filter((id) => id !== w.id))}>
              {w.icon}
              {w.title}
            </button>
          ))}
        </nav>
      )}

      <RenanBouncer />
    </>
  )
}
