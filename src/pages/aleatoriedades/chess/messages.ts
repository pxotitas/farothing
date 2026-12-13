import type { Chess } from 'chess.js'
import type { EngineKind } from '../../../lib/stockfish'

type Level = {
  name: string
  engine: EngineKind
  options: Record<string, number>
  movetime: number
  hint: string
}

export const LEVELS: Level[] = [
  {
    name: 'batata',
    engine: 'lite',
    options: { 'Skill Level': 0, Hash: 16 },
    movetime: 150,
    hint: 'o stockfish jogando de olhos fechados e mão esquerda.',
  },
  {
    name: 'tiozão da praça',
    engine: 'lite',
    options: { 'Skill Level': 6, Hash: 16 },
    movetime: 400,
    hint: 'joga todo domingo e já ganhou de um padre uma vez.',
  },
  {
    name: 'professor de xadrez',
    engine: 'lite',
    options: { 'Skill Level': 14, Hash: 64 },
    movetime: 1000,
    hint: 'vai te corrigir até no jeito de segurar a peça.',
  },
  {
    name: 'skynet',
    engine: 'full',
    options: { 'Skill Level': 20, Hash: 256 },
    movetime: 5000,
    hint: 'stockfish completo, sem freio, 5 segundos por lance e memória de tudo. na primeira vez baixa uns 99mb de cérebro.',
  },
]

export const SKYNET_FALLBACK = { engine: 'lite' as const, options: { 'Skill Level': 20, Hash: 128 }, movetime: 5000 }

export function statusMessage(game: Chess, thinking: boolean, depth: number) {
  if (game.isCheckmate()) {
    return game.turn() === 'b'
      ? 'xeque-mate! você ganhou de um computador. printa e manda pro grupo.'
      : 'xeque-mate. o computador ganhou. ele tá rindo de você agora.'
  }
  if (game.isStalemate()) return 'afogamento. ninguém ganhou, todo mundo perdeu.'
  if (game.isDraw()) return 'empate. tipo um abraço meio sem graça.'
  if (thinking) {
    return depth > 0
      ? `o stockfish tá calculando... profundidade ${depth}`
      : 'o stockfish tá pensando... (fingindo, ele já sabe)'
  }
  if (game.inCheck()) return 'xeque! corre que é seu rei.'
  return game.history().length === 0 ? 'sua vez. sem pressão. (tem pressão)' : 'sua vez.'
}
