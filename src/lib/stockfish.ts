import { asset } from '../config'

export class StockfishEngine {
  private worker: Worker
  private pending: ((move: string) => void) | null = null

  constructor() {
    this.worker = new Worker(asset('stockfish/stockfish-19-lite-single.js'))
    this.worker.onmessage = (event: MessageEvent<string>) => {
      const line = String(event.data)
      if (line.startsWith('bestmove') && this.pending) {
        const resolve = this.pending
        this.pending = null
        resolve(line.split(' ')[1])
      }
    }
    this.send('uci')
    this.send('isready')
  }

  private send(command: string) {
    this.worker.postMessage(command)
  }

  setSkill(level: number) {
    this.send(`setoption name Skill Level value ${level}`)
  }

  bestMove(fen: string, movetime: number): Promise<string> {
    this.send('stop')
    return new Promise((resolve) => {
      this.pending = resolve
      this.send('ucinewgame')
      this.send(`position fen ${fen}`)
      this.send(`go movetime ${movetime}`)
    })
  }

  cancel() {
    this.pending = null
    this.send('stop')
  }

  dispose() {
    this.worker.terminate()
  }
}
