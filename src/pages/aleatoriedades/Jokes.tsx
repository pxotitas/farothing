import { useEffect, useState } from 'react'
import { Button } from '../../components/ui/Button'
import { asset } from '../../config'
import styles from './Windows.module.css'

type Joke = { id: number; pergunta: string; resposta: string }

const pick = (jokes: Joke[], current?: Joke) => {
  const pool = jokes.length > 1 ? jokes.filter((j) => j.id !== current?.id) : jokes
  return pool[Math.floor(Math.random() * pool.length)]
}

export function Jokes() {
  const [jokes, setJokes] = useState<Joke[]>([])
  const [joke, setJoke] = useState<Joke>()
  const [revealed, setRevealed] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    fetch(asset('api/piadas.json'))
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: { piadas: Joke[] }) => {
        setJokes(data.piadas)
        setJoke(pick(data.piadas))
      })
      .catch(() => setFailed(true))
  }, [])

  const next = () => {
    setJoke(pick(jokes, joke))
    setRevealed(false)
  }

  if (failed) return <p>a api de piadas caiu. que piada.</p>
  if (!joke) return <p className={styles.muted}>carregando piada (a culpa não é minha)...</p>

  return (
    <div className={styles.stack}>
      <p className={styles.question}>{joke.pergunta}</p>
      {revealed ? (
        <p className={styles.answer}>{joke.resposta}</p>
      ) : (
        <Button tone="tertiary" onClick={() => setRevealed(true)}>
          revelar resposta (você foi avisado)
        </Button>
      )}
      <div className={styles.row}>
        <Button onClick={next}>outra (por favor não)</Button>
        <small className={styles.muted}>
          piada #{joke.id} de {jokes.length}
        </small>
      </div>
    </div>
  )
}
