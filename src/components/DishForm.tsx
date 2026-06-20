import { useState, useEffect } from 'react'
import type { Dish, CategoryId } from '@/types'
import { CATEGORIES } from '@/utils/data'
import ImageUpload from './ImageUpload'
import styles from './DishForm.module.css'

interface Props {
  editing: Dish | null
  onSave: (dish: Omit<Dish, 'id'>) => Promise<void>
  onCancel: () => void
}

const EMPTY = (): Omit<Dish, 'id'> => ({
  name: '', price: 0, cat: 'entrada', desc: '', imageUrl: '',
})

export default function DishForm({ editing, onSave, onCancel }: Props) {
  const [form, setForm] = useState<Omit<Dish, 'id'>>(EMPTY())
  const [errors, setErrors] = useState<Partial<Record<keyof Omit<Dish,'id'>, string>>>({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (editing) {
      const { id: _id, ...rest } = editing
      setForm(rest)
    } else {
      setForm(EMPTY())
    }
    setErrors({})
  }, [editing])

  const set = <K extends keyof typeof form>(key: K, value: typeof form[K]) => {
    setForm(prev => ({ ...prev, [key]: value }))
    setErrors(prev => ({ ...prev, [key]: undefined }))
  }

  const validate = (): boolean => {
    const errs: typeof errors = {}
    if (!form.name.trim()) errs.name = 'El nombre es obligatorio.'
    if (!form.price || form.price <= 0) errs.price = 'Ingresá un precio válido.'
    if (Object.keys(errs).length) { setErrors(errs); return false }
    return true
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setSaving(true)
    try {
      await onSave({ ...form, name: form.name.trim(), desc: form.desc.trim() })
    } finally {
      setSaving(false)
    }
  }

  const handleClear = () => {
    setForm(EMPTY())
    setErrors({})
    onCancel()
  }

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>
        {editing ? `Editando: ${editing.name}` : 'Agregar nuevo platillo'}
      </h2>

      <div className={styles.grid}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="f-name">Nombre del platillo *</label>
          <input
            id="f-name"
            className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
            placeholder="Ej: Pollo al ajillo"
            value={form.name}
            onChange={e => set('name', e.target.value)}
            maxLength={80}
          />
          {errors.name && <span className={styles.error}>{errors.name}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="f-price">Precio (₡) *</label>
          <input
            id="f-price"
            type="number"
            className={`${styles.input} ${errors.price ? styles.inputError : ''}`}
            placeholder="Ej: 4500"
            value={form.price || ''}
            onChange={e => set('price', Number(e.target.value))}
            min={1}
          />
          {errors.price && <span className={styles.error}>{errors.price}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="f-cat">Categoría *</label>
          <select
            id="f-cat"
            className={styles.select}
            value={form.cat}
            onChange={e => set('cat', e.target.value as CategoryId)}
          >
            {CATEGORIES.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className={`${styles.field} ${styles.fullCol}`}>
          <label className={styles.label} htmlFor="f-desc">Descripción</label>
          <textarea
            id="f-desc"
            className={styles.textarea}
            placeholder="Ingredientes o descripción del platillo…"
            value={form.desc}
            onChange={e => set('desc', e.target.value)}
            rows={3}
            maxLength={200}
          />
        </div>

        <div className={`${styles.field} ${styles.fullCol}`}>
          <label className={styles.label}>Imagen del platillo</label>
          <ImageUpload
            value={form.imageUrl ?? ''}
            onChange={url => set('imageUrl', url)}
            dishName={form.name}
          />
        </div>
      </div>

      <div className={styles.actions}>
        <button
          className={`${styles.btn} ${styles.btnPrimary}`}
          onClick={handleSubmit}
          disabled={saving}
        >
          {saving ? 'Guardando…' : editing ? 'Guardar cambios' : 'Agregar platillo'}
        </button>
        <button
          className={`${styles.btn} ${styles.btnSecondary}`}
          onClick={handleClear}
          disabled={saving}
        >
          {editing ? 'Cancelar' : 'Limpiar'}
        </button>
      </div>
    </div>
  )
}