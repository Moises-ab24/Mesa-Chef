import { useState, useRef } from 'react'
import styles from './ImageUpload.module.css'

interface Props {
  value: string
  onChange: (dataUrl: string) => void
  dishName?: string
}

const MAX_WIDTH = 900
const JPEG_QUALITY = 0.75

function compressToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const reader = new FileReader()

    reader.onload = () => {
      img.onload = () => {
        const scale = Math.min(1, MAX_WIDTH / img.width)
        const w = Math.round(img.width * scale)
        const h = Math.round(img.height * scale)

        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        if (!ctx) { reject(new Error('No se pudo procesar la imagen.')); return }
        ctx.drawImage(img, 0, 0, w, h)
        resolve(canvas.toDataURL('image/jpeg', JPEG_QUALITY))
      }
      img.onerror = () => reject(new Error('Imagen inválida.'))
      img.src = reader.result as string
    }
    reader.onerror = () => reject(new Error('No se pudo leer el archivo.'))
    reader.readAsDataURL(file)
  })
}

export default function ImageUpload({ value, onChange, dishName }: Props) {
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) return
    if (file.size > 8 * 1024 * 1024) {
      alert('La imagen no puede superar 8 MB.')
      return
    }
    setUploading(true)
    try {
      const dataUrl = await compressToDataUrl(file)
      onChange(dataUrl)
    } catch {
      alert('No se pudo procesar la imagen. Probá con otra.')
    } finally {
      setUploading(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  return (
    <div
      className={`${styles.zone} ${uploading ? styles.uploading : ''}`}
      onDragOver={e => e.preventDefault()}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      role="button"
      aria-label="Subir imagen del platillo"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className={styles.hidden}
        onChange={handleInput}
      />

      {value ? (
        <div className={styles.preview}>
          <img src={value} alt={dishName ?? 'Platillo'} className={styles.img} />
          <div className={styles.overlay}><span>Cambiar imagen</span></div>
        </div>
      ) : (
        <div className={styles.placeholder}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <path d="m21 15-5-5L5 21"/>
          </svg>
          <p>{uploading ? 'Procesando…' : <>Arrastrar imagen o <span>hacer clic</span></>}</p>
          <small>JPG, PNG, WebP · máx. 8 MB</small>
        </div>
      )}
    </div>
  )
}