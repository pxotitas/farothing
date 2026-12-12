import type { Chess } from 'chess.js'

export const LEVELS = [
  { name: 'batata', skill: 0, movetime: 150, hint: 'o stockfish jogando de olhos fechados e mão esquerda.' },
  { name: 'tiozão da praça', skill: 5, movetime: 300, hint: 'joga todo domingo e já ganhou de um padre uma vez.' },
  { name: 'professor de xadrez', skill: 12, movetime: 600, hint: 'vai te corrigir até no jeito de segurar a peça.' },
  { name: 'skynet', skill: 20, movetime: 1200, hint: 'não. só não.' },
] as const

export function statusMessage(game: Chess, thinking: boolean) {
  if (game.isCheckmate()) {
    return game.turn() === 'b' ? 'xeque-mate! você ganhou de um computador. printa e manda pro grupo.' : 'xeque-mate. o computador ganhou. ele tá rindo de você agora.'
  }
  if (game.isStalemate()) return 'afogamento. ninguém ganhou, todo mundo perdeu.'
  if (game.isDraw()) return 'empate. tipo um abraço meio sem graça.'
  if (thinking) return 'o stockfish tá pensando... (fingindo, ele já sabe)'
  if (game.inCheck()) return 'xeque! corre que é seu rei.'
  return game.history().length === 0 ? 'sua vez. sem pressão. (tem pressão)' : 'sua vez.'
}
