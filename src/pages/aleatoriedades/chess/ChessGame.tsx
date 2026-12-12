import { useEffect, useRef, useState } from 'react'
import { Chess, type Move, type Square } from 'chess.js'
import { Chessboard, type PieceDropHandlerArgs, type PieceHandlerArgs, type SquareHandlerArgs } from 'react-chessboard'
import { StockfishEngine } from '../../../lib/stockfish'
import { readStorage, writeStorage } from '../../../lib/storage'
import { LEVELS, statusMessage } from './messages'
import { playChessSound } from './sounds'
import { buildSquareStyles, pickPop, soundFor, squarePosition, type LastMove } from './effects'
import { Button } from '../../../components/ui/Button'
import styles from './ChessGame.module.css'

type Pop = { id: number; square: Square; text: string }

export function ChessGame() {
  const [game] = useState(() => new Chess())
  const engine = useRef<StockfishEngine | null>(null)
  const serial = useRef(0)
  const [fen, setFen] = useState(game.fen())
  const [level, setLevel] = useState(1)
  const [thinking, setThinking] = useState(false)
  const [last, setLast] = useState<LastMove | null>(null)
  const [selected, setSelected] = useState<Square | null>(null)
  const [pop, setPop] = useState<Pop | null>(null)
  const [shake, setShake] = useState(0)
  const [muted, setMuted] = useState(() => readStorage('xadrez-mudo') === '1')

  useEffect(() => {
    engine.current = new StockfishEngine()
    return () => engine.current?.dispose()
  }, [])

  useEffect(() => {
    engine.current?.setSkill(LEVELS[level].skill)
  }, [level])

  useEffect(() => {
    if (!pop) return
    const timer = window.setTimeout(() => setPop(null), 700)
    return () => window.clearTimeout(timer)
  }, [pop])

  const sound = (name: Parameters<typeof playChessSound>[0]) => {
    if (!muted) playChessSound(name)
  }

  const applied = (move: Move) => {
    serial.current += 1
    setLast({ from: move.from, to: move.to, captured: move.isCapture(), serial: serial.current })
    setSelected(null)
    if (move.isCapture()) setPop({ id: serial.current, square: move.to, text: pickPop() })
    if (game.inCheck()) setShake(serial.current)
    sound(soundFor(game, move))
    setFen(game.fen())
  }

  const tryMove = (from: Square, to: Square) => {
    if (thinking || game.turn() !== 'w') return false
    try {
      applied(game.move({ from, to, promotion: 'q' }))
      return true
    } catch {
      sound('illegal')
      return false
    }
  }

  const onPieceDrop = ({ sourceSquare, targetSquare }: PieceDropHandlerArgs) => {
    if (!targetSquare || targetSquare === sourceSquare) return false
    return tryMove(sourceSquare as Square, targetSquare as Square)
  }

  const onPieceDrag = ({ square, piece }: PieceHandlerArgs) => {
    if (square && piece.pieceType.startsWith('w') && game.turn() === 'w') setSelected(square as Square)
  }

  const onSquareClick = ({ square, piece }: SquareHandlerArgs) => {
    const target = square as Square
    const ownPiece = piece?.pieceType.startsWith('w') && game.turn() === 'w' && !thinking
    if (selected && !ownPiece) {
      if (game.moves({ square: selected, verbose: true }).some((m) => m.to === target)) tryMove(selected, target)
      else setSelected(null)
      return
    }
    setSelected(ownPiece && selected !== target ? target : null)
  }

  useEffect(() => {
    if (game.turn() !== 'b' || game.isGameOver() || !engine.current) return
    let cancelled = false
    const timer = window.setTimeout(async () => {
      setThinking(true)
      const uci = await engine.current!.bestMove(game.fen(), LEVELS[level].movetime)
      if (cancelled) return
      setThinking(false)
      if (!uci || uci === '(none)') return
      try {
        applied(game.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] ?? 'q' }))
      } catch {
        return
      }
    }, 250)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen, level, game])

  const resetFx = () => {
    setLast(null)
    setSelected(null)
    setPop(null)
  }

  const restart = () => {
    engine.current?.cancel()
    setThinking(false)
    game.reset()
    resetFx()
    setFen(game.fen())
  }

  const undo = () => {
    if (thinking) return
    game.undo()
    if (game.turn() === 'b') game.undo()
    resetFx()
    setFen(game.fen())
  }

  const toggleMute = () => {
    setMuted((m) => {
      writeStorage('xadrez-mudo', m ? '0' : '1')
      return !m
    })
  }

  return (
    <div className={styles.layout}>
      <div className={`${styles.board} ${shake ? (shake % 2 ? styles.shakeA : styles.shakeB) : ''}`}>
        <Chessboard
          options={{
            id: 'farofa-xadrez',
            position: fen,
            onPieceDrop,
            onPieceDrag,
            onSquareClick,
            onPieceDragCancel: () => setSelected(null),
            boardOrientation: 'white',
            animationDurationInMs: 260,
            squareStyles: buildSquareStyles(game, last, selected),
            darkSquareStyle: { backgroundColor: 'var(--md-primary)' },
            lightSquareStyle: { backgroundColor: 'var(--md-primary-container)' },
            boardStyle: { border: '2px solid var(--md-on-primary-container)' },
          }}
        />
        {pop && (
          <span key={pop.id} className={styles.pop} style={squarePosition(pop.square)} aria-hidden="true">
            {pop.text}
          </span>
        )}
      </div>

      <div className={styles.side}>
        <p className={styles.status} aria-live="polite">
          {statusMessage(game, thinking)}
        </p>

        <label className={styles.field}>
          dificuldade
          <select value={level} onChange={(e) => setLevel(Number(e.target.value))}>
            {LEVELS.map((l, i) => (
              <option key={l.name} value={i}>
                {l.name}
              </option>
            ))}
          </select>
        </label>
        <p className={styles.hint}>{LEVELS[level].hint}</p>

        <div className={styles.actions}>
          <Button onClick={restart}>novo jogo</Button>
          <Button onClick={undo}>desfazer (trapaça)</Button>
          <Button tone="tertiary" onClick={toggleMute} aria-pressed={!muted}>
            {muted ? 'som: desligado' : 'som: ligado'}
          </Button>
        </div>
        <p className={styles.hint}>você joga de brancas. arrasta a peça ou clica nela pra ver os lances.</p>
      </div>
    </div>
  )
}
