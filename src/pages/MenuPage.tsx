import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import type { Transition, Variants } from 'framer-motion'
import { useDishes } from '@/hooks/useDishes'
import { useToast } from '@/hooks/useToast'
import { CATEGORIES, CATEGORY_MAP } from '@/utils/data'
import type { CategoryId, Dish } from '@/types'
import Header from '@/components/Header'
import DishCard from '@/components/DishCard'
import DishModal from '@/components/DishModal'
import ToastStack from '@/components/ToastStack'
import styles from './MenuPage.module.css'

const ease: Transition['ease'] = [0.16, 1, 0.3, 1]

const heroContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}
const heroItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
}

const sectionContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}
const sectionHead: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
}

export default function MenuPage() {
  const { dishes, status } = useDishes()
  const { toasts, removeToast } = useToast()
  const [filters, setFilters] = useState<Set<CategoryId>>(new Set())
  const [selected, setSelected] = useState<Dish | null>(null)

  const toggle = useCallback((id: CategoryId) => {
    setFilters(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n })
  }, [])
  const clear = useCallback(() => setFilters(new Set()), [])

  const counts = Object.fromEntries(CATEGORIES.map(c => [c.id, dishes.filter(d => d.cat === c.id).length])) as Record<string, number>
  const presentCats = CATEGORIES.filter(c => dishes.some(d => d.cat === c.id))
  const visible = filters.size === 0 ? dishes : dishes.filter(d => filters.has(d.cat))
  const grouped = presentCats
    .filter(c => filters.size === 0 || filters.has(c.id))
    .map(c => ({ cat: c, items: visible.filter(d => d.cat === c.id) }))
    .filter(g => g.items.length > 0)

  return (
    <div className={styles.page}>
      <Header activeFilters={filters} onToggleFilter={toggle} onClearFilters={clear} dishCountByCategory={counts} />

      <div className={styles.heroWrap}>
        <motion.div className={styles.hero} initial="hidden" animate="show" variants={heroContainer}>
          <motion.div className={styles.heroArcWrap} aria-hidden="true" variants={heroItem}>
            <span className={styles.heroArc} />
          </motion.div>
          <motion.p className={styles.eyebrow} variants={heroItem}>Bienvenidos a</motion.p>
          <motion.h1 className={styles.heroTitle} variants={heroItem}>La Mesa <span>del Chef</span></motion.h1>
          <motion.p className={styles.heroSub} variants={heroItem}>Cocina costarricense con sabor de casa</motion.p>
          <motion.div className={styles.heroDeco} aria-hidden="true" variants={heroItem}>
            <span className={styles.decoLine} />
            <span className={styles.decoStar}>✦</span>
            <span className={styles.decoLine} />
          </motion.div>
        </motion.div>
      </div>

      <main className={styles.main}>
        {filters.size > 0 && (
          <div className={styles.chips}>
            {[...filters].map(id => {
              const cat = CATEGORY_MAP[id]
              return (
                <button key={id} className={styles.chip} onClick={() => toggle(id)}>
                  <span className={styles.chipDot} style={{ background: cat.accent }} />
                  {cat.name}
                  <span className={styles.chipX}>×</span>
                </button>
              )
            })}
          </div>
        )}

        {status === 'connecting'
          ? <div className={styles.loading}><div className={styles.spinner} /></div>
          : grouped.length === 0
            ? <div className={styles.empty}><p>No hay platillos en esta categoría.</p></div>
            : grouped.map(({ cat, items }) => (
                <motion.div
                  key={cat.id}
                  className={styles.section}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: false, amount: 0.15 }}
                  variants={sectionContainer}
                >
                  <motion.div className={styles.catRow} variants={sectionHead}>
                    <span className={styles.catDot} style={{ background: cat.accent, color: cat.accent }} />
                    <h2 className={styles.catName}>{cat.name}</h2>
                    <div className={styles.catLine} />
                  </motion.div>
                  <div className={styles.grid}>
                    {items.map((d, i) => (
                      <DishCard key={d.id} dish={d} index={i} onClick={() => setSelected(d)} />
                    ))}
                  </div>
                </motion.div>
              ))
        }
      </main>

      <DishModal dish={selected} onClose={() => setSelected(null)} />
      <ToastStack toasts={toasts} onRemove={removeToast} />
    </div>
  )
}