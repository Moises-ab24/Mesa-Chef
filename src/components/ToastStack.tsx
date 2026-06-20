import type { Toast } from '@/types'
import styles from './ToastStack.module.css'

interface Props {
  toasts: Toast[]
  onRemove: (id: string) => void
}

export default function ToastStack({ toasts, onRemove }: Props) {
  return (
    <div className={styles.stack} role="status" aria-live="polite">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`${styles.toast} ${styles[t.type]}`}
          onClick={() => onRemove(t.id)}
        >
          {t.message}
        </div>
      ))}
    </div>
  )
}
