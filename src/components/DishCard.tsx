import { motion } from 'framer-motion'
import type { Transition } from 'framer-motion'
import type { Dish } from '@/types'
import { CATEGORY_MAP } from '@/utils/data'
import { formatPrice } from '@/utils/format'
import styles from './DishCard.module.css'

interface Props { dish: Dish; index: number; onClick: () => void }

const enterTransition: Transition = { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
const hoverTransition: Transition = { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
const tapTransition: Transition = { duration: 0.1, ease: [0.4, 0, 1, 1] }

export default function DishCard({ dish, index, onClick }: Props) {
  const cat = CATEGORY_MAP[dish.cat]
  const delay = (index % 4) * 0.06

  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ ...enterTransition, delay }}
      whileHover={{ y: -6, scale: 1.025, transition: hoverTransition }}
      whileTap={{ scale: 0.98, transition: tapTransition }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick()}
    >
      <div className={styles.imgWrap}>
        {dish.imageUrl
          ? <motion.img
              src={dish.imageUrl} alt={dish.name} className={styles.img} loading="lazy"
              whileHover={{ scale: 1.08 }} transition={hoverTransition}
            />
          : <div className={styles.imgFallback}>
              <div className={styles.fallbackInner} style={{ background: cat.accent, color: cat.accent }} />
            </div>
        }
        <span className={styles.catTag} style={{ background: cat.bg, color: cat.color }}>{cat.name}</span>
      </div>

      <div className={styles.body}>
        <p className={styles.name}>{dish.name}</p>
        {dish.desc && <p className={styles.desc}>{dish.desc}</p>}
        <div className={styles.foot}>
          <span className={styles.price}>{formatPrice(dish.price)}</span>
          <span className={styles.viewMore}>Ver detalles →</span>
        </div>
      </div>
    </motion.div>
  )
}