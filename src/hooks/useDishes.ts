import { useState, useEffect } from 'react'
import { ref, onValue, push, update, remove } from 'firebase/database'
import { db, isFirebaseConfigured } from '@/lib/firebase'
import type { Dish, DbStatus } from '@/types'
import { EXAMPLE_DISHES } from '@/utils/data'

let _localId = 1
const nextId = () => `local_${_localId++}`

const seedDemoData = (): Dish[] =>
  EXAMPLE_DISHES.map((d, i) => ({ id: `demo_${i}`, ...d }))

export function useDishes() {
  const [dishes, setDishes] = useState<Dish[]>(() =>
    isFirebaseConfigured ? [] : seedDemoData()
  )
  const [status, setStatus] = useState<DbStatus>(() =>
    isFirebaseConfigured ? 'connecting' : 'disconnected'
  )

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return

    const connRef = ref(db, '.info/connected')
    const unsubConn = onValue(connRef, snap => {
      setStatus(snap.val() === true ? 'connected' : 'disconnected')
    })

    const dishesRef = ref(db, 'platillos')
    const unsubDishes = onValue(
      dishesRef,
      snap => {
        const data = snap.val() ?? {}
        const list: Dish[] = Object.entries(data).map(([id, val]) => ({
          id,
          ...(val as Omit<Dish, 'id'>),
        }))
        setDishes(list)
      },
      () => setStatus('error')
    )

    return () => { unsubConn(); unsubDishes() }
  }, [])

  const addDish = async (dish: Omit<Dish, 'id'>) => {
    if (isFirebaseConfigured && db) {
      await push(ref(db, 'platillos'), dish)
    } else {
      setDishes(prev => [...prev, { id: nextId(), ...dish }])
    }
  }

  const updateDish = async (id: string, dish: Omit<Dish, 'id'>) => {
    if (isFirebaseConfigured && db) {
      await update(ref(db, `platillos/${id}`), dish)
    } else {
      setDishes(prev => prev.map(d => d.id === id ? { id, ...dish } : d))
    }
  }

  const deleteDish = async (id: string) => {
    if (isFirebaseConfigured && db) {
      await remove(ref(db, `platillos/${id}`))
    } else {
      setDishes(prev => prev.filter(d => d.id !== id))
    }
  }

  return { dishes, status, addDish, updateDish, deleteDish }
}