import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import type { CategoryId } from '@/types'
import { CATEGORIES } from '@/utils/data'
import styles from './Header.module.css'

interface Props {
  activeFilters?: Set<CategoryId>
  onToggleFilter?: (id: CategoryId) => void
  onClearFilters?: () => void
  dishCountByCategory?: Record<string, number>
  isAdmin?: boolean
  onSignOut?: () => void
}

export default function Header({ activeFilters, onToggleFilter, onClearFilters, dishCountByCategory, isAdmin = false, onSignOut }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const hasFilters = !!activeFilters?.size

  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  return (
    <header className={styles.header}>
      <Link to="/menu" className={styles.brand}>
        <svg className={styles.brandMark} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z"/>
          <path d="M6 17h12"/>
        </svg>
        <span className={styles.brandText}>La Mesa del Chef</span>
      </Link>

      <div className={styles.right}>
        {activeFilters !== undefined && onToggleFilter && (
          <div ref={ref} className={styles.filterWrap}>
            <button
              className={`${styles.filterBtn} ${hasFilters ? styles.filterOn : ''}`}
              onClick={() => setOpen(v => !v)}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="4" y1="6" x2="20" y2="6"/>
                <line x1="8" y1="12" x2="16" y2="12"/>
                <line x1="11" y1="18" x2="13" y2="18"/>
              </svg>
              <span>Filtrar</span>
              {hasFilters && <em className={styles.badge}>{activeFilters.size}</em>}
            </button>

            {open && (
              <div className={styles.drop}>
                <div className={styles.dropTop}>
                  <span>Categorías</span>
                  {hasFilters && <button className={styles.clearBtn} onClick={() => { onClearFilters?.(); setOpen(false) }}>Limpiar</button>}
                </div>
                {CATEGORIES.map(cat => {
                  const on = activeFilters.has(cat.id)
                  return (
                    <button key={cat.id} className={`${styles.dropRow} ${on ? styles.dropRowOn : ''}`} onClick={() => onToggleFilter(cat.id)}>
                      <span className={styles.dropDot} style={{ background: cat.accent }} />
                      <span className={styles.dropName}>{cat.name}</span>
                      <span className={styles.dropCnt}>{dishCountByCategory?.[cat.id] ?? 0}</span>
                      {on && <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#B8511F" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg>}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {isAdmin && (
          <button className={styles.outBtn} onClick={onSignOut}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Salir
          </button>
        )}
      </div>
    </header>
  )
}
