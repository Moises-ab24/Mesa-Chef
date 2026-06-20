import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useDishes } from '@/hooks/useDishes'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/hooks/useToast'
import { CATEGORY_MAP } from '@/utils/data'
import { formatPrice } from '@/utils/format'
import type { Dish } from '@/types'
import Header from '@/components/Header'
import DishForm from '@/components/DishForm'
import ToastStack from '@/components/ToastStack'
import styles from './AdminPage.module.css'

const ease = [0.16, 1, 0.3, 1] as const

const statsContainer: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } }
const statItem: Variants = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } } }

export default function AdminPage() {
  const { dishes, addDish, updateDish, deleteDish } = useDishes()
  const { signOut } = useAuth()
  const { toasts, addToast, removeToast } = useToast()
  const [editing, setEditing] = useState<Dish | null>(null)
  const [formOpen, setFormOpen] = useState(false)

  const cats = [...new Set(dishes.map(d => d.cat))]
  const avg = dishes.length ? Math.round(dishes.reduce((s, d) => s + d.price, 0) / dishes.length) : 0
  const grouped = cats.map(id => ({ cat: CATEGORY_MAP[id], items: dishes.filter(d => d.cat === id) }))

  const save = async (data: Omit<Dish, 'id'>) => {
    try {
      if (editing) { await updateDish(editing.id, data); addToast('Platillo actualizado.', 'success') }
      else { await addDish(data); addToast('Platillo agregado.', 'success') }
      setEditing(null)
      setFormOpen(false)
    } catch { addToast('Error al guardar.', 'error') }
  }

  const startEdit = (dish: Dish) => {
    setEditing(dish)
    setFormOpen(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const startNew = () => { setEditing(null); setFormOpen(true) }
  const closeForm = () => { setEditing(null); setFormOpen(false) }

  const del = async (dish: Dish) => {
    if (!confirm(`¿Eliminar "${dish.name}"?`)) return
    try { await deleteDish(dish.id); addToast('Platillo eliminado.', 'info') }
    catch { addToast('Error al eliminar.', 'error') }
  }

  return (
    <div className={styles.page}>
      <Header isAdmin onSignOut={signOut} />
      <main className={styles.main}>
        <motion.div className={styles.stats} initial="hidden" animate="show" variants={statsContainer}>
          <motion.div className={styles.statCard} variants={statItem}><span className={styles.statVal}>{dishes.length}</span><span className={styles.statLbl}>Platillos</span></motion.div>
          <motion.div className={styles.statCard} variants={statItem}><span className={styles.statVal}>{cats.length}</span><span className={styles.statLbl}>Categorías</span></motion.div>
          <motion.div className={styles.statCard} variants={statItem}><span className={styles.statVal}>{formatPrice(avg)}</span><span className={styles.statLbl}>Precio promedio</span></motion.div>
        </motion.div>

        <div className={styles.listWrap}>
          <div className={styles.listHead}>
            <h2 className={styles.listTitle}>Platillos registrados <span className={styles.listCount}>({dishes.length})</span></h2>
            <div className={styles.listHeadActs}>
              {!formOpen && (
                <motion.button className={styles.btnAdd} onClick={startNew} whileTap={{ scale: 0.96 }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  Agregar platillo
                </motion.button>
              )}
            </div>
          </div>

          <AnimatePresence>
            {formOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease }}
                style={{ overflow: 'hidden' }}
              >
                <DishForm editing={editing} onSave={save} onCancel={closeForm} />
              </motion.div>
            )}
          </AnimatePresence>

          {dishes.length === 0
            ? <div className={styles.empty}><p>Aún no hay platillos. Usá "Agregar platillo" para crear el primero.</p></div>
            : grouped.map(({ cat, items }) => (
                <div key={cat.id} className={styles.catGroup}>
                  <p className={styles.catLabel} style={{ color: cat.accent }}>{cat.name}</p>
                  <AnimatePresence initial={false}>
                    {items.map(dish => (
                      <motion.div
                        key={dish.id}
                        className={`${styles.row} ${editing?.id === dish.id ? styles.rowActive : ''}`}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0, transition: { duration: 0.2 } }}
                        transition={{ duration: 0.25, ease }}
                      >
                        <div className={styles.thumb}>
                          {dish.imageUrl
                            ? <img src={dish.imageUrl} alt={dish.name} className={styles.thumbImg} />
                            : <div className={styles.thumbFb} style={{ background: cat.bg }}><span style={{ width:14,height:14,borderRadius:'50%',background:cat.accent,opacity:0.35,display:'block' }}/></div>
                          }
                        </div>
                        <div className={styles.info}>
                          <div className={styles.infoTop}>
                            <span className={styles.infoName}>{dish.name}</span>
                            <span className={styles.infoBadge} style={{ background: cat.bg, color: cat.color }}>{cat.name}</span>
                          </div>
                          <div className={styles.infoSub}>{formatPrice(dish.price)}{dish.desc && ` · ${dish.desc.slice(0,52)}${dish.desc.length>52?'…':''}`}</div>
                        </div>
                        <div className={styles.rowActs}>
                          <button className={`${styles.btnRow} ${styles.btnEdit}`} onClick={() => startEdit(dish)}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                            Editar
                          </button>
                          <button className={`${styles.btnRow} ${styles.btnDel}`} onClick={() => del(dish)} aria-label="Eliminar">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              ))
          }
        </div>
      </main>
      <ToastStack toasts={toasts} onRemove={removeToast} />
    </div>
  )
}