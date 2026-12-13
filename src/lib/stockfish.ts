import { asset } from '../config'

export type EngineKind = 'lite' | 'full'

export const ENGINE_FILES: Record<EngineKind, { js: string; wasm: string; bytes: number }> = {
  lite: {
    js: 'stockfish/stockfish-19-lite-single.js',
    wasm: 'stockfish/stockfish-19-lite-single.wasm',
    bytes: 1_845_971,
  },
  full: {
    js: 'stockfish/stockfish-19-single.js',
    wasm: 'stockfish/stockfish-19-single.wasm',
    bytes: 99_169_054,
  },
}

type Search = { resolve: (move: string) => void; onDepth?: (depth: number) => void }

export class StockfishEngine {
  readonly kind: EngineKind
  private worker: Worker
  private search: Search | null = null
  private searching = false
  private stale = 0

  constructor(kind: EngineKind) {
    this.kind = kind
    this.worker = new Worker(asset(ENGINE_FILES[kind].js))
    this.worker.onmessage = (event: MessageEvent<string>) => this.receive(String(event.data))
    this.send('uci')
  }

  private receive(line: string) {
    if (line.startsWith('info') && this.search?.onDepth) {
      const depth = / depth (\d+)/.exec(line)?.[1]
      if (depth) this.search.onDepth(Number(depth))
      return
    }
    if (!line.startsWith('bestmove')) return
    if (this.stale > 0) {
      this.stale -= 1
      return
    }
    this.searching = false
    const search = this.search
    this.search = null
    search?.resolve(line.split(' ')[1])
  }

  private send(command: string) {
    this.worker.postMessage(command)
  }

  configure(options: Record<string, string | number>) {
    for (const [name, value] of Object.entries(options)) this.send(`setoption name ${name} value ${value}`)
    this.send('isready')
  }

  newGame() {
    this.cancel()
    this.send('ucinewgame')
    this.send('isready')
  }

  bestMove(fen: string, movetime: number, onDepth?: (depth: number) => void): Promise<string> {
    this.cancel()
    return new Promise((resolve) => {
      this.search = { resolve, onDepth }
      this.searching = true
      this.send(`position fen ${fen}`)
      this.send(`go movetime ${movetime}`)
    })
  }

  cancel() {
    if (this.searching) {
      this.stale += 1
      this.searching = false
      this.send('stop')
    }
    this.search = null
  }

  dispose() {
    this.worker.terminate()
  }
}

export async function preloadEngine(kind: EngineKind, onProgress: (ratio: number) => void) {
  const file = ENGINE_FILES[kind]
  const res = await fetch(asset(file.wasm))
  if (!res.ok || !res.body) throw new Error(`stockfish ${res.status}`)
  const total = Number(res.headers.get('content-length')) || file.bytes
  const reader = res.body.getReader()
  let loaded = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    loaded += value.byteLength
    onProgress(Math.min(loaded / total, 1))
  }
  onProgress(1)
}
