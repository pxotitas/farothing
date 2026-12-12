import type { CSSProperties } from 'react'
import type { Chess, Move, Square } from 'chess.js'
import type { ChessSound } from './sounds'

export type LastMove = { from: Square; to: Square; captured: boolean; serial: number }

const LAST = 'color-mix(in srgb, var(--md-tertiary) 45%, transparent)'
const SELECTED = 'color-mix(in srgb, var(--md-tertiary) 70%, transparent)'
const DOT = 'radial-gradient(circle, color-mix(in srgb, var(--md-on-surface) 45%, transparent) 18%, transparent 21%)'
const RING =
  'radial-gradient(circle, transparent 58%, color-mix(in srgb, var(--md-on-surface) 45%, transparent) 60%, color-mix(in srgb, var(--md-on-surface) 45%, transparent) 70%, transparent 72%)'
const CHECK = 'radial-gradient(circle, var(--md-error) 0%, color-mix(in srgb, var(--md-error) 40%, transparent) 55%, transparent 75%)'

export const POPS = ['nhac!', 'pow!', 'tchau!', 'comeu!', 'rip', 'xau xau']
export const pickPop = () => POPS[Math.floor(Math.random() * POPS.length)]

export function soundFor(game: Chess, move: Move): ChessSound {
  if (game.isCheckmate()) return game.turn() === 'b' ? 'win' : 'lose'
  if (game.isDraw()) return 'draw'
  if (game.inCheck()) return 'check'
  if (move.isPromotion()) return 'promote'
  if (move.isKingsideCastle() || move.isQueensideCastle()) return 'castle'
  if (move.isCapture()) return 'capture'
  return 'move'
}

function kingSquare(game: Chess, color: 'w' | 'b'): Square | null {
  for (const row of game.board()) {
    for (const cell of row) {
      if (cell?.type === 'k' && cell.color === color) return cell.square
    }
  }
  return null
}

export function buildSquareStyles(game: Chess, last: LastMove | null, selected: Square | null) {
  const styles: Record<string, CSSProperties> = {}

  if (last) {
    styles[last.from] = { backgroundColor: LAST }
    styles[last.to] = {
      backgroundColor: LAST,
      ...(last.captured && { animation: `${last.serial % 2 ? 'xadrez-hit-a' : 'xadrez-hit-b'} 420ms ease-out` }),
    }
  }

  if (game.inCheck()) {
    const king = kingSquare(game, game.turn())
    if (king) styles[king] = { ...styles[king], backgroundImage: CHECK }
  }

  if (selected) {
    styles[selected] = { ...styles[selected], backgroundColor: SELECTED }
    for (const move of game.moves({ square: selected, verbose: true })) {
      styles[move.to] = { ...styles[move.to], backgroundImage: move.isCapture() ? RING : DOT }
    }
  }

  return styles
}

export function squarePosition(square: Square) {
  const file = square.charCodeAt(0) - 97
  const rank = Number(square[1])
  return { left: `${file * 12.5}%`, top: `${(8 - rank) * 12.5}%` }
}
