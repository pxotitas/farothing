import { BRANCHES } from '../config'
import { fetchText, loadBranch, rawUrl } from './github'

export type PostMeta = {
  slug: string
  titulo: string
  data: string
  resumo?: string
  tags: string[]
  capa?: string
  rascunho?: boolean
}

export type Post = { meta: PostMeta; markdown: string; base: string }

const POST_JSON = /^posts\/([^/]+)\/post\.json$/

function parseMeta(raw: unknown, slug: string): PostMeta | null {
  if (!raw || typeof raw !== 'object') return null
  const data = raw as Record<string, unknown>
  if (typeof data.titulo !== 'string' || typeof data.data !== 'string') return null
  return {
    slug,
    titulo: data.titulo,
    data: data.data,
    resumo: typeof data.resumo === 'string' ? data.resumo : undefined,
    tags: Array.isArray(data.tags) ? data.tags.filter((t): t is string => typeof t === 'string') : [],
    capa: typeof data.capa === 'string' ? data.capa : undefined,
    rascunho: data.rascunho === true,
  }
}

async function readMeta(commit: string, slug: string) {
  try {
    return parseMeta(JSON.parse(await fetchText(rawUrl(commit, `posts/${slug}/post.json`))), slug)
  } catch {
    return null
  }
}

export async function listPosts() {
  const { commit, files } = await loadBranch(BRANCHES.blog)
  const slugs = files.flatMap((path) => POST_JSON.exec(path)?.[1] ?? [])
  const metas = await Promise.all(slugs.map((slug) => readMeta(commit, slug)))
  const posts = metas
    .filter((meta): meta is PostMeta => meta !== null && !meta.rascunho)
    .sort((a, b) => b.data.localeCompare(a.data))
  return { commit, posts }
}

export async function loadPost(slug: string): Promise<Post | null> {
  const { commit, files } = await loadBranch(BRANCHES.blog)
  if (!files.includes(`posts/${slug}/post.json`) || !files.includes(`posts/${slug}/post.md`)) return null
  const [meta, markdown] = await Promise.all([
    readMeta(commit, slug),
    fetchText(rawUrl(commit, `posts/${slug}/post.md`)),
  ])
  if (!meta) return null
  return { meta, markdown, base: rawUrl(commit, `posts/${slug}/`) }
}

export const formatDate = (iso: string) => {
  const date = new Date(`${iso}T12:00:00`)
  return Number.isNaN(date.getTime())
    ? iso
    : date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
}
