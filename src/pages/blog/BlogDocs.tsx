import { Link } from 'react-router-dom'
import { Box } from '../../components/ui/Box'
import { REPO } from '../../config'
import styles from './BlogDocs.module.css'

const repoUrl = `https://github.com/${REPO.owner}/${REPO.name}`

export function BlogDocs() {
  return (
    <>
      <Box title="como postar no blog" variant="tab">
        <p>
          o blog lê os posts direto da branch <code>blog</code> do{' '}
          <a href={`${repoUrl}/tree/blog`}>repositório</a>. postou lá, deu reload aqui, apareceu. sem build, sem deploy,
          sem drama.
        </p>
        <p>
          o jeito mais fácil é usar o <Link to="/blog/editor">editor de post</Link>: ele monta a pasta certinha e te dá
          um zip.
        </p>
      </Box>

      <Box title="1. como é um post" variant="tab">
        <p>cada post é uma pasta dentro de <code>posts/</code>. o nome da pasta vira o endereço do post.</p>
        <pre className={styles.code}>{`posts/
  meu-primeiro-post/
    post.json     obrigatório
    post.md       obrigatório
    capa.png      opcional, e qualquer outra imagem do post`}</pre>
        <p>
          o post acima fica em <code>#/blog/meu-primeiro-post</code>. use só letra minúscula, número e hífen no nome.
        </p>
      </Box>

      <Box title="2. o post.json" variant="tab">
        <pre className={styles.code}>{`{
  "titulo": "meu primeiro post",
  "data": "2026-12-11",
  "resumo": "uma frase que aparece na lista",
  "tags": ["design", "caos"],
  "capa": "capa.png",
  "rascunho": false
}`}</pre>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">campo</th>
              <th scope="col">obrigatório</th>
              <th scope="col">o que faz</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>titulo</code></td>
              <td>sim</td>
              <td>título do post</td>
            </tr>
            <tr>
              <td><code>data</code></td>
              <td>sim</td>
              <td>no formato <code>AAAA-MM-DD</code>. a lista ordena por ela, do mais novo pro mais velho</td>
            </tr>
            <tr>
              <td><code>resumo</code></td>
              <td>não</td>
              <td>aparece embaixo do título na lista</td>
            </tr>
            <tr>
              <td><code>tags</code></td>
              <td>não</td>
              <td>lista de palavras, aparecem como <code>#tag</code></td>
            </tr>
            <tr>
              <td><code>capa</code></td>
              <td>não</td>
              <td>nome de uma imagem que tá dentro da pasta do post</td>
            </tr>
            <tr>
              <td><code>rascunho</code></td>
              <td>não</td>
              <td><code>true</code> esconde o post da lista e do site</td>
            </tr>
          </tbody>
        </table>
      </Box>

      <Box title="3. o post.md" variant="tab">
        <p>
          é markdown normal (do tipo do github). quebra de linha simples vira quebra de linha de verdade. html perigoso
          é limpo antes de aparecer.
        </p>
        <pre className={styles.code}>{`# título grande
## subtítulo

texto com **negrito**, *itálico* e \`código\`.

- lista
- de coisas

> uma citação muito profunda

![descrição da imagem](foto.png)
[um link](https://exemplo.com)`}</pre>
        <p>
          imagem com caminho simples (tipo <code>foto.png</code>) é procurada dentro da pasta do post. link com{' '}
          <code>https://</code> funciona normal.
        </p>
      </Box>

      <Box title="4. subindo o post" variant="tab">
        <ol className={styles.steps}>
          <li>baixa o zip no editor e extrai. sai uma pasta com o nome do post.</li>
          <li>
            abre a <a href={`${repoUrl}/tree/blog/posts`}>pasta posts da branch blog</a> no github.
          </li>
          <li>
            clica em <strong>add file</strong> e depois em <strong>upload files</strong>.
          </li>
          <li>arrasta a pasta extraída inteira pra lá (o github não abre zip sozinho, por isso extrai antes).</li>
          <li>escreve uma mensagem tipo <code>post: meu primeiro post</code> e clica em commit.</li>
          <li>recarrega o blog. pronto, tá no ar.</li>
        </ol>
      </Box>

      <Box title="5. e os wallpapers?" variant="tab">
        <p>
          mesma ideia, na branch <code>wallpapers</code>. qualquer imagem (png, jpg, webp, gif, avif) vira um
          wallpaper. se quiser dar nome e autor, coloca um json com o mesmo nome do lado:
        </p>
        <pre className={styles.code}>{`aurora.png
aurora.json   { "nome": "aurora boreal", "autor": "farofa" }`}</pre>
      </Box>

      <Box title="se a branch ainda não existir" variant="tab">
        <p>cria ela vazia pelo terminal, uma vez só:</p>
        <pre className={styles.code}>{`git switch --orphan blog
git commit --allow-empty -m "chore: start blog branch"
git push -u origin blog
git switch main`}</pre>
        <p>
          o site consulta a api do github, que deixa 60 consultas por hora por conexão de internet. se estourar, ele mostra a
          última versão que conseguiu ler.
        </p>
      </Box>
    </>
  )
}
