import { BRANCHES } from '../config'
import { fetchText, loadBranch, rawUrl } from './github'

export type Wallpaper = { path: string; nome: string; autor?: string; url: string; thumb: string }

const IMAGE = /\.(png|jpe?g|webp|gif|avif)$/i

const thumbFor = (url: string) =>
  `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=480&h=300&fit=cover&output=webp`

async function readMeta(commit: string, path: string) {
  try {
    const data = JSON.parse(await fetchText(rawUrl(commit, path))) as Record<string, unknown>
    return {
      nome: typeof data.nome === 'string' ? data.nome : undefined,
      autor: typeof data.autor === 'string' ? data.autor : undefined,
    }
  } catch {
    return {}
  }
}

export async function listWallpapers(): Promise<Wallpaper[]> {
  const { commit, files } = await loadBranch(BRANCHES.wallpapers)
  const available = new Set(files)
  const images = files.filter((path) => IMAGE.test(path)).sort()

  return Promise.all(
    images.map(async (path) => {
      const base = path.replace(IMAGE, '')
      const meta = available.has(`${base}.json`) ? await readMeta(commit, `${base}.json`) : {}
      const url = rawUrl(commit, path)
      return {
        path,
        nome: meta.nome ?? base.split('/').pop()!.replace(/[-_]+/g, ' '),
        autor: meta.autor,
        url,
        thumb: thumbFor(url),
      }
    }),
  )
}
