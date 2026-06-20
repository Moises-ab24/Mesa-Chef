export interface Dish {
  id: string
  name: string
  price: number
  cat: CategoryId
  desc: string
  imageUrl?: string
}

export type CategoryId = 'entrada' | 'sopa' | 'plato' | 'postre' | 'bebida' | 'otro'

export interface Category {
  id: CategoryId
  name: string
  color: string
  bg: string
  accent: string
}

export type DbStatus = 'connecting' | 'connected' | 'disconnected' | 'error'

export type ToastType = 'success' | 'error' | 'info'

export interface Toast {
  id: string
  message: string
  type: ToastType
}
