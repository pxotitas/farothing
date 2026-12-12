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
        <h1>farofa gulu gulu</h1>
        <p>eu to vivo e respirando (por enquanto)</p>
      </section>

      <Box title="bem-vindo ao cantinho! aceita uma farofa?" variant="tab">
        <p>
          este é o <strong>farofa de areira</strong>, uma merda q a prego fudida fez pra mim (eu sei q é isso q vc ta pensando farofiski).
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
            oi, eu sou o farofa (brenno). web designer, front-end, motion designer e devops nas horas
            vagas, que são todas.
          </p>
          <p>
            gosto de design da apple, de material 3, de evangelion e de animação que tem easing decente. não gosto de slop e, de design de interface que não é intuitivo e de gente que não sabe o que quer.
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
