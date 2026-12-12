export type Draft = {
  titulo: string
  slug: string
  slugTouched: boolean
  data: string
  resumo: string
  tags: string
  capa: string
  rascunho: boolean
  markdown: string
}

export type DraftImage = { name: string; file: File; url: string }

export type Field = 'titulo' | 'slug' | 'data'

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export const today = () => {
  const now = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`
}

export const emptyDraft = (): Draft => ({
  titulo: '',
  slug: '',
  slugTouched: false,
  data: today(),
  resumo: '',
  tags: '',
  capa: '',
  rascunho: false,
  markdown: 'escreve aqui. **negrito**, *itálico*, listas, imagens, o que quiser.\n',
})

export function slugify(text: string) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
}

export function fileName(name: string) {
  const dot = name.lastIndexOf('.')
  const base = dot > 0 ? name.slice(0, dot) : name
  const ext = dot > 0 ? name.slice(dot + 1).toLowerCase() : 'png'
  return `${slugify(base) || 'imagem'}.${ext}`
}

export function validate(draft: Draft, field: Field): string | null {
  if (field === 'titulo' && !draft.titulo.trim()) return 'o post precisa de um título'
  if (field === 'slug' && !SLUG_PATTERN.test(draft.slug)) return 'só letra minúscula, número e hífen (tipo meu-post)'
  if (field === 'data' && !/^\d{4}-\d{2}-\d{2}$/.test(draft.data)) return 'escolhe uma data'
  return null
}

export function toPostJson(draft: Draft) {
  const tags = draft.tags
    .split(',')
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
  return {
    titulo: draft.titulo.trim(),
    data: draft.data,
    ...(draft.resumo.trim() && { resumo: draft.resumo.trim() }),
    ...(tags.length > 0 && { tags }),
    ...(draft.capa && { capa: draft.capa }),
    rascunho: draft.rascunho,
  }
}
