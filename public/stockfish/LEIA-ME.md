stockfish.js 19, de https://github.com/nmrugg/stockfish.js

- `stockfish-19-lite-single.*`: versão compacta (rede neural pequena), usada nos níveis batata, tiozão e professor
- `stockfish-19-single.*`: versão completa (rede neural grande, ~99mb), usada só no nível skynet e baixada só quando alguém escolhe ele

as duas são single-threaded porque o github pages não deixa ligar os headers de cross-origin isolation que a versão multi-thread precisa.

licença: GPLv3, texto completo em `Copying.txt`. código-fonte: https://github.com/nmrugg/stockfish.js

roda como web worker separado, o site só conversa com ele por mensagens UCI.
