import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Download, Trash } from 'pixelarticons/react'
import { Box } from '../../../components/ui/Box'
import { Button } from '../../../components/ui/Button'
import { Markdown } from '../../../components/ui/Markdown'
import { readJson, writeJson } from '../../../lib/storage'
import { emptyDraft, slugify, validate, type Draft, type DraftImage, type Field } from './draft'
import { buildZip, downloadBlob } from './buildZip'
import { ImageTray } from './ImageTray'
import styles from './BlogEditor.module.css'

const STORAGE_KEY = 'rascunho-post'
const FIELDS: Field[] = ['titulo', 'slug', 'data']

export function BlogEditor() {
  const [draft, setDraft] = useState<Draft>(() => ({ ...emptyDraft(), ...readJson<Draft>(STORAGE_KEY) }))
  const [images, setImages] = useState<DraftImage[]>([])
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [confirmReset, setConfirmReset] = useState(false)
  const [busy, setBusy] = useState(false)
  const textarea = useRef<HTMLTextAreaElement>(null)
  const cursor = useRef<number | null>(null)

  useEffect(() => {
    writeJson(STORAGE_KEY, draft)
  }, [draft])

  const update = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((d) => {
      const next = { ...d, [key]: value }
      if (key === 'titulo' && !d.slugTouched) next.slug = slugify(String(value))
      if (key === 'slug') next.slugTouched = true
      return next
    })
    setErrors((e) => ({
      ...e,
      ...(key in e && { [key]: undefined }),
      ...(key === 'titulo' && !draft.slugTouched && { slug: undefined }),
    }))
  }

  const check = (field: Field) => setErrors((e) => ({ ...e, [field]: validate(draft, field) ?? undefined }))

  const resolve = useCallback(
    (path: string) => images.find((image) => image.name === path)?.url ?? path,
    [images],
  )

  const insertImage = (name: string) => {
    const el = textarea.current
    const snippet = `\n![descrição da imagem](${name})\n`
    const at = cursor.current ?? draft.markdown.length
    update('markdown', `${draft.markdown.slice(0, at)}${snippet}${draft.markdown.slice(at)}`)
    cursor.current = at + snippet.length
    requestAnimationFrame(() => el?.focus())
  }

  const download = async () => {
    const found = Object.fromEntries(FIELDS.map((f) => [f, validate(draft, f) ?? undefined]))
    setErrors(found)
    const first = FIELDS.find((f) => found[f])
    if (first) {
      document.getElementById(`campo-${first}`)?.focus()
      return
    }
    setBusy(true)
    downloadBlob(await buildZip(draft, images), `${draft.slug}.zip`)
    setBusy(false)
  }

  const reset = () => {
    if (!confirmReset) {
      setConfirmReset(true)
      return
    }
    images.forEach((image) => URL.revokeObjectURL(image.url))
    setImages([])
    setDraft(emptyDraft())
    cursor.current = null
    setErrors({})
    setConfirmReset(false)
  }

  const field = (name: Field, label: string, input: ReactNode, help?: string) => (
    <div className={styles.field}>
      <label htmlFor={`campo-${name}`}>{label}</label>
      {input}
      {errors[name] ? (
        <span className={styles.error} id={`erro-${name}`}>
          {errors[name]}
        </span>
      ) : (
        help && <span className={styles.help}>{help}</span>
      )}
    </div>
  )

  return (
    <>
      <Box title="editor de post" variant="tab">
        <p>
          preenche, escreve, baixa o zip e sobe na branch <code>blog</code>. o passo a passo tá em{' '}
          <Link to="/blog/como-postar">como postar</Link>. o rascunho fica salvo neste navegador (as imagens não).
        </p>

        <div className={styles.grid}>
          {field(
            'titulo',
            'título',
            <input
              id="campo-titulo"
              value={draft.titulo}
              onChange={(e) => update('titulo', e.target.value)}
              onBlur={() => check('titulo')}
              aria-invalid={Boolean(errors.titulo)}
              aria-describedby={errors.titulo ? 'erro-titulo' : undefined}
              placeholder="por que eu amo easing"
            />,
          )}
          {field(
            'slug',
            'endereço (nome da pasta)',
            <input
              id="campo-slug"
              value={draft.slug}
              onChange={(e) => update('slug', e.target.value.toLowerCase())}
              onBlur={() => check('slug')}
              aria-invalid={Boolean(errors.slug)}
              aria-describedby={errors.slug ? 'erro-slug' : undefined}
              placeholder="por-que-eu-amo-easing"
            />,
            draft.slug ? `vai ficar em #/blog/${draft.slug}` : undefined,
          )}
          {field(
            'data',
            'data',
            <input
              id="campo-data"
              type="date"
              value={draft.data}
              onChange={(e) => update('data', e.target.value)}
              onBlur={() => check('data')}
              aria-invalid={Boolean(errors.data)}
            />,
          )}
          <div className={styles.field}>
            <label htmlFor="campo-tags">tags</label>
            <input
              id="campo-tags"
              value={draft.tags}
              onChange={(e) => update('tags', e.target.value)}
              placeholder="design, caos"
            />
            <span className={styles.help}>separadas por vírgula</span>
          </div>
          <div className={`${styles.field} ${styles.full}`}>
            <label htmlFor="campo-resumo">resumo</label>
            <input
              id="campo-resumo"
              value={draft.resumo}
              onChange={(e) => update('resumo', e.target.value)}
              placeholder="uma frase que aparece na lista de posts"
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="campo-capa">capa</label>
            <select id="campo-capa" value={draft.capa} onChange={(e) => update('capa', e.target.value)}>
              <option value="">sem capa</option>
              {images.map((image) => (
                <option key={image.name} value={image.name}>
                  {image.name}
                </option>
              ))}
            </select>
            <span className={styles.help}>adiciona imagens lá embaixo pra escolher</span>
          </div>
          <label className={styles.check}>
            <input type="checkbox" checked={draft.rascunho} onChange={(e) => update('rascunho', e.target.checked)} />
            rascunho (fica escondido no site)
          </label>
        </div>
      </Box>

      <Box title="texto" variant="tab">
        <div className={styles.split}>
          <div className={styles.field}>
            <label htmlFor="campo-markdown">markdown</label>
            <textarea
              id="campo-markdown"
              ref={textarea}
              value={draft.markdown}
              onChange={(e) => update('markdown', e.target.value)}
              onSelect={(e) => {
                cursor.current = e.currentTarget.selectionStart
              }}
              spellCheck
            />
          </div>
          <div className={styles.preview} aria-label="prévia">
            <span className={styles.previewLabel}>prévia</span>
            <Markdown source={draft.markdown} resolve={resolve} />
          </div>
        </div>
      </Box>

      <Box title="imagens" variant="tab">
        <ImageTray images={images} onChange={setImages} onInsert={insertImage} capa={draft.capa} onCapaRemoved={() => update('capa', '')} />
      </Box>

      <div className={styles.actions}>
        <Button onClick={download} disabled={busy}>
          <Download aria-hidden="true" />
          {busy ? 'montando o zip...' : 'baixar post (.zip)'}
        </Button>
        <Button tone="tertiary" onClick={reset} onBlur={() => setConfirmReset(false)}>
          <Trash aria-hidden="true" />
          {confirmReset ? 'certeza? clica de novo pra apagar o rascunho' : 'limpar rascunho'}
        </Button>
      </div>
    </>
  )
}
