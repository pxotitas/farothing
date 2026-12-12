import { REPO } from '../config'
import { readJson, writeJson } from './storage'

export type Snapshot = { commit: string; files: string[] }

export class BranchError extends Error {
  reason: 'missing' | 'offline'

  constructor(reason: 'missing' | 'offline') {
    super(reason)
    this.reason = reason
  }
}

const API = `https://api.github.com/repos/${REPO.owner}/${REPO.name}`
const loaded = new Map<string, Promise<Snapshot>>()

async function fetchSnapshot(branch: string): Promise<Snapshot> {
  const head = await fetch(`${API}/branches/${branch}`, { cache: 'no-store' })
  if (head.status === 404) throw new BranchError('missing')
  if (!head.ok) throw new BranchError('offline')
  const info = (await head.json()) as { commit: { sha: string; commit: { tree: { sha: string } } } }

  const treeRes = await fetch(`${API}/git/trees/${info.commit.commit.tree.sha}?recursive=1`)
  if (!treeRes.ok) throw new BranchError('offline')
  const tree = (await treeRes.json()) as { tree: { path: string; type: string }[] }

  return {
    commit: info.commit.sha,
    files: tree.tree.filter((entry) => entry.type === 'blob').map((entry) => entry.path),
  }
}

export function loadBranch(branch: string): Promise<Snapshot> {
  const existing = loaded.get(branch)
  if (existing) return existing

  const key = `snapshot:${branch}`
  const promise = fetchSnapshot(branch)
    .then((snapshot) => {
      writeJson(key, snapshot)
      return snapshot
    })
    .catch((error: unknown) => {
      const cached = readJson<Snapshot>(key)
      if (cached && !(error instanceof BranchError && error.reason === 'missing')) return cached
      loaded.delete(branch)
      throw error
    })

  loaded.set(branch, promise)
  return promise
}

export const rawUrl = (commit: string, path: string) =>
  `https://raw.githubusercontent.com/${REPO.owner}/${REPO.name}/${commit}/${path
    .split('/')
    .map(encodeURIComponent)
    .join('/')}`

export async function fetchText(url: string) {
  const res = await fetch(url)
  if (!res.ok) throw new BranchError('offline')
  return res.text()
}
