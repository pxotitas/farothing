import { strToU8, zipSync, type Zippable } from 'fflate'
import { toPostJson, type Draft, type DraftImage } from './draft'

export async function buildZip(draft: Draft, images: DraftImage[]) {
  const folder: Zippable = {
    'post.json': strToU8(`${JSON.stringify(toPostJson(draft), null, 2)}\n`),
    'post.md': strToU8(draft.markdown.endsWith('\n') ? draft.markdown : `${draft.markdown}\n`),
  }
  for (const image of images) {
    folder[image.name] = [new Uint8Array(await image.file.arrayBuffer()), { level: 0 }]
  }
  const zipped = zipSync({ [draft.slug]: folder })
  return new Blob([zipped.buffer as ArrayBuffer], { type: 'application/zip' })
}

export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
