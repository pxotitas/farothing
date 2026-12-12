import { marked } from 'marked'
import DOMPurify from 'dompurify'

const ABSOLUTE = /^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i

export function renderMarkdown(source: string, resolve: (path: string) => string): string {
  const html = marked.parse(source, { async: false, gfm: true, breaks: true })
  const clean = DOMPurify.sanitize(html)
  const doc = new DOMParser().parseFromString(`<div>${clean}</div>`, 'text/html')

  doc.querySelectorAll<HTMLImageElement>('img[src]').forEach((img) => {
    const src = img.getAttribute('src')!
    if (!ABSOLUTE.test(src)) img.setAttribute('src', resolve(src.replace(/^\.\//, '')))
    img.setAttribute('loading', 'lazy')
  })

  doc.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((a) => {
    const href = a.getAttribute('href')!
    if (!ABSOLUTE.test(href)) a.setAttribute('href', resolve(href.replace(/^\.\//, '')))
    if (!href.startsWith('#')) {
      a.setAttribute('target', '_blank')
      a.setAttribute('rel', 'noreferrer')
    }
  })

  return doc.body.firstElementChild!.innerHTML
}
