import { useEffect, useRef, useState } from 'react'
import { Chess, type Square } from 'chess.js'
import { Chessboard, type PieceDropHandlerArgs } from 'react-chessboard'
import { StockfishEngine } from '../../../lib/stockfish'
import { LEVELS, statusMessage } from './messages'
import { Button } from '../../../components/ui/Button'
import styles from './ChessGame.module.css'

export function ChessGame() {
  const [game] = useState(() => new Chess())
  const engine = useRef<StockfishEngine | null>(null)
  const [fen, setFen] = useState(game.fen())
  const [level, setLevel] = useState(1)
  const [thinking, setThinking] = useState(false)

  useEffect(() => {
    engine.current = new StockfishEngine()
    return () => engine.current?.dispose()
  }, [])

  useEffect(() => {
    engine.current?.setSkill(LEVELS[level].skill)
  }, [level])

  const sync = () => setFen(game.fen())

  const onPieceDrop = ({ sourceSquare, targetSquare }: PieceDropHandlerArgs) => {
    const chess = game
    if (!targetSquare || thinking || chess.turn() !== 'w') return false
    try {
      chess.move({ from: sourceSquare, to: targetSquare, promotion: 'q' })
    } catch {
      return false
    }
    sync()
    return true
  }

  useEffect(() => {
    const chess = game
    if (chess.turn() !== 'b' || chess.isGameOver() || !engine.current) return
    let cancelled = false
    const timer = window.setTimeout(async () => {
      setThinking(true)
      const uci = await engine.current!.bestMove(chess.fen(), LEVELS[level].movetime)
      if (cancelled) return
      setThinking(false)
      if (!uci || uci === '(none)') return
      try {
        chess.move({ from: uci.slice(0, 2) as Square, to: uci.slice(2, 4) as Square, promotion: uci[4] ?? 'q' })
      } catch {
        return
      }
      setFen(chess.fen())
    }, 250)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [fen, level, game])

  const restart = () => {
    engine.current?.cancel()
    setThinking(false)
    game.reset()
    sync()
  }

  const undo = () => {
    if (thinking) return
    game.undo()
    if (game.turn() === 'b') game.undo()
    sync()
  }

  return (
    <div className={styles.layout}>
      <div className={styles.board}>
        <Chessboard
          options={{
            id: 'farofa-xadrez',
            position: fen,
            onPieceDrop,
            boardOrientation: 'white',
            animationDurationInMs: 180,
            darkSquareStyle: { backgroundColor: 'var(--md-primary)' },
            lightSquareStyle: { backgroundColor: 'var(--md-primary-container)' },
            boardStyle: { border: '2px solid var(--md-on-primary-container)' },
          }}
        />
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
        </div>
        <p className={styles.hint}>você joga de brancas. arrasta a peça pra mover.</p>
      </div>
    </div>
  )
}
