import { Link } from 'react-router-dom'
import { Box } from '../../components/ui/Box'
import { Clap } from './Clap'
import { Bulletin } from './Bulletin'
import { Calendar } from './Calendar'
import { LinkButtons } from './LinkButtons'
import styles from './Home.module.css'

export function Home() {
  return (
    <>
      <section className={styles.hero}>
        <h1>farofa</h1>
        <p>o farofa tá vivo e respirando (por enquanto)</p>
      </section>

      <Box title="bem-vindo ao cantinho! aceita um cafezinho?" variant="tab">
        <p>
          este é o <strong>farofa's cantinho</strong>, meu pedacinho da internet onde eu planto ideias, rego com café e
          colho bugs. tudo que você vê aqui saiu da minha cabeça, então qualquer problema reclama com ela.
        </p>
        <p>
          aqui tem um <Link to="/blog">blog</Link> com textos que ninguém pediu, um{' '}
          <Link to="/wallpapers">hub de wallpapers</Link> bonitos e uma página de{' '}
          <Link to="/aleatoriedades">aleatoriedades</Link> que eu não recomendo.
        </p>
        <Clap />
        <Bulletin />
      </Box>

      <div className={styles.split}>
        <Box title="quem é o farofa?" variant="tab">
          <p>
            oi, eu sou o farofa (nome de batismo: brenno). web designer, front-end, motion designer e devops nas horas
            vagas, que são todas.
          </p>
          <p>
            gosto de design da apple, de material 3, de evangelion e de animação que tem easing decente. não gosto de
            botão com gradiente arco-íris.
          </p>
          <p>
            quer saber mais? tem o <a href="https://anthophicous.github.io/">portfólio sério</a>, que é igual esse
            aqui só que sem graça.
          </p>
        </Box>
        <Calendar />
      </div>

      <Box title="troca de links!" variant="tab">
        <p>quer colocar seu botãozinho aqui? manda email. quer o meu? copia aí, ninguém tá olhando.</p>
        <LinkButtons />
      </Box>
    </>
  )
}
