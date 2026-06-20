import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Dish } from '@/types'
import { CATEGORY_MAP } from '@/utils/data'
import { formatPrice } from '@/utils/format'
import styles from './DishModal.module.css'

interface Props { dish: Dish | null; onClose: () => void }

const ease = [0.16, 1, 0.3, 1] as const

export default function DishModal({ dish, onClose }: Props) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', h)
    document.body.style.overflow = dish ? 'hidden' : ''
    return () => { document.removeEventListener('keydown', h); document.body.style.overflow = '' }
  }, [onClose, dish])

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          className={styles.backdrop}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <motion.div
            className={styles.modal}
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.28, ease }}
          >
            <div className={styles.imgWrap} style={{ background: CATEGORY_MAP[dish.cat].bg }}>
              {dish.imageUrl
                ? <img src={dish.imageUrl} alt={dish.name} className={styles.img} />
                : <div className={styles.imgFallback}><span className={styles.orb} style={{ background: CATEGORY_MAP[dish.cat].accent }} /></div>
              }
              <button className={styles.closeBtn} onClick={onClose} aria-label="Cerrar">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className={styles.body}>
              <span className={styles.catTag} style={{ background: CATEGORY_MAP[dish.cat].bg, color: CATEGORY_MAP[dish.cat].color }}>{CATEGORY_MAP[dish.cat].name}</span>
              <h2 className={styles.name}>{dish.name}</h2>
              {dish.desc && <p className={styles.desc}>{dish.desc}</p>}
              <div className={styles.priceRow}>
                <span className={styles.priceLbl}>Precio</span>
                <span className={styles.price}>{formatPrice(dish.price)}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}