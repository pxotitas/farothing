import { useState, type DragEvent } from 'react'
import { Upload } from 'pixelarticons/react'
import { Button } from '../../../components/ui/Button'
import { fileName, type DraftImage } from './draft'
import styles from './BlogEditor.module.css'

type Props = {
  images: DraftImage[]
  capa: string
  onChange: (images: DraftImage[]) => void
  onInsert: (name: string) => void
  onCapaRemoved: () => void
}

export function ImageTray({ images, capa, onChange, onInsert, onCapaRemoved }: Props) {
  const [dragging, setDragging] = useState(false)

  const add = (files: FileList | null) => {
    if (!files) return
    const taken = new Set(images.map((image) => image.name))
    const added: DraftImage[] = []
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) continue
      let name = fileName(file.name)
      for (let i = 2; taken.has(name); i++) name = fileName(file.name).replace(/(\.\w+)$/, `-${i}$1`)
      taken.add(name)
      added.push({ name, file, url: URL.createObjectURL(file) })
    }
    onChange([...images, ...added])
  }

  const remove = (name: string) => {
    const image = images.find((i) => i.name === name)
    if (image) URL.revokeObjectURL(image.url)
    if (capa === name) onCapaRemoved()
    onChange(images.filter((i) => i.name !== name))
  }

  const onDrop = (event: DragEvent) => {
    event.preventDefault()
    setDragging(false)
    add(event.dataTransfer.files)
  }

  return (
    <>
      <label
        className={`${styles.drop} ${dragging ? styles.dragging : ''}`}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        <Upload aria-hidden="true" />
        <span>arrasta imagens aqui ou clica pra escolher</span>
        <input type="file" accept="image/*" multiple className="sr-only" onChange={(e) => add(e.target.files)} />
      </label>

      {images.length > 0 && (
        <ul className={styles.images}>
          {images.map((image) => (
            <li key={image.name}>
              <img src={image.url} alt="" />
              <code>{image.name}</code>
              <div className={styles.imageActions}>
                <Button onClick={() => onInsert(image.name)}>inserir no texto</Button>
                <Button tone="tertiary" onClick={() => remove(image.name)}>
                  tirar
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
